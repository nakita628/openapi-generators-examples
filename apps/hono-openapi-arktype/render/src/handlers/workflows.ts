import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  WorkflowWithCursorSchema,
  _401UnauthorizedResponse,
  _403ForbiddenResponse,
  _404NotFoundResponse,
  _429RateLimitResponse,
  _500InternalServerErrorResponse,
  _503ServiceUnavailableResponse,
} from '../components'

export const workflowsHandler = new Hono()
  .get(
    '/workflows',
    describeRoute({
      summary: 'List workflows',
      description:
        'List workflows that match the provided filters. If no filters are provided, all workflows accessible by the authenticated user are returned.',
      tags: ['Workflows'],
      operationId: 'listWorkflows',
      responses: {
        '200': {
          description: 'List of workflows',
          content: {
            'application/json': { schema: resolver(type(WorkflowWithCursorSchema).array()) },
          },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'query',
      type({
        'name?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'ownerId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'workflowID?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'environmentId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows',
    describeRoute({
      summary: 'Create a workflow',
      description: 'Create a new workflow service with the specified configuration.',
      tags: ['Workflows'],
      operationId: 'createWorkflow',
      responses: {
        '201': {
          description: 'Workflow created',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  id: 'string',
                  name: 'string',
                  ownerId: 'string',
                  createdAt: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                  updatedAt: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                  buildConfig:
                    Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesBuildConfig,
                  runCommand: type('string').describe('Command to run the workflow.'),
                  region:
                    Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesRegion,
                  'environmentId?': 'string',
                  'slug?': 'string',
                  'autoDeployTrigger?':
                    Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesAutoDeployTrigger,
                  'defaultVersionId?': type('string').describe(
                    'ID of the workflow version that new task runs use by default. Omitted until a version has been registered.',
                  ),
                }),
              ),
            },
          },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'json',
      type({
        name: 'string',
        ownerId: 'string',
        buildConfig: type({
          'branch?': type('string').describe('The branch to use for the build, if applicable.'),
          buildCommand: type('string').describe(
            'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
          ),
          repo: type('string')
            .and(/\S/)
            .describe('The repository URL to use for the build. Cannot be blank.'),
          'rootDir?': type('string').describe(
            'The root directory of the repository to use for the build, if applicable.',
          ),
          runtime:
            Paths1workflows1WorkflowIdPatchRequestBodyContentApplication1jsonSchemaPropertiesBuildConfigPropertiesRuntime,
        }),
        runCommand: type('string')
          .and(/\S/)
          .describe('The command to run the workflow. Cannot be blank.'),
        region: type("'frankfurt' | 'oregon' | 'ohio' | 'singapore' | 'virginia'").describe(
          'Defaults to "oregon"',
        ),
        'autoDeployTrigger?': type("'commit' | 'off' | 'checksPass'").describe(
          'Controls autodeploy behavior. "commit" deploys when a commit is pushed to the branch. "checksPass" waits for CI checks to pass before deploying. "off" disables autodeploy.',
        ),
        'envVars?': Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/:workflowId',
    describeRoute({
      tags: ['Workflows'],
      summary: 'Retrieve workflow',
      description: 'Retrieve the workflow service with the provided ID.',
      operationId: 'getWorkflow',
      responses: {
        '200': {
          description: 'Workflow details',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1workflows/post/responses/201/content/application~1json/schema',
              },
            },
          },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ workflowId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workflows/:workflowId',
    describeRoute({
      summary: 'Delete workflow',
      description: 'Delete the workflow service with the provided ID.',
      tags: ['Workflows'],
      operationId: 'deleteWorkflow',
      responses: {
        '204': { description: 'Workflow deleted' },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ workflowId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/workflows/:workflowId',
    describeRoute({
      summary: 'Update workflow',
      description: 'Update the workflow service with the provided ID.',
      tags: ['Workflows'],
      operationId: 'updateWorkflow',
      responses: {
        '200': {
          description: 'Workflow updated',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1workflows/post/responses/201/content/application~1json/schema',
              },
            },
          },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ workflowId: 'string' })),
    validator(
      'json',
      type({
        'name?': 'string',
        'buildConfig?': type({
          'branch?': type('string').describe('The branch to use for the build, if applicable.'),
          'buildCommand?': type('string').describe(
            'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
          ),
          'repo?': type('string')
            .and(/\S/)
            .describe('The repository URL to use for the build. Cannot be blank.'),
          'rootDir?': type('string').describe(
            'The root directory of the repository to use for the build, if applicable.',
          ),
          'runtime?': type("'elixir' | 'go' | 'node' | 'python' | 'ruby'").describe(
            'The runtime environment for the workflow (e.g., node, python, etc.).',
          ),
        }).describe(
          "A partial update to a workflow's build config. Every field is optional; omitted fields are left unchanged.",
        ),
        'runCommand?': type('string')
          .and(/\S/)
          .describe('The command to run the workflow. Cannot be blank.'),
        'autoDeployTrigger?':
          Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesAutoDeployTrigger,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

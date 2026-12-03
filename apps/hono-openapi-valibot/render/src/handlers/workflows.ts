import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.array(WorkflowWithCursorSchema)) } },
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
      v.object({
        name: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        ownerId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        workflowID: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        environmentId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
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
                v.object({
                  id: v.string(),
                  name: v.string(),
                  ownerId: v.string(),
                  createdAt: v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  updatedAt: v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  buildConfig: v.lazy(
                    () =>
                      Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesBuildConfig,
                  ),
                  runCommand: v.pipe(v.string(), v.description('Command to run the workflow.')),
                  region: v.lazy(
                    () =>
                      Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesRegion,
                  ),
                  environmentId: v.optional(v.string()),
                  slug: v.optional(v.string()),
                  autoDeployTrigger: v.optional(
                    v.lazy(
                      () =>
                        Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesAutoDeployTrigger,
                    ),
                  ),
                  defaultVersionId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'ID of the workflow version that new task runs use by default. Omitted until a version has been registered.',
                      ),
                    ),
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
      v.object({
        name: v.string(),
        ownerId: v.string(),
        buildConfig: v.object({
          branch: v.optional(
            v.pipe(v.string(), v.description('The branch to use for the build, if applicable.')),
          ),
          buildCommand: v.pipe(
            v.string(),
            v.description(
              'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
            ),
          ),
          repo: v.pipe(
            v.pipe(v.string(), v.regex(/\S/)),
            v.description('The repository URL to use for the build. Cannot be blank.'),
          ),
          rootDir: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The root directory of the repository to use for the build, if applicable.',
              ),
            ),
          ),
          runtime: v.lazy(
            () =>
              Paths1workflows1WorkflowIdPatchRequestBodyContentApplication1jsonSchemaPropertiesBuildConfigPropertiesRuntime,
          ),
        }),
        runCommand: v.pipe(
          v.pipe(v.string(), v.regex(/\S/)),
          v.description('The command to run the workflow. Cannot be blank.'),
        ),
        region: v.pipe(
          v.optional(
            v.picklist(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia']),
            'oregon',
          ),
          v.description('Defaults to "oregon"'),
        ),
        autoDeployTrigger: v.pipe(
          v.optional(v.picklist(['commit', 'off', 'checksPass']), 'commit'),
          v.description(
            'Controls autodeploy behavior. "commit" deploys when a commit is pushed to the branch. "checksPass" waits for CI checks to pass before deploying. "off" disables autodeploy.',
          ),
        ),
        envVars: v.optional(
          Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
        ),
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
    validator('param', v.object({ workflowId: v.string() })),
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
    validator('param', v.object({ workflowId: v.string() })),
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
    validator('param', v.object({ workflowId: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          name: v.string(),
          buildConfig: v.pipe(
            v.partial(
              v.object({
                branch: v.pipe(
                  v.string(),
                  v.description('The branch to use for the build, if applicable.'),
                ),
                buildCommand: v.pipe(
                  v.string(),
                  v.description(
                    'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
                  ),
                ),
                repo: v.pipe(
                  v.pipe(v.string(), v.regex(/\S/)),
                  v.description('The repository URL to use for the build. Cannot be blank.'),
                ),
                rootDir: v.pipe(
                  v.string(),
                  v.description(
                    'The root directory of the repository to use for the build, if applicable.',
                  ),
                ),
                runtime: v.pipe(
                  v.picklist(['elixir', 'go', 'node', 'python', 'ruby']),
                  v.description(
                    'The runtime environment for the workflow (e.g., node, python, etc.).',
                  ),
                ),
              }),
            ),
            v.description(
              "A partial update to a workflow's build config. Every field is optional; omitted fields are left unchanged.",
            ),
          ),
          runCommand: v.pipe(
            v.pipe(v.string(), v.regex(/\S/)),
            v.description('The command to run the workflow. Cannot be blank.'),
          ),
          autoDeployTrigger: v.lazy(
            () =>
              Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesAutoDeployTrigger,
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

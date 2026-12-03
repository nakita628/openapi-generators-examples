import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(z.array(WorkflowWithCursorSchema)) } },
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
      z.object({
        name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ownerId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        workflowID: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        environmentId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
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
                z.object({
                  id: z.string(),
                  name: z.string(),
                  ownerId: z.string(),
                  createdAt: z.iso.datetime({ offset: true }),
                  updatedAt: z.iso.datetime({ offset: true }),
                  buildConfig: z.lazy(
                    () =>
                      Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesBuildConfig,
                  ),
                  runCommand: z.string().meta({ description: 'Command to run the workflow.' }),
                  region: z.lazy(
                    () =>
                      Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesRegion,
                  ),
                  environmentId: z.string().exactOptional(),
                  slug: z.string().exactOptional(),
                  autoDeployTrigger: z
                    .lazy(
                      () =>
                        Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesAutoDeployTrigger,
                    )
                    .exactOptional(),
                  defaultVersionId: z
                    .string()
                    .meta({
                      description:
                        'ID of the workflow version that new task runs use by default. Omitted until a version has been registered.',
                    })
                    .exactOptional(),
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
      z.object({
        name: z.string(),
        ownerId: z.string(),
        buildConfig: z.object({
          branch: z
            .string()
            .meta({ description: 'The branch to use for the build, if applicable.' })
            .exactOptional(),
          buildCommand: z
            .string()
            .meta({
              description:
                'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
            }),
          repo: z
            .string()
            .regex(/\S/)
            .meta({ description: 'The repository URL to use for the build. Cannot be blank.' }),
          rootDir: z
            .string()
            .meta({
              description:
                'The root directory of the repository to use for the build, if applicable.',
            })
            .exactOptional(),
          runtime: z.lazy(
            () =>
              Paths1workflows1WorkflowIdPatchRequestBodyContentApplication1jsonSchemaPropertiesBuildConfigPropertiesRuntime,
          ),
        }),
        runCommand: z
          .string()
          .regex(/\S/)
          .meta({ description: 'The command to run the workflow. Cannot be blank.' }),
        region: z
          .enum(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia'])
          .default('oregon')
          .meta({ description: 'Defaults to "oregon"' }),
        autoDeployTrigger: z
          .enum(['commit', 'off', 'checksPass'])
          .default('commit')
          .meta({
            description:
              'Controls autodeploy behavior. "commit" deploys when a commit is pushed to the branch. "checksPass" waits for CI checks to pass before deploying. "off" disables autodeploy.',
          })
          .exactOptional(),
        envVars:
          Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema.exactOptional(),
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
    validator('param', z.object({ workflowId: z.string() })),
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
    validator('param', z.object({ workflowId: z.string() })),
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
    validator('param', z.object({ workflowId: z.string() })),
    validator(
      'json',
      z.object({
        name: z.string().exactOptional(),
        buildConfig: z
          .object({
            branch: z
              .string()
              .meta({ description: 'The branch to use for the build, if applicable.' })
              .exactOptional(),
            buildCommand: z
              .string()
              .meta({
                description:
                  'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
              })
              .exactOptional(),
            repo: z
              .string()
              .regex(/\S/)
              .meta({ description: 'The repository URL to use for the build. Cannot be blank.' })
              .exactOptional(),
            rootDir: z
              .string()
              .meta({
                description:
                  'The root directory of the repository to use for the build, if applicable.',
              })
              .exactOptional(),
            runtime: z
              .enum(['elixir', 'go', 'node', 'python', 'ruby'])
              .meta({
                description: 'The runtime environment for the workflow (e.g., node, python, etc.).',
              })
              .exactOptional(),
          })
          .meta({
            description:
              "A partial update to a workflow's build config. Every field is optional; omitted fields are left unchanged.",
          })
          .exactOptional(),
        runCommand: z
          .string()
          .regex(/\S/)
          .meta({ description: 'The command to run the workflow. Cannot be blank.' })
          .exactOptional(),
        autoDeployTrigger: z
          .lazy(
            () =>
              Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesAutoDeployTrigger,
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

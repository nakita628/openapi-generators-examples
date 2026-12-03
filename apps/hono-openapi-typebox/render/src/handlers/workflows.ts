import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  WorkflowWithCursorSchema,
  _401UnauthorizedResponse,
  _403ForbiddenResponse,
  _404NotFoundResponse,
  _429RateLimitResponse,
  _500InternalServerErrorResponse,
  _503ServiceUnavailableResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(WorkflowWithCursorSchema))),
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
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.Array(Type.String())),
          ownerId: Type.Optional(Type.Array(Type.String())),
          workflowID: Type.Optional(Type.Array(Type.String())),
          environmentId: Type.Optional(Type.Array(Type.String())),
          cursor: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.String(),
                    name: Type.String(),
                    ownerId: Type.String(),
                    createdAt: Type.String({ format: 'date-time' }),
                    updatedAt: Type.String({ format: 'date-time' }),
                    buildConfig:
                      Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesBuildConfig,
                    runCommand: Type.String({ description: 'Command to run the workflow.' }),
                    region:
                      Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesRegion,
                    environmentId: Type.Optional(Type.String()),
                    slug: Type.Optional(Type.String()),
                    autoDeployTrigger: Type.Optional(
                      Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesAutoDeployTrigger,
                    ),
                    defaultVersionId: Type.Optional(
                      Type.String({
                        description:
                          'ID of the workflow version that new task runs use by default. Omitted until a version has been registered.',
                      }),
                    ),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          name: Type.String(),
          ownerId: Type.String(),
          buildConfig: Type.Object({
            branch: Type.Optional(
              Type.String({ description: 'The branch to use for the build, if applicable.' }),
            ),
            buildCommand: Type.String({
              description:
                'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
            }),
            repo: Type.String({
              pattern: '\\S',
              description: 'The repository URL to use for the build. Cannot be blank.',
            }),
            rootDir: Type.Optional(
              Type.String({
                description:
                  'The root directory of the repository to use for the build, if applicable.',
              }),
            ),
            runtime:
              Paths1workflows1WorkflowIdPatchRequestBodyContentApplication1jsonSchemaPropertiesBuildConfigPropertiesRuntime,
          }),
          runCommand: Type.String({
            pattern: '\\S',
            description: 'The command to run the workflow. Cannot be blank.',
          }),
          region: Type.Optional(
            Type.Union(
              [
                Type.Literal('frankfurt'),
                Type.Literal('oregon'),
                Type.Literal('ohio'),
                Type.Literal('singapore'),
                Type.Literal('virginia'),
              ],
              { description: 'Defaults to "oregon"', default: 'oregon' },
            ),
          ),
          autoDeployTrigger: Type.Optional(
            Type.Union([Type.Literal('commit'), Type.Literal('off'), Type.Literal('checksPass')], {
              description:
                'Controls autodeploy behavior. "commit" deploys when a commit is pushed to the branch. "checksPass" waits for CI checks to pass before deploying. "off" disables autodeploy.',
              default: 'commit',
            }),
          ),
          envVars: Type.Optional(
            Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
          ),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ workflowId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ workflowId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ workflowId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String()),
          buildConfig: Type.Optional(
            Type.Object(
              {
                branch: Type.Optional(
                  Type.String({ description: 'The branch to use for the build, if applicable.' }),
                ),
                buildCommand: Type.Optional(
                  Type.String({
                    description:
                      'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
                  }),
                ),
                repo: Type.Optional(
                  Type.String({
                    pattern: '\\S',
                    description: 'The repository URL to use for the build. Cannot be blank.',
                  }),
                ),
                rootDir: Type.Optional(
                  Type.String({
                    description:
                      'The root directory of the repository to use for the build, if applicable.',
                  }),
                ),
                runtime: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('elixir'),
                      Type.Literal('go'),
                      Type.Literal('node'),
                      Type.Literal('python'),
                      Type.Literal('ruby'),
                    ],
                    {
                      description:
                        'The runtime environment for the workflow (e.g., node, python, etc.).',
                    },
                  ),
                ),
              },
              {
                description:
                  "A partial update to a workflow's build config. Every field is optional; omitted fields are left unchanged.",
              },
            ),
          ),
          runCommand: Type.Optional(
            Type.String({
              pattern: '\\S',
              description: 'The command to run the workflow. Cannot be blank.',
            }),
          ),
          autoDeployTrigger: Type.Optional(
            Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesAutoDeployTrigger,
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

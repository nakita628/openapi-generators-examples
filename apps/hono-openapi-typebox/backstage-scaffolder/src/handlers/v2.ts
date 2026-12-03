import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DryRunResultSchema,
  JsonObjectSchema,
  ListActionsResponseSchema,
  ListTasksResponseSchema,
  ListTemplatingExtensionsResponseSchema,
  ScaffolderScaffoldOptionsSchema,
  SerializedTaskEventSchema,
  SerializedTaskSchema,
  TaskStatusSchema,
  TemplateParameterSchemaSchema,
  ValidationErrorSchema,
  ErrorResponseResponse,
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

export const v2Handler = new Hono()
  .get(
    '/v2/templates/:namespace/:kind/:name/parameter-schema',
    describeRoute({
      operationId: 'GetTemplateParameterSchema',
      tags: ['Templates'],
      description: 'Get template parameter schema.',
      responses: {
        '200': {
          description: 'Ok',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TemplateParameterSchemaSchema)),
            },
          },
        },
        '400': ErrorResponseResponse,
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ namespace: Type.String(), kind: Type.String(), name: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actions',
    describeRoute({
      operationId: 'ListActions',
      tags: ['Actions'],
      description: 'Returns a list of all installed actions.',
      responses: {
        '200': {
          description: 'Ok',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListActionsResponseSchema)) },
          },
        },
      },
      security: [{}, { JWT: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/tasks',
    describeRoute({
      operationId: 'ListTasks',
      tags: ['Tasks'],
      description: 'Returns a list of tasks, filtering by ownership and/or status if given.',
      responses: {
        '200': {
          description: 'Ok',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListTasksResponseSchema)) },
          },
        },
        '400': ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          createdBy: Type.Optional(Type.Array(Type.String())),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(Type.Array(Type.String())),
          status: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/tasks',
    describeRoute({
      operationId: 'Scaffold',
      tags: ['Tasks'],
      description:
        'Executes the scaffolding of a component, given a template and its\nparameter values.',
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ id: Type.String() }))),
            },
          },
        },
        '400': {
          description: 'Validation errors.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ errors: Type.Array(ValidationErrorSchema) })),
              ),
            },
          },
        },
      },
      security: [{}, { JWT: [] }],
    }),
    validator('json', toStandardSchemaV1(ScaffolderScaffoldOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/tasks/:taskId',
    describeRoute({
      operationId: 'GetTask',
      tags: ['Tasks'],
      description: 'Get a task by ID.',
      responses: {
        '200': {
          description: 'Ok',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SerializedTaskSchema)) },
          },
        },
        '403': ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taskId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/tasks/:taskId/cancel',
    describeRoute({
      operationId: 'CancelTask',
      tags: ['Tasks'],
      description: 'Sends a signal to a task broker to cancel the running task by taskId.',
      responses: {
        '200': {
          description: 'Ok',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ status: Type.Optional(TaskStatusSchema) })),
              ),
            },
          },
        },
      },
      security: [{}, { JWT: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taskId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/tasks/:taskId/retry',
    describeRoute({
      operationId: 'Retry',
      tags: ['Tasks'],
      description: 'Starts the task again from the point where it failed.',
      responses: {
        '201': {
          description: 'Ok',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ id: Type.String() }))),
            },
          },
        },
        '400': {
          description: 'Validation errors.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ errors: Type.Array(ValidationErrorSchema) })),
              ),
            },
          },
        },
        '409': ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taskId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ secrets: Type.Optional(Type.Record(Type.String(), Type.String())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/tasks/:taskId/events',
    describeRoute({
      operationId: 'StreamLogsPolling',
      tags: ['Tasks'],
      description: 'Get events for a task by ID.',
      responses: {
        '200': {
          description: 'Ok',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SerializedTaskEventSchema))),
            },
          },
        },
        '403': ErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taskId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
    '/v2/dry-run',
    describeRoute({
      operationId: 'DryRun',
      tags: ['Templates'],
      description: 'Perform a dry-run of a template',
      responses: {
        '200': {
          description: 'Ok',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    DryRunResultSchema,
                    Type.Object({
                      steps: Type.Array(
                        Type.Object(
                          { id: Type.String(), name: Type.String(), action: Type.String() },
                          { additionalProperties: Type.Any() },
                        ),
                      ),
                      directoryContents: Type.Optional(
                        Type.Array(
                          Type.Object({
                            path: Type.String(),
                            executable: Type.Optional(Type.Boolean()),
                            base64Content: Type.String(),
                          }),
                        ),
                      ),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Validation errors.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ errors: Type.Array(ValidationErrorSchema) })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          template: Type.Object({}),
          values: JsonObjectSchema,
          secrets: Type.Optional(Type.Record(Type.String(), Type.String())),
          directoryContents: Type.Array(
            Type.Object({
              path: Type.Optional(Type.String()),
              base64Content: Type.Optional(Type.String()),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/autocomplete/:provider/:resource',
    describeRoute({
      operationId: 'Autocomplete',
      tags: ['Autocomplete providers'],
      description: 'Perform an autocomplete for the given provider and resource.',
      responses: {
        '200': {
          description: 'Ok',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    results: Type.Array(
                      Type.Object({ title: Type.Optional(Type.String()), id: Type.String() }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Unsupported provider.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(Type.String()),
                    name: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ provider: Type.String(), resource: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ context: Type.Record(Type.String(), Type.String()), token: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/templating-extensions',
    describeRoute({
      operationId: 'ListTemplatingExtensions',
      tags: ['Templating extensions'],
      description: 'Returns a structure describing the available templating extensions.',
      responses: {
        '200': {
          description: 'Ok',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListTemplatingExtensionsResponseSchema)),
            },
          },
        },
      },
      security: [{}, { JWT: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )

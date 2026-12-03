import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
              schema: resolver(Schema.toStandardSchemaV1(TemplateParameterSchemaSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, kind: Schema.String, name: Schema.String }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListActionsResponseSchema)),
            },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListTasksResponseSchema)),
            },
          },
        },
        '400': ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          createdBy: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          order: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
            },
          },
        },
        '400': {
          description: 'Validation errors.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ errors: Schema.Array(ValidationErrorSchema) }),
                ),
              ),
            },
          },
        },
      },
      security: [{}, { JWT: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(ScaffolderScaffoldOptionsSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SerializedTaskSchema)),
            },
          },
        },
        '403': ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ status: Schema.optionalKey(TaskStatusSchema) }),
                ),
              ),
            },
          },
        },
      },
      security: [{}, { JWT: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
            },
          },
        },
        '400': {
          description: 'Validation errors.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ errors: Schema.Array(ValidationErrorSchema) }),
                ),
              ),
            },
          },
        },
        '409': ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ secrets: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)) }),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SerializedTaskEventSchema))),
            },
          },
        },
        '403': ErrorResponseResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = DryRunResultSchema
                    const M1 = Schema.Struct({
                      steps: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            id: Schema.String,
                            name: Schema.String,
                            action: Schema.String,
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.entries(input).every(
                              ([key, value]) =>
                                ['id', 'name', 'action'].includes(key) ||
                                Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                            ),
                          ),
                        ),
                      ),
                      directoryContents: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            path: Schema.String,
                            executable: Schema.optionalKey(Schema.Boolean),
                            base64Content: Schema.String,
                          }),
                        ),
                      ),
                    })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ errors: Schema.Array(ValidationErrorSchema) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template: Schema.Struct({}),
          values: JsonObjectSchema,
          secrets: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          directoryContents: Schema.Array(
            Schema.Struct({
              path: Schema.optionalKey(Schema.String),
              base64Content: Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    results: Schema.Array(
                      Schema.Struct({
                        title: Schema.optionalKey(Schema.String),
                        id: Schema.String,
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ provider: Schema.String, resource: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context: Schema.Record(Schema.String, Schema.String),
          token: Schema.String,
        }),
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
              schema: resolver(Schema.toStandardSchemaV1(ListTemplatingExtensionsResponseSchema)),
            },
          },
        },
      },
      security: [{}, { JWT: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )

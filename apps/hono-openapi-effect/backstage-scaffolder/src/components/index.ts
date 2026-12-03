import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ActionExampleSchema = Schema.Struct({
  description: Schema.String,
  example: Schema.String,
})
  .annotate({ description: 'A single action example' })
  .annotate({ identifier: 'ActionExample' })

export type ActionExample = Schema.Schema.Type<typeof ActionExampleSchema>

export const JsonObjectSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
])
  .check(
    Schema.makeFilter((input) =>
      Object.values(input).every((value) => Schema.is(Schema.toEncoded(Schema.Unknown))(value)),
    ),
  )
  .annotate({ description: 'A type representing all allowed JSON object values.' })
  .annotate({ identifier: 'JsonObject' })

export type JsonObject = Schema.Schema.Type<typeof JsonObjectSchema>

export const ActionSchema = Schema.Struct({
  id: Schema.String,
  description: Schema.optionalKey(Schema.String),
  examples: Schema.optionalKey(Schema.Array(ActionExampleSchema)),
  schema: Schema.optionalKey(
    Schema.Struct({
      input: Schema.optionalKey(JsonObjectSchema),
      output: Schema.optionalKey(JsonObjectSchema),
    }),
  ),
})
  .annotate({
    description:
      'The response shape for a single action in the `listActions` call to the `scaffolder-backend`',
  })
  .annotate({ identifier: 'Action' })

export type Action = Schema.Schema.Type<typeof ActionSchema>

export const TaskStatusSchema = Schema.Literals([
  'cancelled',
  'completed',
  'failed',
  'open',
  'processing',
  'skipped',
])
  .annotate({ description: 'The status of each step of the Task' })
  .annotate({ identifier: 'TaskStatus' })

export type TaskStatus = Schema.Schema.Type<typeof TaskStatusSchema>

export const SerializedFileSchema = Schema.Struct({
  path: Schema.String,
  content: Schema.String,
  executable: Schema.optionalKey(Schema.Boolean),
  symlink: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'SerializedFile' })

export type SerializedFile = Schema.Schema.Type<typeof SerializedFileSchema>

export const DryRunResultSchema = Schema.Struct({
  log: Schema.Array(
    Schema.Struct({
      body: (() => {
        const M0 = JsonObjectSchema
        const M1 = Schema.Struct({
          message: Schema.String,
          status: Schema.optionalKey(TaskStatusSchema),
          stepId: Schema.optionalKey(Schema.String),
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    }),
  ),
  directoryContents: Schema.Array(SerializedFileSchema),
  output: JsonObjectSchema,
}).annotate({ identifier: 'DryRunResult' })

export type DryRunResult = Schema.Schema.Type<typeof DryRunResultSchema>

export const ErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.Struct({
      name: Schema.String,
      message: Schema.String,
      stack: Schema.optionalKey(Schema.String),
      code: Schema.optionalKey(Schema.String),
    }),
    request: Schema.optionalKey(Schema.Struct({ method: Schema.String, url: Schema.String })),
    response: Schema.Struct({ statusCode: Schema.Number }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['error', 'request', 'response'].includes(key) ||
          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
      ),
    ),
  )
  .annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const JsonPrimitiveSchema = Schema.Union([
  Schema.Boolean,
  Schema.Number,
  Schema.String,
  Schema.Null,
])
  .annotate({ description: 'A type representing all allowed JSON primitive values.' })
  .annotate({ identifier: 'JsonPrimitive' })

export type JsonPrimitive = Schema.Schema.Type<typeof JsonPrimitiveSchema>

type JsonArrayType = readonly Schema.Schema.Type<typeof JsonValueSchema>[]

export const JsonArraySchema: Schema.Codec<JsonArrayType, unknown> = Schema.Array(
  Schema.suspend(() => JsonValueSchema),
)
  .annotate({ description: 'A type representing all allowed JSON array values.' })
  .annotate({ identifier: 'JsonArray' })

export type JsonArray = Schema.Schema.Type<typeof JsonArraySchema>

type JsonValueType =
  | Schema.Schema.Type<typeof JsonObjectSchema>
  | Schema.Schema.Type<typeof JsonArraySchema>
  | Schema.Schema.Type<typeof JsonPrimitiveSchema>

export const JsonValueSchema: Schema.Codec<JsonValueType, unknown> = Schema.Union([
  JsonObjectSchema,
  Schema.suspend(() => JsonArraySchema),
  JsonPrimitiveSchema,
])
  .annotate({ description: 'A type representing all allowed JSON values.' })
  .annotate({ identifier: 'JsonValue' })

export type JsonValue = Schema.Schema.Type<typeof JsonValueSchema>

export const ListActionsResponseSchema = Schema.Array(ActionSchema)
  .annotate({
    description: 'The response shape for the `listActions` call to the `scaffolder-backend`',
  })
  .annotate({ identifier: 'ListActionsResponse' })

export type ListActionsResponse = Schema.Schema.Type<typeof ListActionsResponseSchema>

export const SerializedTaskSchema = Schema.Struct({
  id: Schema.String,
  spec: Schema.Struct({}),
  status: TaskStatusSchema,
  createdAt: Schema.String,
  lastHeartbeatAt: Schema.optionalKey(Schema.String),
  createdBy: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'SerializedTask' })
  .annotate({ identifier: 'SerializedTask' })

export type SerializedTask = Schema.Schema.Type<typeof SerializedTaskSchema>

export const ListTasksResponseSchema = Schema.Struct({
  tasks: Schema.Array(SerializedTaskSchema),
  totalTasks: Schema.optionalKey(Schema.Number),
})
  .annotate({
    description: 'The response shape for the `listTasks` call to the `scaffolder-backend`',
  })
  .annotate({ identifier: 'ListTasksResponse' })

export type ListTasksResponse = Schema.Schema.Type<typeof ListTasksResponseSchema>

export const ScaffolderUsageExampleSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  example: Schema.String,
  notes: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'A single scaffolder usage example' })
  .annotate({ identifier: 'ScaffolderUsageExample' })

export type ScaffolderUsageExample = Schema.Schema.Type<typeof ScaffolderUsageExampleSchema>

export const TemplateFilterSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  schema: Schema.optionalKey(
    Schema.Struct({
      input: Schema.optionalKey(JsonObjectSchema),
      arguments: Schema.optionalKey(Schema.Array(JsonObjectSchema)),
      output: Schema.optionalKey(JsonObjectSchema),
    }),
  ),
  examples: Schema.optionalKey(Schema.Array(ScaffolderUsageExampleSchema)),
})
  .annotate({
    description:
      'The response shape for a single filter in the `listTemplatingExtensions` call to the `scaffolder-backend`',
  })
  .annotate({ identifier: 'TemplateFilter' })

export type TemplateFilter = Schema.Schema.Type<typeof TemplateFilterSchema>

export const TemplateGlobalFunctionSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  schema: Schema.optionalKey(
    Schema.Struct({
      arguments: Schema.optionalKey(Schema.Array(JsonObjectSchema)),
      output: Schema.optionalKey(JsonObjectSchema),
    }),
  ),
  examples: Schema.optionalKey(Schema.Array(ScaffolderUsageExampleSchema)),
})
  .annotate({
    description:
      'The response shape for a single global function in the `listTemplatingExtensions` call to the `scaffolder-backend`',
  })
  .annotate({ identifier: 'TemplateGlobalFunction' })

export type TemplateGlobalFunction = Schema.Schema.Type<typeof TemplateGlobalFunctionSchema>

export const TemplateGlobalValueSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  value: Schema.Union([Schema.Struct({}), Schema.Null]),
})
  .annotate({
    description:
      'The response shape for a single global value in the `listTemplatingExtensions` call to the `scaffolder-backend`',
  })
  .annotate({ identifier: 'TemplateGlobalValue' })

export type TemplateGlobalValue = Schema.Schema.Type<typeof TemplateGlobalValueSchema>

export const ListTemplatingExtensionsResponseSchema = Schema.Struct({
  filters: Schema.Record(Schema.String, TemplateFilterSchema),
  globals: Schema.Struct({
    functions: Schema.Record(Schema.String, TemplateGlobalFunctionSchema),
    values: Schema.Record(Schema.String, TemplateGlobalValueSchema),
  }),
})
  .annotate({
    description:
      'The response shape for the `listTemplatingExtensions` call to the `scaffolder-backend`',
  })
  .annotate({ identifier: 'ListTemplatingExtensionsResponse' })

export type ListTemplatingExtensionsResponse = Schema.Schema.Type<
  typeof ListTemplatingExtensionsResponseSchema
>

export const ScaffolderScaffoldOptionsSchema = Schema.Struct({
  templateRef: Schema.String,
  values: Schema.Record(Schema.String, Schema.Unknown),
  secrets: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})
  .annotate({
    description: 'The input options to the `scaffold` method of the `ScaffolderClient`.',
  })
  .annotate({ identifier: 'ScaffolderScaffoldOptions' })

export type ScaffolderScaffoldOptions = Schema.Schema.Type<typeof ScaffolderScaffoldOptionsSchema>

export const TaskEventTypeSchema = Schema.Literals(['cancelled', 'completion', 'log', 'recovered'])
  .annotate({ description: 'TaskEventType' })
  .annotate({ identifier: 'TaskEventType' })

export type TaskEventType = Schema.Schema.Type<typeof TaskEventTypeSchema>

export const SerializedTaskEventSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()),
  isTaskRecoverable: Schema.optionalKey(Schema.Boolean),
  taskId: Schema.String,
  body: (() => {
    const M0 = JsonObjectSchema
    const M1 = Schema.Struct({
      message: Schema.String,
      status: Schema.optionalKey(TaskStatusSchema),
      stepId: Schema.optionalKey(Schema.String),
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  type: TaskEventTypeSchema,
  createdAt: Schema.String,
})
  .annotate({ description: 'SerializedTaskEvent' })
  .annotate({ identifier: 'SerializedTaskEvent' })

export type SerializedTaskEvent = Schema.Schema.Type<typeof SerializedTaskEventSchema>

export const TaskSecretsSchema = Schema.Record(Schema.String, Schema.String)
  .check(
    Schema.makeFilter((input) =>
      Schema.is(Schema.Struct({ backstageToken: Schema.optionalKey(Schema.String) }))(input),
    ),
  )
  .annotate({ description: 'TaskSecrets' })
  .annotate({ identifier: 'TaskSecrets' })

export type TaskSecrets = Schema.Schema.Type<typeof TaskSecretsSchema>

export const TemplateParameterSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    title: Schema.String,
    description: Schema.optionalKey(Schema.String),
    steps: Schema.Array(
      Schema.Struct({
        title: Schema.String,
        description: Schema.optionalKey(Schema.String),
        when: Schema.optionalKey(Schema.Union([Schema.String, Schema.Boolean])),
        schema: Schema.Struct({}),
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['title', 'description', 'steps'].includes(key) ||
          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
      ),
    ),
  )
  .annotate({
    description:
      'The shape of each entry of parameters which gets rendered\nas a separate step in the wizard input',
  })
  .annotate({ identifier: 'TemplateParameterSchema' })

export type TemplateParameterSchema = Schema.Schema.Type<typeof TemplateParameterSchemaSchema>

export const ValidationErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    path: Schema.Array(Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())])),
    property: Schema.String,
    message: Schema.String,
    instance: Schema.Struct({}),
    name: Schema.String,
    argument: Schema.Union([Schema.Boolean, Schema.Number, Schema.Struct({}), Schema.String]),
    stack: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => ['schema'].every((key) => key in input)),
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['path', 'property', 'message', 'instance', 'name', 'argument', 'stack'].includes(key) ||
          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
      ),
    ),
  )
  .annotate({ identifier: 'ValidationError' })

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const CreatedByParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const EventsAfterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const KindParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const LimitParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const NamespaceParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const NameParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OffsetParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const OrderParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const StatusParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const TaskIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const JWTSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const ErrorResponseResponse = {
  description: 'An error response from the backend.',
  content: {
    'application/json; charset=utf-8': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
  },
}

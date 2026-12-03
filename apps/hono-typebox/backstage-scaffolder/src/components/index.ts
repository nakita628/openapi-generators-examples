import { Type, Codec, type Static } from 'typebox'

export const ActionExampleSchema = Type.Object(
  { description: Type.String(), example: Type.String() },
  { description: 'A single action example' },
)

export type ActionExample = Static<typeof ActionExampleSchema>

export const JsonObjectSchema = Type.Object(
  {},
  {
    additionalProperties: Type.Any(),
    description: 'A type representing all allowed JSON object values.',
  },
)

export type JsonObject = Static<typeof JsonObjectSchema>

export const ActionSchema = Type.Object(
  {
    id: Type.String(),
    description: Type.Optional(Type.String()),
    examples: Type.Optional(Type.Array(ActionExampleSchema)),
    schema: Type.Optional(
      Type.Object({
        input: Type.Optional(JsonObjectSchema),
        output: Type.Optional(JsonObjectSchema),
      }),
    ),
  },
  {
    description:
      'The response shape for a single action in the `listActions` call to the `scaffolder-backend`',
  },
)

export type Action = Static<typeof ActionSchema>

export const TaskStatusSchema = Type.Union(
  [
    Type.Literal('cancelled'),
    Type.Literal('completed'),
    Type.Literal('failed'),
    Type.Literal('open'),
    Type.Literal('processing'),
    Type.Literal('skipped'),
  ],
  { description: 'The status of each step of the Task' },
)

export type TaskStatus = Static<typeof TaskStatusSchema>

export const SerializedFileSchema = Type.Object({
  path: Type.String(),
  content: Type.String(),
  executable: Type.Optional(Type.Boolean()),
  symlink: Type.Optional(Type.Boolean()),
})

export type SerializedFile = Static<typeof SerializedFileSchema>

export const DryRunResultSchema = Type.Object({
  log: Type.Array(
    Type.Object({
      body: Type.Intersect([
        JsonObjectSchema,
        Type.Object({
          message: Type.String(),
          status: Type.Optional(TaskStatusSchema),
          stepId: Type.Optional(Type.String()),
        }),
      ]),
    }),
  ),
  directoryContents: Type.Array(SerializedFileSchema),
  output: JsonObjectSchema,
})

export type DryRunResult = Static<typeof DryRunResultSchema>

export const ErrorSchema = Type.Object(
  {
    error: Type.Object({
      name: Type.String(),
      message: Type.String(),
      stack: Type.Optional(Type.String()),
      code: Type.Optional(Type.String()),
    }),
    request: Type.Optional(Type.Object({ method: Type.String(), url: Type.String() })),
    response: Type.Object({ statusCode: Type.Number() }),
  },
  { additionalProperties: Type.Any() },
)

export type Error = Static<typeof ErrorSchema>

export const JsonPrimitiveSchema = Type.Union(
  [Type.Boolean(), Type.Number(), Type.String(), Type.Null()],
  { description: 'A type representing all allowed JSON primitive values.' },
)

export type JsonPrimitive = Static<typeof JsonPrimitiveSchema>

export const JsonArraySchema = Type.Cyclic(
  {
    JsonValueSchema: Type.Union(
      [JsonObjectSchema, Type.Ref('JsonArraySchema'), JsonPrimitiveSchema],
      { description: 'A type representing all allowed JSON values.' },
    ),
    JsonArraySchema: Type.Array(Type.Ref('JsonValueSchema'), {
      description: 'A type representing all allowed JSON array values.',
    }),
  },
  'JsonArraySchema',
)

export type JsonArray = Static<typeof JsonArraySchema>

export const JsonValueSchema = Type.Cyclic(
  {
    JsonArraySchema: Type.Array(Type.Ref('JsonValueSchema'), {
      description: 'A type representing all allowed JSON array values.',
    }),
    JsonValueSchema: Type.Union(
      [JsonObjectSchema, Type.Ref('JsonArraySchema'), JsonPrimitiveSchema],
      { description: 'A type representing all allowed JSON values.' },
    ),
  },
  'JsonValueSchema',
)

export type JsonValue = Static<typeof JsonValueSchema>

export const ListActionsResponseSchema = Type.Array(ActionSchema, {
  description: 'The response shape for the `listActions` call to the `scaffolder-backend`',
})

export type ListActionsResponse = Static<typeof ListActionsResponseSchema>

export const SerializedTaskSchema = Type.Object(
  {
    id: Type.String(),
    spec: Type.Object({}),
    status: TaskStatusSchema,
    createdAt: Type.String(),
    lastHeartbeatAt: Type.Optional(Type.String()),
    createdBy: Type.Optional(Type.String()),
  },
  { description: 'SerializedTask' },
)

export type SerializedTask = Static<typeof SerializedTaskSchema>

export const ListTasksResponseSchema = Type.Object(
  { tasks: Type.Array(SerializedTaskSchema), totalTasks: Type.Optional(Type.Number()) },
  { description: 'The response shape for the `listTasks` call to the `scaffolder-backend`' },
)

export type ListTasksResponse = Static<typeof ListTasksResponseSchema>

export const ScaffolderUsageExampleSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    example: Type.String(),
    notes: Type.Optional(Type.String()),
  },
  { description: 'A single scaffolder usage example' },
)

export type ScaffolderUsageExample = Static<typeof ScaffolderUsageExampleSchema>

export const TemplateFilterSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    schema: Type.Optional(
      Type.Object({
        input: Type.Optional(JsonObjectSchema),
        arguments: Type.Optional(Type.Array(JsonObjectSchema)),
        output: Type.Optional(JsonObjectSchema),
      }),
    ),
    examples: Type.Optional(Type.Array(ScaffolderUsageExampleSchema)),
  },
  {
    description:
      'The response shape for a single filter in the `listTemplatingExtensions` call to the `scaffolder-backend`',
  },
)

export type TemplateFilter = Static<typeof TemplateFilterSchema>

export const TemplateGlobalFunctionSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    schema: Type.Optional(
      Type.Object({
        arguments: Type.Optional(Type.Array(JsonObjectSchema)),
        output: Type.Optional(JsonObjectSchema),
      }),
    ),
    examples: Type.Optional(Type.Array(ScaffolderUsageExampleSchema)),
  },
  {
    description:
      'The response shape for a single global function in the `listTemplatingExtensions` call to the `scaffolder-backend`',
  },
)

export type TemplateGlobalFunction = Static<typeof TemplateGlobalFunctionSchema>

export const TemplateGlobalValueSchema = Type.Object(
  { description: Type.Optional(Type.String()), value: Type.Union([Type.Object({}), Type.Null()]) },
  {
    description:
      'The response shape for a single global value in the `listTemplatingExtensions` call to the `scaffolder-backend`',
  },
)

export type TemplateGlobalValue = Static<typeof TemplateGlobalValueSchema>

export const ListTemplatingExtensionsResponseSchema = Type.Object(
  {
    filters: Type.Record(Type.String(), TemplateFilterSchema),
    globals: Type.Object({
      functions: Type.Record(Type.String(), TemplateGlobalFunctionSchema),
      values: Type.Record(Type.String(), TemplateGlobalValueSchema),
    }),
  },
  {
    description:
      'The response shape for the `listTemplatingExtensions` call to the `scaffolder-backend`',
  },
)

export type ListTemplatingExtensionsResponse = Static<typeof ListTemplatingExtensionsResponseSchema>

export const ScaffolderScaffoldOptionsSchema = Type.Object(
  {
    templateRef: Type.String(),
    values: Type.Record(Type.String(), Type.Any()),
    secrets: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { description: 'The input options to the `scaffold` method of the `ScaffolderClient`.' },
)

export type ScaffolderScaffoldOptions = Static<typeof ScaffolderScaffoldOptionsSchema>

export const TaskEventTypeSchema = Type.Union(
  [
    Type.Literal('cancelled'),
    Type.Literal('completion'),
    Type.Literal('log'),
    Type.Literal('recovered'),
  ],
  { description: 'TaskEventType' },
)

export type TaskEventType = Static<typeof TaskEventTypeSchema>

export const SerializedTaskEventSchema = Type.Object(
  {
    id: Type.Integer(),
    isTaskRecoverable: Type.Optional(Type.Boolean()),
    taskId: Type.String(),
    body: Type.Intersect([
      JsonObjectSchema,
      Type.Object({
        message: Type.String(),
        status: Type.Optional(TaskStatusSchema),
        stepId: Type.Optional(Type.String()),
      }),
    ]),
    type: TaskEventTypeSchema,
    createdAt: Type.String(),
  },
  { description: 'SerializedTaskEvent' },
)

export type SerializedTaskEvent = Static<typeof SerializedTaskEventSchema>

export const TaskSecretsSchema = Type.Intersect(
  [
    Type.Record(Type.String(), Type.String()),
    Type.Object({ backstageToken: Type.Optional(Type.String()) }),
  ],
  { description: 'TaskSecrets' },
)

export type TaskSecrets = Static<typeof TaskSecretsSchema>

export const TemplateParameterSchemaSchema = Type.Object(
  {
    title: Type.String(),
    description: Type.Optional(Type.String()),
    steps: Type.Array(
      Type.Object({
        title: Type.String(),
        description: Type.Optional(Type.String()),
        when: Type.Optional(Type.Union([Type.String(), Type.Boolean()])),
        schema: Type.Object({}),
      }),
    ),
  },
  {
    additionalProperties: Type.Any(),
    description:
      'The shape of each entry of parameters which gets rendered\nas a separate step in the wizard input',
  },
)

export type TemplateParameterSchema = Static<typeof TemplateParameterSchemaSchema>

export const ValidationErrorSchema = Type.Object(
  {
    path: Type.Array(Type.Union([Type.String(), Type.Integer()])),
    property: Type.String(),
    message: Type.String(),
    instance: Type.Object({}),
    name: Type.String(),
    argument: Type.Union([Type.Boolean(), Type.Number(), Type.Object({}), Type.String()]),
    stack: Type.String(),
    schema: Type.Unknown(),
  },
  { additionalProperties: Type.Any() },
)

export type ValidationError = Static<typeof ValidationErrorSchema>

export const CreatedByParamsSchema = Type.Array(Type.String())
export const EventsAfterParamsSchema = Codec(
  Type.Refine(
    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
    (value) => Number.isSafeInteger(Number(value)),
    () => 'must be a safe integer',
  ),
)
  .Decode((value) => Number(value))
  .Encode((value) => String(value))
export const KindParamsSchema = Type.String()
export const LimitParamsSchema = Codec(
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
  .Encode((value) => String(value))
export const NamespaceParamsSchema = Type.String()
export const NameParamsSchema = Type.String()
export const OffsetParamsSchema = Codec(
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
  .Encode((value) => String(value))
export const OrderParamsSchema = Type.Array(Type.String())
export const StatusParamsSchema = Type.Array(Type.String())
export const TaskIdParamsSchema = Type.String()

export const JWTSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const ErrorResponseResponse = {
  description: 'An error response from the backend.',
  content: { 'application/json; charset=utf-8': { schema: ErrorSchema } },
}

import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ActionExampleSchema = v.pipe(
  v.object({ description: v.string(), example: v.string() }),
  v.description('A single action example'),
)

export type ActionExample = v.InferOutput<typeof ActionExampleSchema>

export const JsonObjectSchema = v.pipe(
  v.pipe(
    v.partial(v.looseObject({})),
    v.check((input) => Object.values(input).every((value) => v.safeParse(v.any(), value).success)),
  ),
  v.description('A type representing all allowed JSON object values.'),
)

export type JsonObject = v.InferOutput<typeof JsonObjectSchema>

export const ActionSchema = v.pipe(
  v.object({
    id: v.string(),
    description: v.optional(v.string()),
    examples: v.optional(v.array(ActionExampleSchema)),
    schema: v.optional(v.partial(v.object({ input: JsonObjectSchema, output: JsonObjectSchema }))),
  }),
  v.description(
    'The response shape for a single action in the `listActions` call to the `scaffolder-backend`',
  ),
)

export type Action = v.InferOutput<typeof ActionSchema>

export const TaskStatusSchema = v.pipe(
  v.picklist(['cancelled', 'completed', 'failed', 'open', 'processing', 'skipped']),
  v.description('The status of each step of the Task'),
)

export type TaskStatus = v.InferOutput<typeof TaskStatusSchema>

export const SerializedFileSchema = v.object({
  path: v.string(),
  content: v.string(),
  executable: v.optional(v.boolean()),
  symlink: v.optional(v.boolean()),
})

export type SerializedFile = v.InferOutput<typeof SerializedFileSchema>

export const DryRunResultSchema = v.object({
  log: v.array(
    v.object({
      body: v.intersect([
        JsonObjectSchema,
        v.object({
          message: v.string(),
          status: v.optional(TaskStatusSchema),
          stepId: v.optional(v.string()),
        }),
      ]),
    }),
  ),
  directoryContents: v.array(SerializedFileSchema),
  output: JsonObjectSchema,
})

export type DryRunResult = v.InferOutput<typeof DryRunResultSchema>

export const ErrorSchema = v.pipe(
  v.looseObject({
    error: v.object({
      name: v.string(),
      message: v.string(),
      stack: v.optional(v.string()),
      code: v.optional(v.string()),
    }),
    request: v.optional(v.object({ method: v.string(), url: v.string() })),
    response: v.object({ statusCode: v.number() }),
  }),
  v.check((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['error', 'request', 'response'].includes(key) || v.safeParse(v.any(), value).success,
    ),
  ),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const JsonPrimitiveSchema = v.pipe(
  v.union([v.boolean(), v.number(), v.string(), v.null()]),
  v.description('A type representing all allowed JSON primitive values.'),
)

export type JsonPrimitive = v.InferOutput<typeof JsonPrimitiveSchema>

type JsonArrayType = v.InferOutput<typeof JsonValueSchema>[]

export const JsonArraySchema: v.GenericSchema<JsonArrayType> = v.pipe(
  v.array(v.lazy(() => JsonValueSchema)),
  v.description('A type representing all allowed JSON array values.'),
)

export type JsonArray = v.InferOutput<typeof JsonArraySchema>

type JsonValueType =
  | v.InferOutput<typeof JsonObjectSchema>
  | v.InferOutput<typeof JsonArraySchema>
  | v.InferOutput<typeof JsonPrimitiveSchema>

export const JsonValueSchema: v.GenericSchema<JsonValueType> = v.pipe(
  v.union([JsonObjectSchema, v.lazy(() => JsonArraySchema), JsonPrimitiveSchema]),
  v.description('A type representing all allowed JSON values.'),
)

export type JsonValue = v.InferOutput<typeof JsonValueSchema>

export const ListActionsResponseSchema = v.pipe(
  v.array(ActionSchema),
  v.description('The response shape for the `listActions` call to the `scaffolder-backend`'),
)

export type ListActionsResponse = v.InferOutput<typeof ListActionsResponseSchema>

export const SerializedTaskSchema = v.pipe(
  v.object({
    id: v.string(),
    spec: v.object({}),
    status: TaskStatusSchema,
    createdAt: v.string(),
    lastHeartbeatAt: v.optional(v.string()),
    createdBy: v.optional(v.string()),
  }),
  v.description('SerializedTask'),
)

export type SerializedTask = v.InferOutput<typeof SerializedTaskSchema>

export const ListTasksResponseSchema = v.pipe(
  v.object({ tasks: v.array(SerializedTaskSchema), totalTasks: v.optional(v.number()) }),
  v.description('The response shape for the `listTasks` call to the `scaffolder-backend`'),
)

export type ListTasksResponse = v.InferOutput<typeof ListTasksResponseSchema>

export const ScaffolderUsageExampleSchema = v.pipe(
  v.object({
    description: v.optional(v.string()),
    example: v.string(),
    notes: v.optional(v.string()),
  }),
  v.description('A single scaffolder usage example'),
)

export type ScaffolderUsageExample = v.InferOutput<typeof ScaffolderUsageExampleSchema>

export const TemplateFilterSchema = v.pipe(
  v.partial(
    v.object({
      description: v.string(),
      schema: v.partial(
        v.object({
          input: JsonObjectSchema,
          arguments: v.array(JsonObjectSchema),
          output: JsonObjectSchema,
        }),
      ),
      examples: v.array(ScaffolderUsageExampleSchema),
    }),
  ),
  v.description(
    'The response shape for a single filter in the `listTemplatingExtensions` call to the `scaffolder-backend`',
  ),
)

export type TemplateFilter = v.InferOutput<typeof TemplateFilterSchema>

export const TemplateGlobalFunctionSchema = v.pipe(
  v.partial(
    v.object({
      description: v.string(),
      schema: v.partial(
        v.object({ arguments: v.array(JsonObjectSchema), output: JsonObjectSchema }),
      ),
      examples: v.array(ScaffolderUsageExampleSchema),
    }),
  ),
  v.description(
    'The response shape for a single global function in the `listTemplatingExtensions` call to the `scaffolder-backend`',
  ),
)

export type TemplateGlobalFunction = v.InferOutput<typeof TemplateGlobalFunctionSchema>

export const TemplateGlobalValueSchema = v.pipe(
  v.object({ description: v.optional(v.string()), value: v.union([v.object({}), v.null()]) }),
  v.description(
    'The response shape for a single global value in the `listTemplatingExtensions` call to the `scaffolder-backend`',
  ),
)

export type TemplateGlobalValue = v.InferOutput<typeof TemplateGlobalValueSchema>

export const ListTemplatingExtensionsResponseSchema = v.pipe(
  v.object({
    filters: v.record(v.string(), TemplateFilterSchema),
    globals: v.object({
      functions: v.record(v.string(), TemplateGlobalFunctionSchema),
      values: v.record(v.string(), TemplateGlobalValueSchema),
    }),
  }),
  v.description(
    'The response shape for the `listTemplatingExtensions` call to the `scaffolder-backend`',
  ),
)

export type ListTemplatingExtensionsResponse = v.InferOutput<
  typeof ListTemplatingExtensionsResponseSchema
>

export const ScaffolderScaffoldOptionsSchema = v.pipe(
  v.object({
    templateRef: v.string(),
    values: v.record(v.string(), v.any()),
    secrets: v.optional(v.record(v.string(), v.string())),
  }),
  v.description('The input options to the `scaffold` method of the `ScaffolderClient`.'),
)

export type ScaffolderScaffoldOptions = v.InferOutput<typeof ScaffolderScaffoldOptionsSchema>

export const TaskEventTypeSchema = v.pipe(
  v.picklist(['cancelled', 'completion', 'log', 'recovered']),
  v.description('TaskEventType'),
)

export type TaskEventType = v.InferOutput<typeof TaskEventTypeSchema>

export const SerializedTaskEventSchema = v.pipe(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    isTaskRecoverable: v.optional(v.boolean()),
    taskId: v.string(),
    body: v.intersect([
      JsonObjectSchema,
      v.object({
        message: v.string(),
        status: v.optional(TaskStatusSchema),
        stepId: v.optional(v.string()),
      }),
    ]),
    type: TaskEventTypeSchema,
    createdAt: v.string(),
  }),
  v.description('SerializedTaskEvent'),
)

export type SerializedTaskEvent = v.InferOutput<typeof SerializedTaskEventSchema>

export const TaskSecretsSchema = v.pipe(
  v.intersect([
    v.record(v.string(), v.string()),
    v.partial(v.object({ backstageToken: v.string() })),
  ]),
  v.description('TaskSecrets'),
)

export type TaskSecrets = v.InferOutput<typeof TaskSecretsSchema>

export const TemplateParameterSchemaSchema = v.pipe(
  v.pipe(
    v.looseObject({
      title: v.string(),
      description: v.optional(v.string()),
      steps: v.array(
        v.object({
          title: v.string(),
          description: v.optional(v.string()),
          when: v.optional(v.union([v.string(), v.boolean()])),
          schema: v.object({}),
        }),
      ),
    }),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['title', 'description', 'steps'].includes(key) || v.safeParse(v.any(), value).success,
      ),
    ),
  ),
  v.description(
    'The shape of each entry of parameters which gets rendered\nas a separate step in the wizard input',
  ),
)

export type TemplateParameterSchema = v.InferOutput<typeof TemplateParameterSchemaSchema>

export const ValidationErrorSchema = v.pipe(
  v.looseObject({
    path: v.array(v.union([v.string(), v.pipe(v.number(), v.integer())])),
    property: v.string(),
    message: v.string(),
    instance: v.object({}),
    name: v.string(),
    argument: v.union([v.boolean(), v.number(), v.object({}), v.string()]),
    stack: v.string(),
  }),
  v.check((input) => ['schema'].every((key) => key in input)),
  v.check((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['path', 'property', 'message', 'instance', 'name', 'argument', 'stack'].includes(key) ||
        v.safeParse(v.any(), value).success,
    ),
  ),
)

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const CreatedByParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const EventsAfterParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const KindParamsSchema = v.string()
export const LimitParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', minimum: 0 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
  v.minValue(0),
)
export const NamespaceParamsSchema = v.string()
export const NameParamsSchema = v.string()
export const OffsetParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', minimum: 0 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
  v.minValue(0),
)
export const OrderParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const StatusParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const TaskIdParamsSchema = v.string()

export const JWTSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const ErrorResponseResponse = {
  description: 'An error response from the backend.',
  content: { 'application/json; charset=utf-8': { schema: ErrorSchema } },
}

export const getV2TemplatesNamespaceKindNameParameterSchemaHandler = defineHandler({
  param: v.object({ namespace: v.string(), kind: v.string(), name: v.string() }),
  response: TemplateParameterSchemaSchema,
})

export const getV2ActionsHandler = defineHandler({ response: ListActionsResponseSchema })

export const getV2TasksHandler = defineHandler({
  query: v.partial(
    v.object({
      createdBy: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      order: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      status: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: ListTasksResponseSchema,
})

export const postV2TasksHandler = defineHandler({
  json: ScaffolderScaffoldOptionsSchema,
  response: v.object({ id: v.string() }),
})

export const getV2TasksTaskIdHandler = defineHandler({
  param: v.object({ taskId: v.string() }),
  response: SerializedTaskSchema,
})

export const postV2TasksTaskIdCancelHandler = defineHandler({
  param: v.object({ taskId: v.string() }),
  response: v.partial(v.object({ status: TaskStatusSchema })),
})

export const postV2TasksTaskIdRetryHandler = defineHandler({
  param: v.object({ taskId: v.string() }),
  json: v.partial(v.object({ secrets: v.record(v.string(), v.string()) })),
  response: v.object({ id: v.string() }),
})

export const getV2TasksTaskIdEventsHandler = defineHandler({
  param: v.object({ taskId: v.string() }),
  query: v.partial(
    v.object({
      after: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(SerializedTaskEventSchema),
})

export const postV2DryRunHandler = defineHandler({
  json: v.object({
    template: v.object({}),
    values: JsonObjectSchema,
    secrets: v.optional(v.record(v.string(), v.string())),
    directoryContents: v.array(
      v.partial(v.object({ path: v.string(), base64Content: v.string() })),
    ),
  }),
  response: v.intersect([
    DryRunResultSchema,
    v.object({
      steps: v.array(
        v.pipe(
          v.looseObject({ id: v.string(), name: v.string(), action: v.string() }),
          v.check((input) =>
            Object.entries(input).every(
              ([key, value]) =>
                ['id', 'name', 'action'].includes(key) || v.safeParse(v.any(), value).success,
            ),
          ),
        ),
      ),
      directoryContents: v.optional(
        v.array(
          v.object({
            path: v.string(),
            executable: v.optional(v.boolean()),
            base64Content: v.string(),
          }),
        ),
      ),
    }),
  ]),
})

export const postV2AutocompleteProviderResourceHandler = defineHandler({
  param: v.object({ provider: v.string(), resource: v.string() }),
  json: v.object({ context: v.record(v.string(), v.string()), token: v.string() }),
  response: v.object({
    results: v.array(v.object({ title: v.optional(v.string()), id: v.string() })),
  }),
})

export const getV2TemplatingExtensionsHandler = defineHandler({
  response: ListTemplatingExtensionsResponseSchema,
})

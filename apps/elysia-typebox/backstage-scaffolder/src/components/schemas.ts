import { t } from 'elysia'

export const ActionExampleSchema = t.Object(
  { description: t.String(), example: t.String() },
  { description: 'A single action example' },
)

export const JsonObjectSchema = t.Record(t.String(), t.Unknown(), {
  description: 'A type representing all allowed JSON object values.',
})

export const ActionSchema = t.Object(
  {
    id: t.String(),
    description: t.Optional(t.String()),
    examples: t.Optional(t.Array(ActionExampleSchema)),
    schema: t.Optional(
      t.Object({ input: t.Optional(JsonObjectSchema), output: t.Optional(JsonObjectSchema) }),
    ),
  },
  {
    description:
      'The response shape for a single action in the `listActions` call to the `scaffolder-backend`',
  },
)

export const TaskStatusSchema = t.UnionEnum(
  ['cancelled', 'completed', 'failed', 'open', 'processing', 'skipped'],
  { description: 'The status of each step of the Task', default: undefined },
)

export const SerializedFileSchema = t.Object({
  path: t.String(),
  content: t.String(),
  executable: t.Optional(t.Boolean()),
  symlink: t.Optional(t.Boolean()),
})

export const DryRunResultSchema = t.Object({
  log: t.Array(
    t.Object({
      body: t.Intersect([
        JsonObjectSchema,
        t.Object({
          message: t.String(),
          status: t.Optional(TaskStatusSchema),
          stepId: t.Optional(t.String()),
        }),
      ]),
    }),
  ),
  directoryContents: t.Array(SerializedFileSchema),
  output: JsonObjectSchema,
})

export const ErrorSchema = t.Object(
  {
    error: t.Object({
      name: t.String(),
      message: t.String(),
      stack: t.Optional(t.String()),
      code: t.Optional(t.String()),
    }),
    request: t.Optional(t.Object({ method: t.String(), url: t.String() })),
    response: t.Object({ statusCode: t.Number() }),
  },
  { additionalProperties: t.Unknown() },
)

export const JsonPrimitiveSchema = t.Union([t.Boolean(), t.Number(), t.String(), t.Null()], {
  description: 'A type representing all allowed JSON primitive values.',
})

export const JsonArraySchema = t.Recursive((Self) =>
  t.Array(
    t.Union([JsonObjectSchema, Self, JsonPrimitiveSchema], {
      description: 'A type representing all allowed JSON values.',
    }),
    { description: 'A type representing all allowed JSON array values.' },
  ),
)

export const JsonValueSchema = t.Union([JsonObjectSchema, JsonArraySchema, JsonPrimitiveSchema], {
  description: 'A type representing all allowed JSON values.',
})

export const ListActionsResponseSchema = t.Array(ActionSchema, {
  description: 'The response shape for the `listActions` call to the `scaffolder-backend`',
})

export const SerializedTaskSchema = t.Object(
  {
    id: t.String(),
    spec: t.Object({}),
    status: TaskStatusSchema,
    createdAt: t.String(),
    lastHeartbeatAt: t.Optional(t.String()),
    createdBy: t.Optional(t.String()),
  },
  { description: 'SerializedTask' },
)

export const ListTasksResponseSchema = t.Object(
  { tasks: t.Array(SerializedTaskSchema), totalTasks: t.Optional(t.Number()) },
  { description: 'The response shape for the `listTasks` call to the `scaffolder-backend`' },
)

export const ScaffolderUsageExampleSchema = t.Object(
  { description: t.Optional(t.String()), example: t.String(), notes: t.Optional(t.String()) },
  { description: 'A single scaffolder usage example' },
)

export const TemplateFilterSchema = t.Object(
  {
    description: t.Optional(t.String()),
    schema: t.Optional(
      t.Object({
        input: t.Optional(JsonObjectSchema),
        arguments: t.Optional(t.Array(JsonObjectSchema)),
        output: t.Optional(JsonObjectSchema),
      }),
    ),
    examples: t.Optional(t.Array(ScaffolderUsageExampleSchema)),
  },
  {
    description:
      'The response shape for a single filter in the `listTemplatingExtensions` call to the `scaffolder-backend`',
  },
)

export const TemplateGlobalFunctionSchema = t.Object(
  {
    description: t.Optional(t.String()),
    schema: t.Optional(
      t.Object({
        arguments: t.Optional(t.Array(JsonObjectSchema)),
        output: t.Optional(JsonObjectSchema),
      }),
    ),
    examples: t.Optional(t.Array(ScaffolderUsageExampleSchema)),
  },
  {
    description:
      'The response shape for a single global function in the `listTemplatingExtensions` call to the `scaffolder-backend`',
  },
)

export const TemplateGlobalValueSchema = t.Object(
  { description: t.Optional(t.String()), value: t.Union([t.Object({}), t.Null()]) },
  {
    description:
      'The response shape for a single global value in the `listTemplatingExtensions` call to the `scaffolder-backend`',
  },
)

export const ListTemplatingExtensionsResponseSchema = t.Object(
  {
    filters: t.Record(t.String(), TemplateFilterSchema),
    globals: t.Object({
      functions: t.Record(t.String(), TemplateGlobalFunctionSchema),
      values: t.Record(t.String(), TemplateGlobalValueSchema),
    }),
  },
  {
    description:
      'The response shape for the `listTemplatingExtensions` call to the `scaffolder-backend`',
  },
)

export const ScaffolderScaffoldOptionsSchema = t.Object(
  {
    templateRef: t.String(),
    values: t.Record(t.String(), t.Unknown()),
    secrets: t.Optional(t.Record(t.String(), t.String())),
  },
  { description: 'The input options to the `scaffold` method of the `ScaffolderClient`.' },
)

export const TaskEventTypeSchema = t.UnionEnum(['cancelled', 'completion', 'log', 'recovered'], {
  description: 'TaskEventType',
  default: undefined,
})

export const SerializedTaskEventSchema = t.Object(
  {
    id: t.Integer({ maximum: 9007199254740991 }),
    isTaskRecoverable: t.Optional(t.Boolean()),
    taskId: t.String(),
    body: t.Intersect([
      JsonObjectSchema,
      t.Object({
        message: t.String(),
        status: t.Optional(TaskStatusSchema),
        stepId: t.Optional(t.String()),
      }),
    ]),
    type: TaskEventTypeSchema,
    createdAt: t.String(),
  },
  { description: 'SerializedTaskEvent' },
)

export const TaskSecretsSchema = t.Intersect(
  [t.Record(t.String(), t.String()), t.Object({ backstageToken: t.Optional(t.String()) })],
  { description: 'TaskSecrets' },
)

export const TemplateParameterSchemaSchema = t.Object(
  {
    title: t.String(),
    description: t.Optional(t.String()),
    steps: t.Array(
      t.Object({
        title: t.String(),
        description: t.Optional(t.String()),
        when: t.Optional(t.Union([t.String(), t.Boolean()])),
        schema: t.Object({}),
      }),
    ),
  },
  {
    additionalProperties: t.Unknown(),
    description:
      'The shape of each entry of parameters which gets rendered\nas a separate step in the wizard input',
  },
)

export const ValidationErrorSchema = t.Object(
  {
    path: t.Array(t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })])),
    property: t.String(),
    message: t.String(),
    instance: t.Object({}),
    name: t.String(),
    argument: t.Union([t.Boolean(), t.Number(), t.Object({}), t.String()]),
    stack: t.String(),
  },
  { additionalProperties: t.Unknown() },
)

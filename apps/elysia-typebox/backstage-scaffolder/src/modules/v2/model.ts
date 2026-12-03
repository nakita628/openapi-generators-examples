import { t, type UnwrapSchema } from 'elysia'
import {
  DryRunResultSchema,
  JsonObjectSchema,
  SerializedTaskEventSchema,
  TaskStatusSchema,
  ValidationErrorSchema,
} from '../../components/schemas'

export const V2Model = {
  GetTemplateParameterSchemaParams: t.Object({
    namespace: t.String(),
    kind: t.String(),
    name: t.String(),
  }),
  ListTasksQuery: t.Object({
    createdBy: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    order: t.Optional(t.Array(t.String())),
    status: t.Optional(t.Array(t.String())),
  }),
  ScaffoldResponse201: t.Object({ id: t.String() }),
  ScaffoldResponse400: t.Object({ errors: t.Array(ValidationErrorSchema) }),
  GetTaskParams: t.Object({ taskId: t.String() }),
  CancelTaskParams: t.Object({ taskId: t.String() }),
  CancelTaskResponse200: t.Object({ status: t.Optional(TaskStatusSchema) }),
  RetryParams: t.Object({ taskId: t.String() }),
  RetryBody: t.Object({ secrets: t.Optional(t.Record(t.String(), t.String())) }),
  RetryResponse201: t.Object({ id: t.String() }),
  RetryResponse400: t.Object({ errors: t.Array(ValidationErrorSchema) }),
  StreamLogsPollingParams: t.Object({ taskId: t.String() }),
  StreamLogsPollingQuery: t.Object({ after: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  StreamLogsPollingResponse200: t.Array(SerializedTaskEventSchema),
  DryRunBody: t.Object({
    template: t.Object({}),
    values: JsonObjectSchema,
    secrets: t.Optional(t.Record(t.String(), t.String())),
    directoryContents: t.Array(
      t.Object({ path: t.Optional(t.String()), base64Content: t.Optional(t.String()) }),
    ),
  }),
  DryRunResponse200: t.Intersect([
    DryRunResultSchema,
    t.Object({
      steps: t.Array(
        t.Object(
          { id: t.String(), name: t.String(), action: t.String() },
          { additionalProperties: t.Unknown() },
        ),
      ),
      directoryContents: t.Optional(
        t.Array(
          t.Object({
            path: t.String(),
            executable: t.Optional(t.Boolean()),
            base64Content: t.String(),
          }),
        ),
      ),
    }),
  ]),
  DryRunResponse400: t.Object({ errors: t.Array(ValidationErrorSchema) }),
  AutocompleteParams: t.Object({ provider: t.String(), resource: t.String() }),
  AutocompleteBody: t.Object({ context: t.Record(t.String(), t.String()), token: t.String() }),
  AutocompleteResponse200: t.Object({
    results: t.Array(t.Object({ title: t.Optional(t.String()), id: t.String() })),
  }),
  AutocompleteResponse400: t.Object({
    message: t.Optional(t.String()),
    name: t.Optional(t.String()),
  }),
} as const

export type V2Model = { [k in keyof typeof V2Model]: UnwrapSchema<(typeof V2Model)[k]> }

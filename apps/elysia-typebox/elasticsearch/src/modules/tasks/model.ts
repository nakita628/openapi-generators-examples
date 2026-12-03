import { t, type UnwrapSchema } from 'elysia'
import { TypesErrorCauseSchema, TasksTypesTaskInfoSchema } from '../../components/schemas'

export const TasksModel = {
  tasksCancelQuery: t.Object({
    actions: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    nodes: t.Optional(t.Array(t.String())),
    parent_task_id: t.Optional(t.String()),
    wait_for_completion: t.Optional(t.Boolean({ default: false })),
  }),
  tasksCancel1Params: t.Object({ task_id: t.String() }),
  tasksCancel1Query: t.Object({
    actions: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    nodes: t.Optional(t.Array(t.String())),
    parent_task_id: t.Optional(t.String()),
    wait_for_completion: t.Optional(t.Boolean({ default: false })),
  }),
  tasksGetParams: t.Object({ task_id: t.String() }),
  tasksGetQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    wait_for_completion: t.Optional(t.Boolean({ default: false })),
  }),
  tasksGetResponse200: t.Object({
    completed: t.Boolean(),
    task: TasksTypesTaskInfoSchema,
    response: t.Optional(t.Object({})),
    error: t.Optional(TypesErrorCauseSchema),
  }),
  tasksListQuery: t.Object({
    actions: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    detailed: t.Optional(t.Boolean({ default: false })),
    group_by: t.Optional(t.UnionEnum(['nodes', 'parents', 'none'], { default: undefined })),
    nodes: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    parent_task_id: t.Optional(t.String()),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    wait_for_completion: t.Optional(t.Boolean({ default: false })),
  }),
} as const

export type TasksModel = { [k in keyof typeof TasksModel]: UnwrapSchema<(typeof TasksModel)[k]> }

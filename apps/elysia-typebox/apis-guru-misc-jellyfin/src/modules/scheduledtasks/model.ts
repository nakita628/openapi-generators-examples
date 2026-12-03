import { t, type UnwrapSchema } from 'elysia'
import { TaskInfoSchema, TaskTriggerInfoSchema } from '../../components/schemas'

export const ScheduledtasksModel = {
  GetTasksQuery: t.Object({
    isHidden: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional filter tasks that are hidden, or not.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    isEnabled: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional filter tasks that are enabled, or not.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  GetTasksResponse200: t.Array(TaskInfoSchema),
  StartTaskParams: t.Object({ taskId: t.String({ description: 'Task Id.' }) }),
  StopTaskParams: t.Object({ taskId: t.String({ description: 'Task Id.' }) }),
  GetTaskParams: t.Object({ taskId: t.String({ description: 'Task Id.' }) }),
  UpdateTaskParams: t.Object({ taskId: t.String({ description: 'Task Id.' }) }),
  UpdateTaskBody: t.Array(TaskTriggerInfoSchema, { description: 'Triggers.' }),
} as const

export type ScheduledtasksModel = {
  [k in keyof typeof ScheduledtasksModel]: UnwrapSchema<(typeof ScheduledtasksModel)[k]>
}

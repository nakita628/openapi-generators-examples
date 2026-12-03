import { t, type UnwrapSchema } from 'elysia'
import { TaskInfoSchema, TaskTriggerInfoSchema } from '../../components/schemas'

export const ScheduledtasksModel = {
  GetTasksQuery: t.Object({
    isHidden: t.Optional(t.Boolean()),
    isEnabled: t.Optional(t.Boolean()),
  }),
  GetTasksResponse200: t.Array(TaskInfoSchema),
  GetTaskParams: t.Object({ taskId: t.String() }),
  UpdateTaskParams: t.Object({ taskId: t.String() }),
  UpdateTaskBody: t.Array(TaskTriggerInfoSchema),
  StartTaskParams: t.Object({ taskId: t.String() }),
  StopTaskParams: t.Object({ taskId: t.String() }),
} as const

export type ScheduledtasksModel = {
  [k in keyof typeof ScheduledtasksModel]: UnwrapSchema<(typeof ScheduledtasksModel)[k]>
}

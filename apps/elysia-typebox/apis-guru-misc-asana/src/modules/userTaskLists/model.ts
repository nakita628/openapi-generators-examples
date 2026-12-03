import { t, type UnwrapSchema } from 'elysia'
import { TaskCompactSchema, UserTaskListCompactSchema } from '../../components/schemas'

export const UserTaskListsModel = {
  getUserTaskListParams: t.Object({ user_task_list_gid: t.String() }),
  getUserTaskListQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  getUserTaskListResponse200: t.Object({ data: t.Optional(UserTaskListCompactSchema) }),
  getTasksForUserTaskListParams: t.Object({ user_task_list_gid: t.String() }),
  getTasksForUserTaskListQuery: t.Object({
    completed_since: t.Optional(t.String()),
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.String()),
  }),
  getTasksForUserTaskListResponse200: t.Object({ data: t.Optional(t.Array(TaskCompactSchema)) }),
} as const

export type UserTaskListsModel = {
  [k in keyof typeof UserTaskListsModel]: UnwrapSchema<(typeof UserTaskListsModel)[k]>
}

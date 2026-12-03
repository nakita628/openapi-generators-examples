import { t, type UnwrapSchema } from 'elysia'
import { TaskWithCursorSchema } from '../../components/schemas'

export const TasksModel = {
  listTasksQuery: t.Object({
    ownerId: t.Optional(t.Array(t.String())),
    taskSlug: t.Optional(t.Array(t.String())),
    workflowVersionId: t.Optional(t.Array(t.String())),
    workflowId: t.Optional(t.Array(t.String())),
    cursor: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
  }),
  listTasksResponse200: t.Array(TaskWithCursorSchema),
  getTaskParams: t.Object({ taskId: t.String() }),
  getTaskResponse200: t.Object({
    id: t.String(),
    name: t.String(),
    createdAt: t.Date(),
    workflowId: t.Optional(t.String()),
    workflowVersionId: t.Optional(t.String()),
  }),
} as const

export type TasksModel = { [k in keyof typeof TasksModel]: UnwrapSchema<(typeof TasksModel)[k]> }

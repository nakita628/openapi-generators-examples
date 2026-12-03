import { t, type UnwrapSchema } from 'elysia'

export const TasksModel = {
  listTasksQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    filter: t.Optional(t.ObjectString({})),
    sort_by: t.Optional(t.ObjectString({})),
  }),
  showTaskParams: t.Object({
    id: t.String({ pattern: '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}' }),
  }),
  updateTaskParams: t.Object({
    id: t.String({ pattern: '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}' }),
  }),
} as const

export type TasksModel = { [k in keyof typeof TasksModel]: UnwrapSchema<(typeof TasksModel)[k]> }

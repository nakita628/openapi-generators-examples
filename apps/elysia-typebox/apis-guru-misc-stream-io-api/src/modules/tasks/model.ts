import { t, type UnwrapSchema } from 'elysia'

export const TasksModel = {
  GetTaskParams: t.Object({
    id: t.String({ title: 'ID', description: 'Task ID', writeOnly: true }),
  }),
} as const

export type TasksModel = { [k in keyof typeof TasksModel]: UnwrapSchema<(typeof TasksModel)[k]> }

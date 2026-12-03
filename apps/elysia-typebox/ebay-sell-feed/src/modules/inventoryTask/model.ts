import { t, type UnwrapSchema } from 'elysia'

export const InventoryTaskModel = {
  getInventoryTasksQuery: t.Object({
    feed_type: t.Optional(t.String()),
    schedule_id: t.Optional(t.String()),
    look_back_days: t.Optional(t.String()),
    date_range: t.Optional(t.String()),
    limit: t.Optional(t.String()),
    offset: t.Optional(t.String()),
  }),
  getInventoryTaskParams: t.Object({ task_id: t.String() }),
} as const

export type InventoryTaskModel = {
  [k in keyof typeof InventoryTaskModel]: UnwrapSchema<(typeof InventoryTaskModel)[k]>
}

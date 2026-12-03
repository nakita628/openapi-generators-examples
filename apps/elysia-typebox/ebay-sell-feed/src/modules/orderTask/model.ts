import { t, type UnwrapSchema } from 'elysia'

export const OrderTaskModel = {
  getOrderTasksQuery: t.Object({
    date_range: t.Optional(t.String()),
    feed_type: t.Optional(t.String()),
    limit: t.Optional(t.String()),
    look_back_days: t.Optional(t.String()),
    offset: t.Optional(t.String()),
    schedule_id: t.Optional(t.String()),
  }),
  getOrderTaskParams: t.Object({ task_id: t.String() }),
} as const

export type OrderTaskModel = {
  [k in keyof typeof OrderTaskModel]: UnwrapSchema<(typeof OrderTaskModel)[k]>
}

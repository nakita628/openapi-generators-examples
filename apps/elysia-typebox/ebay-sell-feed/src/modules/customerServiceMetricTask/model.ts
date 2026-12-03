import { t, type UnwrapSchema } from 'elysia'

export const CustomerServiceMetricTaskModel = {
  getCustomerServiceMetricTasksQuery: t.Object({
    date_range: t.Optional(t.String()),
    feed_type: t.Optional(t.String()),
    limit: t.Optional(t.String()),
    look_back_days: t.Optional(t.String()),
    offset: t.Optional(t.String()),
  }),
  createCustomerServiceMetricTaskHeaders: t.Object({ 'accept-language': t.String() }),
  getCustomerServiceMetricTaskParams: t.Object({ task_id: t.String() }),
} as const

export type CustomerServiceMetricTaskModel = {
  [k in keyof typeof CustomerServiceMetricTaskModel]: UnwrapSchema<
    (typeof CustomerServiceMetricTaskModel)[k]
  >
}

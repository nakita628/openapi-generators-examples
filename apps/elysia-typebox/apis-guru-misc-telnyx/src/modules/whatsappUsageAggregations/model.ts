import { t, type UnwrapSchema } from 'elysia'

export const WhatsappUsageAggregationsModel = {
  getUsageAggregationsSyncQuery: t.Object({
    start_date: t.Optional(t.Date({ example: '2020-07-01T00:00:00-06:00' })),
    end_date: t.Optional(t.Date({ example: '2020-07-01T00:00:00-06:00' })),
  }),
} as const

export type WhatsappUsageAggregationsModel = {
  [k in keyof typeof WhatsappUsageAggregationsModel]: UnwrapSchema<
    (typeof WhatsappUsageAggregationsModel)[k]
  >
}

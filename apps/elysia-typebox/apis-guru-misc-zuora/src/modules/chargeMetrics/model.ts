import { t, type UnwrapSchema } from 'elysia'

export const ChargeMetricsModel = {
  GET_ChargeMetricsQuery: t.Object({ fromTimestamp: t.Date(), toTimestamp: t.Date() }),
  GET_ChargeMetricsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    accept: t.Optional(t.String()),
  }),
  GET_ChargeMetricsDiscountAllocationDetailsQuery: t.Object({
    fromTimestamp: t.Date(),
    toTimestamp: t.Date(),
  }),
  GET_ChargeMetricsDiscountAllocationDetailsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    accept: t.Optional(t.String()),
  }),
} as const

export type ChargeMetricsModel = {
  [k in keyof typeof ChargeMetricsModel]: UnwrapSchema<(typeof ChargeMetricsModel)[k]>
}

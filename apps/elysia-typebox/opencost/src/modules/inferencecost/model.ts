import { t, type UnwrapSchema } from 'elysia'

export const InferencecostModel = {
  getInferenceCostTotalQuery: t.Object({
    window: t.String(),
    costBasis: t.Optional(t.UnionEnum(['allocation', 'usage'], { default: 'allocation' })),
    aggregate: t.Optional(t.String()),
    accumulate: t.Optional(t.UnionEnum(['hour', 'day', 'week', 'month'], { default: undefined })),
    filter: t.Optional(t.String()),
  }),
  getInferenceCostTimeseriesQuery: t.Object({
    window: t.String(),
    accumulate: t.UnionEnum(['hour', 'day', 'week', 'month'], { default: undefined }),
    costBasis: t.Optional(t.UnionEnum(['allocation', 'usage'], { default: 'allocation' })),
    aggregate: t.Optional(t.String()),
    filter: t.Optional(t.String()),
  }),
} as const

export type InferencecostModel = {
  [k in keyof typeof InferencecostModel]: UnwrapSchema<(typeof InferencecostModel)[k]>
}

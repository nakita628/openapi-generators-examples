import { t, type UnwrapSchema } from 'elysia'

export const SpotMarketRequestsModel = {
  findSpotMarketRequestByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  findSpotMarketRequestByIdQuery: t.Object({ include: t.Optional(t.Array(t.String())) }),
  deleteSpotMarketRequestParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  deleteSpotMarketRequestQuery: t.Object({ force_termination: t.Optional(t.Boolean()) }),
} as const

export type SpotMarketRequestsModel = {
  [k in keyof typeof SpotMarketRequestsModel]: UnwrapSchema<(typeof SpotMarketRequestsModel)[k]>
}

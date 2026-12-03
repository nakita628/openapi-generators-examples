import { t, type UnwrapSchema } from 'elysia'

export const FindModel = {
  findListingRecommendationsQuery: t.Object({
    filter: t.Optional(t.String()),
    limit: t.Optional(t.String()),
    offset: t.Optional(t.String()),
  }),
  findListingRecommendationsHeaders: t.Object({ 'x-ebay-c-marketplace-id': t.String() }),
} as const

export type FindModel = { [k in keyof typeof FindModel]: UnwrapSchema<(typeof FindModel)[k]> }

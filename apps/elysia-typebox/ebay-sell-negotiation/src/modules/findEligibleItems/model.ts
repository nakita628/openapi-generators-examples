import { t, type UnwrapSchema } from 'elysia'

export const FindEligibleItemsModel = {
  findEligibleItemsQuery: t.Object({
    limit: t.Optional(t.String()),
    offset: t.Optional(t.String()),
  }),
  findEligibleItemsHeaders: t.Object({ 'x-ebay-c-marketplace-id': t.String() }),
} as const

export type FindEligibleItemsModel = {
  [k in keyof typeof FindEligibleItemsModel]: UnwrapSchema<(typeof FindEligibleItemsModel)[k]>
}

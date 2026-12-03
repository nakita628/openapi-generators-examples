import { t, type UnwrapSchema } from 'elysia'
import { AftermarketListingExpiryCreateSchema } from '../../components/schemas'

export const V1Model = {
  deleteListingsQuery: t.Object({ domains: t.Array(t.String()) }),
  addExpiryListingsBody: t.Array(AftermarketListingExpiryCreateSchema),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }

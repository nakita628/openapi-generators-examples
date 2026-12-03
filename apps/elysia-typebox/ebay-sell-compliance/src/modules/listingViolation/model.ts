import { t, type UnwrapSchema } from 'elysia'

export const ListingViolationModel = {
  getListingViolationsQuery: t.Object({
    compliance_type: t.Optional(t.String()),
    offset: t.Optional(t.String()),
    listing_id: t.Optional(t.String()),
    limit: t.Optional(t.String()),
    filter: t.Optional(t.String()),
  }),
  getListingViolationsHeaders: t.Object({ 'x-ebay-c-marketplace-id': t.String() }),
} as const

export type ListingViolationModel = {
  [k in keyof typeof ListingViolationModel]: UnwrapSchema<(typeof ListingViolationModel)[k]>
}

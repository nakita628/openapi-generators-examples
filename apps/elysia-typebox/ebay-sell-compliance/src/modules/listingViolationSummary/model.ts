import { t, type UnwrapSchema } from 'elysia'

export const ListingViolationSummaryModel = {
  getListingViolationsSummaryQuery: t.Object({ compliance_type: t.Optional(t.String()) }),
  getListingViolationsSummaryHeaders: t.Object({
    'x-ebay-c-marketplace-id': t.Optional(t.String()),
  }),
} as const

export type ListingViolationSummaryModel = {
  [k in keyof typeof ListingViolationSummaryModel]: UnwrapSchema<
    (typeof ListingViolationSummaryModel)[k]
  >
}

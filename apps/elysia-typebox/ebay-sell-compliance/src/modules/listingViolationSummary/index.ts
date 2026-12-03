import { Elysia, t } from 'elysia'
import { ListingViolationSummaryModel } from './model'

export const listingViolationSummary = new Elysia().get(
  '/listing_violation_summary',
  ({ query, headers }) => { throw new Error('Not implemented') },
  {
    query: ListingViolationSummaryModel.getListingViolationsSummaryQuery,
    headers: ListingViolationSummaryModel.getListingViolationsSummaryHeaders,
    response: { 200: t.Void(), 204: t.Void(), 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['listing_violation_summary'],
      description:
        'This call returns listing violation counts for a seller. A user can pass in one or more compliance types through the compliance_type query parameter. See ComplianceTypeEnum for more information on the supported listing compliance types. Listing violations are returned for multiple marketplaces if the seller sells on multiple eBay marketplaces. Note: Only a canned response, with counts for all listing compliance types, is returned in the Sandbox environment. Due to this limitation, the compliance_type query parameter (if used) will not have an effect on the response.',
      operationId: 'getListingViolationsSummary',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.inventory'] }],
    },
  },
)

import { Elysia, t } from 'elysia'
import { EligibleItemSchema, PagedEligibleItemCollectionSchema } from '../../components/schemas'
import { FindEligibleItemsModel } from './model'

export const findEligibleItems = new Elysia()
  .model({
    EligibleItem: EligibleItemSchema,
    PagedEligibleItemCollection: PagedEligibleItemCollectionSchema,
  })
  .get('/find_eligible_items', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: FindEligibleItemsModel.findEligibleItemsQuery,
    headers: FindEligibleItemsModel.findEligibleItemsHeaders,
    response: { 200: 'PagedEligibleItemCollection', 204: t.Void(), 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['offer'],
      description:
        "This method evaluates a seller's current listings and returns the set of IDs that are eligible for a seller-initiated discount offer to a buyer. A listing ID is returned only when one or more buyers have shown an &quot;interest&quot; in the listing. If any buyers have shown interest in a listing, the seller can initiate a &quot;negotiation&quot; with them by calling sendOfferToInterestedBuyers, which sends all interested buyers a message that offers the listing at a discount. For details about how to create seller offers to buyers, see Sending offers to buyers.",
      operationId: 'findEligibleItems',
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.inventory.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.inventory',
          ],
        },
      ],
    },
  })

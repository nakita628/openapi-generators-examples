import { Elysia, t } from 'elysia'
import {
  AmountSchema,
  AspectSchema,
  CharitySchema,
  ItemDraftSchema,
  ItemDraftResponseSchema,
  PricingSummarySchema,
  ProductSchema,
} from '../../components/schemas'
import { ItemDraftModel } from './model'

export const itemDraft = new Elysia()
  .model({
    Amount: AmountSchema,
    Aspect: AspectSchema,
    Charity: CharitySchema,
    ItemDraft: ItemDraftSchema,
    ItemDraftResponse: ItemDraftResponseSchema,
    PricingSummary: PricingSummarySchema,
    Product: ProductSchema,
  })
  .post('/item_draft', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ItemDraftModel.createItemDraftHeaders,
    body: 'ItemDraft',
    response: { 201: 'ItemDraftResponse', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['item_draft'],
      description:
        'This call gives Partners the ability to create an eBay draft of a item for their seller using information from their site. This lets the Partner increase the exposure of items on their site and leverage the eBay user listing experience seamlessly. This experience provides guidance on pricing, aspects, etc. and recommendations that help create a listing that is complete and improves the exposure of the listing in search results. After the listing draft is created, the seller logs into their eBay account and uses the listing experience to finish the listing and publish the item on eBay.',
      operationId: 'createItemDraft',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.item.draft'] }],
    },
  })

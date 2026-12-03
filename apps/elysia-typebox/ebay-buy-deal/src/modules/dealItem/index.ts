import { Elysia, t } from 'elysia'
import {
  AmountSchema,
  DealItemSchema,
  DealItemSearchResponseSchema,
  ImageSchema,
  MarketingPriceSchema,
  ShippingOptionSchema,
} from '../../components/schemas'
import { DealItemModel } from './model'

export const dealItem = new Elysia()
  .model({
    Amount: AmountSchema,
    DealItem: DealItemSchema,
    DealItemSearchResponse: DealItemSearchResponseSchema,
    Image: ImageSchema,
    MarketingPrice: MarketingPriceSchema,
    ShippingOption: ShippingOptionSchema,
  })
  .get('/deal_item', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DealItemModel.getDealItemsQuery,
    headers: DealItemModel.getDealItemsHeaders,
    response: { 200: 'DealItemSearchResponse', 400: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['deal_item'],
      description:
        'This method retrieves a paginated set of deal items. The result set contains all deal items associated with the specified search criteria and marketplace ID. Request headers This method uses the X-EBAY-C-ENDUSERCTX request header to support revenue sharing for eBay Partner Networks and to improve the accuracy of shipping and delivery time estimations. For details see, Request headers in the Buying Integration Guide. Restrictions This method can return a maximum of 10,000 items. For a list of supported sites and other restrictions, see API Restrictions. eBay Partner Network: In order to receive a commission for your sales, you must use the URL returned in the itemAffiliateWebUrl field to forward your buyer to the ebay.com site.',
      operationId: 'getDealItems',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/buy.deal'] }],
    },
  })

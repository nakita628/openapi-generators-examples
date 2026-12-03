import { Elysia, t } from 'elysia'
import {
  AmountSchema,
  EventItemSchema,
  EventItemSearchResponseSchema,
  ImageSchema,
  MarketingPriceSchema,
  ShippingOptionSchema,
} from '../../components/schemas'
import { EventItemModel } from './model'

export const eventItem = new Elysia()
  .model({
    Amount: AmountSchema,
    EventItem: EventItemSchema,
    EventItemSearchResponse: EventItemSearchResponseSchema,
    Image: ImageSchema,
    MarketingPrice: MarketingPriceSchema,
    ShippingOption: ShippingOptionSchema,
  })
  .get('/event_item', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: EventItemModel.getEventItemsQuery,
    headers: EventItemModel.getEventItemsHeaders,
    response: { 200: 'EventItemSearchResponse', 400: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['event_item'],
      description:
        'This method returns a paginated set of event items. The result set contains all event items associated with the specified search criteria and marketplace ID. Request headers This method uses the X-EBAY-C-ENDUSERCTX request header to support revenue sharing for eBay Partner Networks and to improve the accuracy of shipping and delivery time estimations. For details see, Request headers in the Buying Integration Guide. Restrictions This method can return a maximum of 10,000 items. For a list of supported sites and other restrictions, see API Restrictions. eBay Partner Network: In order to receive a commission for your sales, you must use the URL returned in the itemAffiliateWebUrl field to forward your buyer to the ebay.com site.',
      operationId: 'getEventItems',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/buy.deal'] }],
    },
  })

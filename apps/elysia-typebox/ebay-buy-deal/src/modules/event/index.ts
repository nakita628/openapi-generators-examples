import { Elysia, t } from 'elysia'
import {
  CouponSchema,
  EventSchema,
  EventSearchResponseSchema,
  ImageSchema,
  TermsSchema,
} from '../../components/schemas'
import { EventModel } from './model'

export const event = new Elysia()
  .model({
    Coupon: CouponSchema,
    Event: EventSchema,
    EventSearchResponse: EventSearchResponseSchema,
    Image: ImageSchema,
    Terms: TermsSchema,
  })
  .get('/event', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: EventModel.getEventsQuery,
    headers: EventModel.getEventsHeaders,
    response: { 200: 'EventSearchResponse', 400: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['event'],
      description:
        'This method returns paginated results containing all eBay events for the specified marketplace. Request headers This method uses the X-EBAY-C-ENDUSERCTX request header to support revenue sharing for eBay Partner Networks and to improve the accuracy of shipping and delivery time estimations. For details see, Request headers in the Buying Integration Guide. Restrictions This method can return a maximum of 10,000 items. For a list of supported sites and other restrictions, see API Restrictions. eBay Partner Network: In order to receive a commission for your sales, you must use the URL returned in the itemAffiliateWebUrl field to forward your buyer to the ebay.com site.',
      operationId: 'getEvents',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/buy.deal'] }],
    },
  })
  .get('/event/:event_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventModel.getEventParams,
    headers: EventModel.getEventHeaders,
    response: { 200: 'Event', 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['event'],
      description:
        'This method retrieves the details for an eBay event. The result set contains detailed information associated with the specified event ID, such as applicable coupons, start and end dates, and event terms. Request headers This method uses the X-EBAY-C-ENDUSERCTX request header to support revenue sharing for eBay Partner Networks and to improve the accuracy of shipping and delivery time estimations. For details see, Request headers in the Buying Integration Guide. Restrictions This method can return a maximum of 10,000 items. For a list of supported sites and other restrictions, see API Restrictions. eBay Partner Network: In order to receive a commission for your sales, you must use the URL returned in the itemAffiliateWebUrl field to forward your buyer to the ebay.com site.',
      operationId: 'getEvent',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/buy.deal'] }],
    },
  })

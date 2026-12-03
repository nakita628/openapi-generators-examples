import { Elysia } from 'elysia'
import {
  DateTimeSchema,
  OrderTrackingSignalSchema,
  OrderTrackingSignalLineItemDetailsSchema,
  OrderTrackingSignalShipmentLineItemMappingSchema,
  OrderTrackingSignalShippingInfoSchema,
  PriceAmountSchema,
  TimeZoneSchema,
} from '../../components/schemas'
import { OrdertrackingsignalsModel } from './model'

export const ordertrackingsignals = new Elysia()
  .model({
    DateTime: DateTimeSchema,
    OrderTrackingSignal: OrderTrackingSignalSchema,
    OrderTrackingSignalLineItemDetails: OrderTrackingSignalLineItemDetailsSchema,
    OrderTrackingSignalShipmentLineItemMapping: OrderTrackingSignalShipmentLineItemMappingSchema,
    OrderTrackingSignalShippingInfo: OrderTrackingSignalShippingInfoSchema,
    PriceAmount: PriceAmountSchema,
    TimeZone: TimeZoneSchema,
  })
  .post('/:cssGroupId/ordertrackingsignals', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrdertrackingsignalsModel.contentOrdertrackingsignalsCreateParams,
    query: OrdertrackingsignalsModel.contentOrdertrackingsignalsCreateQuery,
    body: 'OrderTrackingSignal',
    response: { 200: 'OrderTrackingSignal' },
    detail: {
      tags: ['ordertrackingsignals'],
      description: 'Creates new order tracking signal.',
      operationId: 'content.ordertrackingsignals.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })

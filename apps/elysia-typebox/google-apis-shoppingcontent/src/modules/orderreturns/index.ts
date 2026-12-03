import { Elysia } from 'elysia'
import {
  CustomerReturnReasonSchema,
  MerchantOrderReturnSchema,
  MerchantOrderReturnItemSchema,
  OrderLineItemProductSchema,
  OrderLineItemProductFeeSchema,
  OrderLineItemProductVariantAttributeSchema,
  OrderreturnsListResponseSchema,
  PriceSchema,
  RefundReasonSchema,
  ReturnShipmentSchema,
  ShipmentTrackingInfoSchema,
} from '../../components/schemas'
import { OrderreturnsModel } from './model'

export const orderreturns = new Elysia()
  .model({
    CustomerReturnReason: CustomerReturnReasonSchema,
    MerchantOrderReturn: MerchantOrderReturnSchema,
    MerchantOrderReturnItem: MerchantOrderReturnItemSchema,
    OrderLineItemProduct: OrderLineItemProductSchema,
    OrderLineItemProductFee: OrderLineItemProductFeeSchema,
    OrderLineItemProductVariantAttribute: OrderLineItemProductVariantAttributeSchema,
    OrderreturnsListResponse: OrderreturnsListResponseSchema,
    Price: PriceSchema,
    RefundReason: RefundReasonSchema,
    ReturnShipment: ReturnShipmentSchema,
    ShipmentTrackingInfo: ShipmentTrackingInfoSchema,
  })
  .get('/:merchantId/orderreturns', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrderreturnsModel.contentOrderreturnsListParams,
    query: OrderreturnsModel.contentOrderreturnsListQuery,
    response: { 200: 'OrderreturnsListResponse' },
    detail: {
      tags: ['orderreturns'],
      description: 'Lists order returns in your Merchant Center account.',
      operationId: 'content.orderreturns.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:merchantId/orderreturns/:returnId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrderreturnsModel.contentOrderreturnsGetParams,
    query: OrderreturnsModel.contentOrderreturnsGetQuery,
    response: { 200: 'MerchantOrderReturn' },
    detail: {
      tags: ['orderreturns'],
      description: 'Retrieves an order return from your Merchant Center account.',
      operationId: 'content.orderreturns.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })

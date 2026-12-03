import { Elysia } from 'elysia'
import {
  CustomerReturnReasonSchema,
  MerchantOrderReturnSchema,
  MerchantOrderReturnItemSchema,
  MerchantRejectionReasonSchema,
  MonetaryAmountSchema,
  OrderLineItemProductSchema,
  OrderLineItemProductFeeSchema,
  OrderLineItemProductVariantAttributeSchema,
  OrderreturnsAcknowledgeRequestSchema,
  OrderreturnsAcknowledgeResponseSchema,
  OrderreturnsCreateOrderReturnRequestSchema,
  OrderreturnsCreateOrderReturnResponseSchema,
  OrderreturnsLineItemSchema,
  OrderreturnsListResponseSchema,
  OrderreturnsPartialRefundSchema,
  OrderreturnsProcessRequestSchema,
  OrderreturnsProcessResponseSchema,
  OrderreturnsRefundOperationSchema,
  OrderreturnsRejectOperationSchema,
  OrderreturnsReturnItemSchema,
  PriceSchema,
  RefundReasonSchema,
  ReturnPricingInfoSchema,
  ReturnShipmentSchema,
  ReturnShippingLabelSchema,
  ShipmentTrackingInfoSchema,
} from '../../components/schemas'
import { OrderreturnsModel } from './model'

export const orderreturns = new Elysia()
  .model({
    CustomerReturnReason: CustomerReturnReasonSchema,
    MerchantOrderReturn: MerchantOrderReturnSchema,
    MerchantOrderReturnItem: MerchantOrderReturnItemSchema,
    MerchantRejectionReason: MerchantRejectionReasonSchema,
    MonetaryAmount: MonetaryAmountSchema,
    OrderLineItemProduct: OrderLineItemProductSchema,
    OrderLineItemProductFee: OrderLineItemProductFeeSchema,
    OrderLineItemProductVariantAttribute: OrderLineItemProductVariantAttributeSchema,
    OrderreturnsAcknowledgeRequest: OrderreturnsAcknowledgeRequestSchema,
    OrderreturnsAcknowledgeResponse: OrderreturnsAcknowledgeResponseSchema,
    OrderreturnsCreateOrderReturnRequest: OrderreturnsCreateOrderReturnRequestSchema,
    OrderreturnsCreateOrderReturnResponse: OrderreturnsCreateOrderReturnResponseSchema,
    OrderreturnsLineItem: OrderreturnsLineItemSchema,
    OrderreturnsListResponse: OrderreturnsListResponseSchema,
    OrderreturnsPartialRefund: OrderreturnsPartialRefundSchema,
    OrderreturnsProcessRequest: OrderreturnsProcessRequestSchema,
    OrderreturnsProcessResponse: OrderreturnsProcessResponseSchema,
    OrderreturnsRefundOperation: OrderreturnsRefundOperationSchema,
    OrderreturnsRejectOperation: OrderreturnsRejectOperationSchema,
    OrderreturnsReturnItem: OrderreturnsReturnItemSchema,
    Price: PriceSchema,
    RefundReason: RefundReasonSchema,
    ReturnPricingInfo: ReturnPricingInfoSchema,
    ReturnShipment: ReturnShipmentSchema,
    ReturnShippingLabel: ReturnShippingLabelSchema,
    ShipmentTrackingInfo: ShipmentTrackingInfoSchema,
  })
  .get('/:cssGroupId/orderreturns', ({ params, query }) => { throw new Error('Not implemented') }, {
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
  .post('/:cssGroupId/orderreturns/createOrderReturn', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrderreturnsModel.contentOrderreturnsCreateorderreturnParams,
    query: OrderreturnsModel.contentOrderreturnsCreateorderreturnQuery,
    body: 'OrderreturnsCreateOrderReturnRequest',
    response: { 200: 'OrderreturnsCreateOrderReturnResponse' },
    detail: {
      tags: ['orderreturns'],
      description: 'Create return in your Merchant Center account.',
      operationId: 'content.orderreturns.createorderreturn',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:cssGroupId/orderreturns/:returnId', ({ params, query }) => { throw new Error('Not implemented') }, {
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
  .post('/:cssGroupId/orderreturns/:returnId/acknowledge', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrderreturnsModel.contentOrderreturnsAcknowledgeParams,
    query: OrderreturnsModel.contentOrderreturnsAcknowledgeQuery,
    body: 'OrderreturnsAcknowledgeRequest',
    response: { 200: 'OrderreturnsAcknowledgeResponse' },
    detail: {
      tags: ['orderreturns'],
      description: 'Acks an order return in your Merchant Center account.',
      operationId: 'content.orderreturns.acknowledge',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:cssGroupId/orderreturns/:returnId/labels', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrderreturnsModel.contentOrderreturnsLabelsCreateParams,
    query: OrderreturnsModel.contentOrderreturnsLabelsCreateQuery,
    body: 'ReturnShippingLabel',
    response: { 200: 'ReturnShippingLabel' },
    detail: {
      tags: ['orderreturns'],
      description:
        'Links a return shipping label to a return id. You can only create one return label per return id. Since the label is sent to the buyer, the linked return label cannot be updated or deleted. If you try to create multiple return shipping labels for a single return id, every create request except the first will fail.',
      operationId: 'content.orderreturns.labels.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:cssGroupId/orderreturns/:returnId/process', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrderreturnsModel.contentOrderreturnsProcessParams,
    query: OrderreturnsModel.contentOrderreturnsProcessQuery,
    body: 'OrderreturnsProcessRequest',
    response: { 200: 'OrderreturnsProcessResponse' },
    detail: {
      tags: ['orderreturns'],
      description: 'Processes return in your Merchant Center account.',
      operationId: 'content.orderreturns.process',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })

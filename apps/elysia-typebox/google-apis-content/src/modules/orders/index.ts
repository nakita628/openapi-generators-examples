import { Elysia } from 'elysia'
import {
  CaptureOrderRequestSchema,
  CaptureOrderResponseSchema,
  MonetaryAmountSchema,
  OrderSchema,
  OrderAddressSchema,
  OrderCancellationSchema,
  OrderCustomerSchema,
  OrderCustomerLoyaltyInfoSchema,
  OrderCustomerMarketingRightsInfoSchema,
  OrderDeliveryDetailsSchema,
  OrderLineItemSchema,
  OrderLineItemAdjustmentSchema,
  OrderLineItemProductSchema,
  OrderLineItemProductFeeSchema,
  OrderLineItemProductVariantAttributeSchema,
  OrderLineItemReturnInfoSchema,
  OrderLineItemShippingDetailsSchema,
  OrderLineItemShippingDetailsMethodSchema,
  OrderMerchantProvidedAnnotationSchema,
  OrderOrderAnnotationSchema,
  OrderPickupDetailsSchema,
  OrderPickupDetailsCollectorSchema,
  OrderPromotionSchema,
  OrderPromotionItemSchema,
  OrderRefundSchema,
  OrderReturnSchema,
  OrderShipmentSchema,
  OrderShipmentLineItemShipmentSchema,
  OrderShipmentScheduledDeliveryDetailsSchema,
  OrdersAcknowledgeRequestSchema,
  OrdersAcknowledgeResponseSchema,
  OrdersCancelLineItemRequestSchema,
  OrdersCancelLineItemResponseSchema,
  OrdersCancelRequestSchema,
  OrdersCancelResponseSchema,
  OrdersCreateTestReturnRequestSchema,
  OrdersCreateTestReturnResponseSchema,
  OrdersCustomBatchRequestEntryCreateTestReturnReturnItemSchema,
  OrdersCustomBatchRequestEntryRefundItemItemSchema,
  OrdersCustomBatchRequestEntryRefundItemShippingSchema,
  OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema,
  OrdersCustomBatchRequestEntryUpdateShipmentScheduledDeliveryDetailsSchema,
  OrdersInStoreRefundLineItemRequestSchema,
  OrdersInStoreRefundLineItemResponseSchema,
  OrdersListResponseSchema,
  OrdersRefundItemRequestSchema,
  OrdersRefundItemResponseSchema,
  OrdersRefundOrderRequestSchema,
  OrdersRefundOrderResponseSchema,
  OrdersRejectReturnLineItemRequestSchema,
  OrdersRejectReturnLineItemResponseSchema,
  OrdersReturnRefundLineItemRequestSchema,
  OrdersReturnRefundLineItemResponseSchema,
  OrdersSetLineItemMetadataRequestSchema,
  OrdersSetLineItemMetadataResponseSchema,
  OrdersShipLineItemsRequestSchema,
  OrdersShipLineItemsResponseSchema,
  OrdersUpdateLineItemShippingDetailsRequestSchema,
  OrdersUpdateLineItemShippingDetailsResponseSchema,
  OrdersUpdateMerchantOrderIdRequestSchema,
  OrdersUpdateMerchantOrderIdResponseSchema,
  OrdersUpdateShipmentRequestSchema,
  OrdersUpdateShipmentResponseSchema,
  PriceSchema,
} from '../../components/schemas'
import { OrdersModel } from './model'

export const orders = new Elysia()
  .model({
    CaptureOrderRequest: CaptureOrderRequestSchema,
    CaptureOrderResponse: CaptureOrderResponseSchema,
    MonetaryAmount: MonetaryAmountSchema,
    Order: OrderSchema,
    OrderAddress: OrderAddressSchema,
    OrderCancellation: OrderCancellationSchema,
    OrderCustomer: OrderCustomerSchema,
    OrderCustomerLoyaltyInfo: OrderCustomerLoyaltyInfoSchema,
    OrderCustomerMarketingRightsInfo: OrderCustomerMarketingRightsInfoSchema,
    OrderDeliveryDetails: OrderDeliveryDetailsSchema,
    OrderLineItem: OrderLineItemSchema,
    OrderLineItemAdjustment: OrderLineItemAdjustmentSchema,
    OrderLineItemProduct: OrderLineItemProductSchema,
    OrderLineItemProductFee: OrderLineItemProductFeeSchema,
    OrderLineItemProductVariantAttribute: OrderLineItemProductVariantAttributeSchema,
    OrderLineItemReturnInfo: OrderLineItemReturnInfoSchema,
    OrderLineItemShippingDetails: OrderLineItemShippingDetailsSchema,
    OrderLineItemShippingDetailsMethod: OrderLineItemShippingDetailsMethodSchema,
    OrderMerchantProvidedAnnotation: OrderMerchantProvidedAnnotationSchema,
    OrderOrderAnnotation: OrderOrderAnnotationSchema,
    OrderPickupDetails: OrderPickupDetailsSchema,
    OrderPickupDetailsCollector: OrderPickupDetailsCollectorSchema,
    OrderPromotion: OrderPromotionSchema,
    OrderPromotionItem: OrderPromotionItemSchema,
    OrderRefund: OrderRefundSchema,
    OrderReturn: OrderReturnSchema,
    OrderShipment: OrderShipmentSchema,
    OrderShipmentLineItemShipment: OrderShipmentLineItemShipmentSchema,
    OrderShipmentScheduledDeliveryDetails: OrderShipmentScheduledDeliveryDetailsSchema,
    OrdersAcknowledgeRequest: OrdersAcknowledgeRequestSchema,
    OrdersAcknowledgeResponse: OrdersAcknowledgeResponseSchema,
    OrdersCancelLineItemRequest: OrdersCancelLineItemRequestSchema,
    OrdersCancelLineItemResponse: OrdersCancelLineItemResponseSchema,
    OrdersCancelRequest: OrdersCancelRequestSchema,
    OrdersCancelResponse: OrdersCancelResponseSchema,
    OrdersCreateTestReturnRequest: OrdersCreateTestReturnRequestSchema,
    OrdersCreateTestReturnResponse: OrdersCreateTestReturnResponseSchema,
    OrdersCustomBatchRequestEntryCreateTestReturnReturnItem:
      OrdersCustomBatchRequestEntryCreateTestReturnReturnItemSchema,
    OrdersCustomBatchRequestEntryRefundItemItem: OrdersCustomBatchRequestEntryRefundItemItemSchema,
    OrdersCustomBatchRequestEntryRefundItemShipping:
      OrdersCustomBatchRequestEntryRefundItemShippingSchema,
    OrdersCustomBatchRequestEntryShipLineItemsShipmentInfo:
      OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema,
    OrdersCustomBatchRequestEntryUpdateShipmentScheduledDeliveryDetails:
      OrdersCustomBatchRequestEntryUpdateShipmentScheduledDeliveryDetailsSchema,
    OrdersInStoreRefundLineItemRequest: OrdersInStoreRefundLineItemRequestSchema,
    OrdersInStoreRefundLineItemResponse: OrdersInStoreRefundLineItemResponseSchema,
    OrdersListResponse: OrdersListResponseSchema,
    OrdersRefundItemRequest: OrdersRefundItemRequestSchema,
    OrdersRefundItemResponse: OrdersRefundItemResponseSchema,
    OrdersRefundOrderRequest: OrdersRefundOrderRequestSchema,
    OrdersRefundOrderResponse: OrdersRefundOrderResponseSchema,
    OrdersRejectReturnLineItemRequest: OrdersRejectReturnLineItemRequestSchema,
    OrdersRejectReturnLineItemResponse: OrdersRejectReturnLineItemResponseSchema,
    OrdersReturnRefundLineItemRequest: OrdersReturnRefundLineItemRequestSchema,
    OrdersReturnRefundLineItemResponse: OrdersReturnRefundLineItemResponseSchema,
    OrdersSetLineItemMetadataRequest: OrdersSetLineItemMetadataRequestSchema,
    OrdersSetLineItemMetadataResponse: OrdersSetLineItemMetadataResponseSchema,
    OrdersShipLineItemsRequest: OrdersShipLineItemsRequestSchema,
    OrdersShipLineItemsResponse: OrdersShipLineItemsResponseSchema,
    OrdersUpdateLineItemShippingDetailsRequest: OrdersUpdateLineItemShippingDetailsRequestSchema,
    OrdersUpdateLineItemShippingDetailsResponse: OrdersUpdateLineItemShippingDetailsResponseSchema,
    OrdersUpdateMerchantOrderIdRequest: OrdersUpdateMerchantOrderIdRequestSchema,
    OrdersUpdateMerchantOrderIdResponse: OrdersUpdateMerchantOrderIdResponseSchema,
    OrdersUpdateShipmentRequest: OrdersUpdateShipmentRequestSchema,
    OrdersUpdateShipmentResponse: OrdersUpdateShipmentResponseSchema,
    Price: PriceSchema,
  })
  .get('/:cssGroupId/orders', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.contentOrdersListParams,
    query: OrdersModel.contentOrdersListQuery,
    response: { 200: 'OrdersListResponse' },
    detail: {
      tags: ['orders'],
      description: 'Lists the orders in your Merchant Center account.',
      operationId: 'content.orders.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:cssGroupId/orders/:orderId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.contentOrdersGetParams,
    query: OrdersModel.contentOrdersGetQuery,
    response: { 200: 'Order' },
    detail: {
      tags: ['orders'],
      description: 'Retrieves an order from your Merchant Center account.',
      operationId: 'content.orders.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:cssGroupId/orders/:orderId/acknowledge', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.contentOrdersAcknowledgeParams,
    query: OrdersModel.contentOrdersAcknowledgeQuery,
    body: 'OrdersAcknowledgeRequest',
    response: { 200: 'OrdersAcknowledgeResponse' },
    detail: {
      tags: ['orders'],
      description: 'Marks an order as acknowledged.',
      operationId: 'content.orders.acknowledge',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:cssGroupId/orders/:orderId/cancel', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.contentOrdersCancelParams,
    query: OrdersModel.contentOrdersCancelQuery,
    body: 'OrdersCancelRequest',
    response: { 200: 'OrdersCancelResponse' },
    detail: {
      tags: ['orders'],
      description: 'Cancels all line items in an order, making a full refund.',
      operationId: 'content.orders.cancel',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:cssGroupId/orders/:orderId/cancelLineItem', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.contentOrdersCancellineitemParams,
    query: OrdersModel.contentOrdersCancellineitemQuery,
    body: 'OrdersCancelLineItemRequest',
    response: { 200: 'OrdersCancelLineItemResponse' },
    detail: {
      tags: ['orders'],
      description: 'Cancels a line item, making a full refund.',
      operationId: 'content.orders.cancellineitem',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:cssGroupId/orders/:orderId/captureOrder', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.contentOrdersCaptureOrderParams,
    query: OrdersModel.contentOrdersCaptureOrderQuery,
    body: 'CaptureOrderRequest',
    response: { 200: 'CaptureOrderResponse' },
    detail: {
      tags: ['orders'],
      description:
        "Capture funds from the customer for the current order total. This method should be called after the merchant verifies that they are able and ready to start shipping the order. This method blocks until a response is received from the payment processsor. If this method succeeds, the merchant is guaranteed to receive funds for the order after shipment. If the request fails, it can be retried or the order may be cancelled. This method cannot be called after the entire order is already shipped. A rejected error code is returned when the payment service provider has declined the charge. This indicates a problem between the PSP and either the merchant's or customer's account. Sometimes this error will be resolved by the customer. We recommend retrying these errors once per day or cancelling the order with reason `failedToCaptureFunds` if the items cannot be held.",
      operationId: 'content.orders.captureOrder',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:cssGroupId/orders/:orderId/inStoreRefundLineItem', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.contentOrdersInstorerefundlineitemParams,
    query: OrdersModel.contentOrdersInstorerefundlineitemQuery,
    body: 'OrdersInStoreRefundLineItemRequest',
    response: { 200: 'OrdersInStoreRefundLineItemResponse' },
    detail: {
      tags: ['orders'],
      description:
        'Deprecated. Notifies that item return and refund was handled directly by merchant outside of Google payments processing (for example, cash refund done in store). Note: We recommend calling the returnrefundlineitem method to refund in-store returns. We will issue the refund directly to the customer. This helps to prevent possible differences arising between merchant and Google transaction records. We also recommend having the point of sale system communicate with Google to ensure that customers do not receive a double refund by first refunding through Google then through an in-store return.',
      operationId: 'content.orders.instorerefundlineitem',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:cssGroupId/orders/:orderId/refunditem', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.contentOrdersRefunditemParams,
    query: OrdersModel.contentOrdersRefunditemQuery,
    body: 'OrdersRefundItemRequest',
    response: { 200: 'OrdersRefundItemResponse' },
    detail: {
      tags: ['orders'],
      description: 'Issues a partial or total refund for items and shipment.',
      operationId: 'content.orders.refunditem',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:cssGroupId/orders/:orderId/refundorder', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.contentOrdersRefundorderParams,
    query: OrdersModel.contentOrdersRefundorderQuery,
    body: 'OrdersRefundOrderRequest',
    response: { 200: 'OrdersRefundOrderResponse' },
    detail: {
      tags: ['orders'],
      description: 'Issues a partial or total refund for an order.',
      operationId: 'content.orders.refundorder',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:cssGroupId/orders/:orderId/rejectReturnLineItem', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.contentOrdersRejectreturnlineitemParams,
    query: OrdersModel.contentOrdersRejectreturnlineitemQuery,
    body: 'OrdersRejectReturnLineItemRequest',
    response: { 200: 'OrdersRejectReturnLineItemResponse' },
    detail: {
      tags: ['orders'],
      description: 'Rejects return on an line item.',
      operationId: 'content.orders.rejectreturnlineitem',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:cssGroupId/orders/:orderId/returnRefundLineItem', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.contentOrdersReturnrefundlineitemParams,
    query: OrdersModel.contentOrdersReturnrefundlineitemQuery,
    body: 'OrdersReturnRefundLineItemRequest',
    response: { 200: 'OrdersReturnRefundLineItemResponse' },
    detail: {
      tags: ['orders'],
      description:
        'Returns and refunds a line item. Note that this method can only be called on fully shipped orders. The Orderreturns API is the preferred way to handle returns after you receive a return from a customer. You can use Orderreturns.list or Orderreturns.get to search for the return, and then use Orderreturns.processreturn to issue the refund. If the return cannot be found, then we recommend using this API to issue a refund.',
      operationId: 'content.orders.returnrefundlineitem',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:cssGroupId/orders/:orderId/setLineItemMetadata', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.contentOrdersSetlineitemmetadataParams,
    query: OrdersModel.contentOrdersSetlineitemmetadataQuery,
    body: 'OrdersSetLineItemMetadataRequest',
    response: { 200: 'OrdersSetLineItemMetadataResponse' },
    detail: {
      tags: ['orders'],
      description:
        'Sets (or overrides if it already exists) merchant provided annotations in the form of key-value pairs. A common use case would be to supply us with additional structured information about a line item that cannot be provided through other methods. Submitted key-value pairs can be retrieved as part of the orders resource.',
      operationId: 'content.orders.setlineitemmetadata',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:cssGroupId/orders/:orderId/shipLineItems', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.contentOrdersShiplineitemsParams,
    query: OrdersModel.contentOrdersShiplineitemsQuery,
    body: 'OrdersShipLineItemsRequest',
    response: { 200: 'OrdersShipLineItemsResponse' },
    detail: {
      tags: ['orders'],
      description: 'Marks line item(s) as shipped.',
      operationId: 'content.orders.shiplineitems',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:cssGroupId/orders/:orderId/testreturn', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.contentOrdersCreatetestreturnParams,
    query: OrdersModel.contentOrdersCreatetestreturnQuery,
    body: 'OrdersCreateTestReturnRequest',
    response: { 200: 'OrdersCreateTestReturnResponse' },
    detail: {
      tags: ['orders'],
      description: 'Sandbox only. Creates a test return.',
      operationId: 'content.orders.createtestreturn',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post(
    '/:cssGroupId/orders/:orderId/updateLineItemShippingDetails',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: OrdersModel.contentOrdersUpdatelineitemshippingdetailsParams,
      query: OrdersModel.contentOrdersUpdatelineitemshippingdetailsQuery,
      body: 'OrdersUpdateLineItemShippingDetailsRequest',
      response: { 200: 'OrdersUpdateLineItemShippingDetailsResponse' },
      detail: {
        tags: ['orders'],
        description: 'Updates ship by and delivery by dates for a line item.',
        operationId: 'content.orders.updatelineitemshippingdetails',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/content'],
            Oauth2c: ['https://www.googleapis.com/auth/content'],
          },
        ],
      },
    },
  )
  .post('/:cssGroupId/orders/:orderId/updateMerchantOrderId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.contentOrdersUpdatemerchantorderidParams,
    query: OrdersModel.contentOrdersUpdatemerchantorderidQuery,
    body: 'OrdersUpdateMerchantOrderIdRequest',
    response: { 200: 'OrdersUpdateMerchantOrderIdResponse' },
    detail: {
      tags: ['orders'],
      description: 'Updates the merchant order ID for a given order.',
      operationId: 'content.orders.updatemerchantorderid',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:cssGroupId/orders/:orderId/updateShipment', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.contentOrdersUpdateshipmentParams,
    query: OrdersModel.contentOrdersUpdateshipmentQuery,
    body: 'OrdersUpdateShipmentRequest',
    response: { 200: 'OrdersUpdateShipmentResponse' },
    detail: {
      tags: ['orders'],
      description: "Updates a shipment's status, carrier, and/or tracking ID.",
      operationId: 'content.orders.updateshipment',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })

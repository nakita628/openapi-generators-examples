import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ErrorsSchema,
  OrderSchema,
  OrderAddressSchema,
  OrderCancellationSchema,
  OrderCustomerSchema,
  OrderCustomerMarketingRightsInfoSchema,
  OrderDeliveryDetailsSchema,
  OrderLegacyPromotionSchema,
  OrderLegacyPromotionBenefitSchema,
  OrderLineItemSchema,
  OrderLineItemProductSchema,
  OrderLineItemProductFeeSchema,
  OrderLineItemProductVariantAttributeSchema,
  OrderLineItemReturnInfoSchema,
  OrderLineItemShippingDetailsSchema,
  OrderLineItemShippingDetailsMethodSchema,
  OrderMerchantProvidedAnnotationSchema,
  OrderPaymentMethodSchema,
  OrderPickupDetailsSchema,
  OrderPickupDetailsCollectorSchema,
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
  OrdersCustomBatchRequestSchema,
  OrdersCustomBatchRequestEntrySchema,
  OrdersCustomBatchRequestEntryCancelSchema,
  OrdersCustomBatchRequestEntryCancelLineItemSchema,
  OrdersCustomBatchRequestEntryCreateTestReturnReturnItemSchema,
  OrdersCustomBatchRequestEntryInStoreRefundLineItemSchema,
  OrdersCustomBatchRequestEntryRefundSchema,
  OrdersCustomBatchRequestEntryRejectReturnLineItemSchema,
  OrdersCustomBatchRequestEntryReturnLineItemSchema,
  OrdersCustomBatchRequestEntryReturnRefundLineItemSchema,
  OrdersCustomBatchRequestEntrySetLineItemMetadataSchema,
  OrdersCustomBatchRequestEntryShipLineItemsSchema,
  OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema,
  OrdersCustomBatchRequestEntryUpdateLineItemShippingDetailsSchema,
  OrdersCustomBatchRequestEntryUpdateShipmentSchema,
  OrdersCustomBatchResponseSchema,
  OrdersCustomBatchResponseEntrySchema,
  OrdersInStoreRefundLineItemRequestSchema,
  OrdersInStoreRefundLineItemResponseSchema,
  OrdersListResponseSchema,
  OrdersRefundRequestSchema,
  OrdersRefundResponseSchema,
  OrdersRejectReturnLineItemRequestSchema,
  OrdersRejectReturnLineItemResponseSchema,
  OrdersReturnLineItemRequestSchema,
  OrdersReturnLineItemResponseSchema,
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
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    Order: OrderSchema,
    OrderAddress: OrderAddressSchema,
    OrderCancellation: OrderCancellationSchema,
    OrderCustomer: OrderCustomerSchema,
    OrderCustomerMarketingRightsInfo: OrderCustomerMarketingRightsInfoSchema,
    OrderDeliveryDetails: OrderDeliveryDetailsSchema,
    OrderLegacyPromotion: OrderLegacyPromotionSchema,
    OrderLegacyPromotionBenefit: OrderLegacyPromotionBenefitSchema,
    OrderLineItem: OrderLineItemSchema,
    OrderLineItemProduct: OrderLineItemProductSchema,
    OrderLineItemProductFee: OrderLineItemProductFeeSchema,
    OrderLineItemProductVariantAttribute: OrderLineItemProductVariantAttributeSchema,
    OrderLineItemReturnInfo: OrderLineItemReturnInfoSchema,
    OrderLineItemShippingDetails: OrderLineItemShippingDetailsSchema,
    OrderLineItemShippingDetailsMethod: OrderLineItemShippingDetailsMethodSchema,
    OrderMerchantProvidedAnnotation: OrderMerchantProvidedAnnotationSchema,
    OrderPaymentMethod: OrderPaymentMethodSchema,
    OrderPickupDetails: OrderPickupDetailsSchema,
    OrderPickupDetailsCollector: OrderPickupDetailsCollectorSchema,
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
    OrdersCustomBatchRequest: OrdersCustomBatchRequestSchema,
    OrdersCustomBatchRequestEntry: OrdersCustomBatchRequestEntrySchema,
    OrdersCustomBatchRequestEntryCancel: OrdersCustomBatchRequestEntryCancelSchema,
    OrdersCustomBatchRequestEntryCancelLineItem: OrdersCustomBatchRequestEntryCancelLineItemSchema,
    OrdersCustomBatchRequestEntryCreateTestReturnReturnItem:
      OrdersCustomBatchRequestEntryCreateTestReturnReturnItemSchema,
    OrdersCustomBatchRequestEntryInStoreRefundLineItem:
      OrdersCustomBatchRequestEntryInStoreRefundLineItemSchema,
    OrdersCustomBatchRequestEntryRefund: OrdersCustomBatchRequestEntryRefundSchema,
    OrdersCustomBatchRequestEntryRejectReturnLineItem:
      OrdersCustomBatchRequestEntryRejectReturnLineItemSchema,
    OrdersCustomBatchRequestEntryReturnLineItem: OrdersCustomBatchRequestEntryReturnLineItemSchema,
    OrdersCustomBatchRequestEntryReturnRefundLineItem:
      OrdersCustomBatchRequestEntryReturnRefundLineItemSchema,
    OrdersCustomBatchRequestEntrySetLineItemMetadata:
      OrdersCustomBatchRequestEntrySetLineItemMetadataSchema,
    OrdersCustomBatchRequestEntryShipLineItems: OrdersCustomBatchRequestEntryShipLineItemsSchema,
    OrdersCustomBatchRequestEntryShipLineItemsShipmentInfo:
      OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema,
    OrdersCustomBatchRequestEntryUpdateLineItemShippingDetails:
      OrdersCustomBatchRequestEntryUpdateLineItemShippingDetailsSchema,
    OrdersCustomBatchRequestEntryUpdateShipment: OrdersCustomBatchRequestEntryUpdateShipmentSchema,
    OrdersCustomBatchResponse: OrdersCustomBatchResponseSchema,
    OrdersCustomBatchResponseEntry: OrdersCustomBatchResponseEntrySchema,
    OrdersInStoreRefundLineItemRequest: OrdersInStoreRefundLineItemRequestSchema,
    OrdersInStoreRefundLineItemResponse: OrdersInStoreRefundLineItemResponseSchema,
    OrdersListResponse: OrdersListResponseSchema,
    OrdersRefundRequest: OrdersRefundRequestSchema,
    OrdersRefundResponse: OrdersRefundResponseSchema,
    OrdersRejectReturnLineItemRequest: OrdersRejectReturnLineItemRequestSchema,
    OrdersRejectReturnLineItemResponse: OrdersRejectReturnLineItemResponseSchema,
    OrdersReturnLineItemRequest: OrdersReturnLineItemRequestSchema,
    OrdersReturnLineItemResponse: OrdersReturnLineItemResponseSchema,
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
  .post('/orders/batch', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: OrdersModel.contentOrdersCustombatchQuery,
    body: 'OrdersCustomBatchRequest',
    response: { 200: 'OrdersCustomBatchResponse' },
    detail: {
      tags: ['orders'],
      description: 'Retrieves or modifies multiple orders in a single request.',
      operationId: 'content.orders.custombatch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:merchantId/orders', ({ params, query }) => { throw new Error('Not implemented') }, {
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
  .get('/:merchantId/orders/:orderId', ({ params, query }) => { throw new Error('Not implemented') }, {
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
  .post('/:merchantId/orders/:orderId/acknowledge', ({ params, query, body }) => { throw new Error('Not implemented') }, {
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
  .post('/:merchantId/orders/:orderId/cancel', ({ params, query, body }) => { throw new Error('Not implemented') }, {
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
  .post('/:merchantId/orders/:orderId/cancelLineItem', ({ params, query, body }) => { throw new Error('Not implemented') }, {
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
  .post('/:merchantId/orders/:orderId/inStoreRefundLineItem', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.contentOrdersInstorerefundlineitemParams,
    query: OrdersModel.contentOrdersInstorerefundlineitemQuery,
    body: 'OrdersInStoreRefundLineItemRequest',
    response: { 200: 'OrdersInStoreRefundLineItemResponse' },
    detail: {
      tags: ['orders'],
      description:
        'Deprecated. Notifies that item return and refund was handled directly by merchant outside of Google payments processing (e.g. cash refund done in store). Note: We recommend calling the returnrefundlineitem method to refund in-store returns. We will issue the refund directly to the customer. This helps to prevent possible differences arising between merchant and Google transaction records. We also recommend having the point of sale system communicate with Google to ensure that customers do not receive a double refund by first refunding via Google then via an in-store return.',
      operationId: 'content.orders.instorerefundlineitem',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:merchantId/orders/:orderId/refund', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.contentOrdersRefundParams,
    query: OrdersModel.contentOrdersRefundQuery,
    body: 'OrdersRefundRequest',
    response: { 200: 'OrdersRefundResponse' },
    detail: {
      tags: ['orders'],
      description: 'Deprecated, please use returnRefundLineItem instead.',
      operationId: 'content.orders.refund',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:merchantId/orders/:orderId/rejectReturnLineItem', ({ params, query, body }) => { throw new Error('Not implemented') }, {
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
  .post('/:merchantId/orders/:orderId/returnLineItem', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.contentOrdersReturnlineitemParams,
    query: OrdersModel.contentOrdersReturnlineitemQuery,
    body: 'OrdersReturnLineItemRequest',
    response: { 200: 'OrdersReturnLineItemResponse' },
    detail: {
      tags: ['orders'],
      description: 'Returns a line item.',
      operationId: 'content.orders.returnlineitem',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:merchantId/orders/:orderId/returnRefundLineItem', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.contentOrdersReturnrefundlineitemParams,
    query: OrdersModel.contentOrdersReturnrefundlineitemQuery,
    body: 'OrdersReturnRefundLineItemRequest',
    response: { 200: 'OrdersReturnRefundLineItemResponse' },
    detail: {
      tags: ['orders'],
      description:
        'Returns and refunds a line item. Note that this method can only be called on fully shipped orders. Please also note that the Orderreturns API is the preferred way to handle returns after you receive a return from a customer. You can use Orderreturns.list or Orderreturns.get to search for the return, and then use Orderreturns.processreturn to issue the refund. If the return cannot be found, then we recommend using this API to issue a refund.',
      operationId: 'content.orders.returnrefundlineitem',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:merchantId/orders/:orderId/setLineItemMetadata', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.contentOrdersSetlineitemmetadataParams,
    query: OrdersModel.contentOrdersSetlineitemmetadataQuery,
    body: 'OrdersSetLineItemMetadataRequest',
    response: { 200: 'OrdersSetLineItemMetadataResponse' },
    detail: {
      tags: ['orders'],
      description:
        'Sets (or overrides if it already exists) merchant provided annotations in the form of key-value pairs. A common use case would be to supply us with additional structured information about a line item that cannot be provided via other methods. Submitted key-value pairs can be retrieved as part of the orders resource.',
      operationId: 'content.orders.setlineitemmetadata',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:merchantId/orders/:orderId/shipLineItems', ({ params, query, body }) => { throw new Error('Not implemented') }, {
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
  .post('/:merchantId/orders/:orderId/testreturn', ({ params, query, body }) => { throw new Error('Not implemented') }, {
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
    '/:merchantId/orders/:orderId/updateLineItemShippingDetails',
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
  .post('/:merchantId/orders/:orderId/updateMerchantOrderId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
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
  .post('/:merchantId/orders/:orderId/updateShipment', ({ params, query, body }) => { throw new Error('Not implemented') }, {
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

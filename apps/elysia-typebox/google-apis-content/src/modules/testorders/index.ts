import { Elysia } from 'elysia'
import {
  OrderLineItemProductFeeSchema,
  OrderLineItemProductVariantAttributeSchema,
  OrderLineItemReturnInfoSchema,
  OrderLineItemShippingDetailsSchema,
  OrderLineItemShippingDetailsMethodSchema,
  OrderPromotionSchema,
  OrderPromotionItemSchema,
  OrdersAdvanceTestOrderResponseSchema,
  OrdersCancelTestOrderByCustomerRequestSchema,
  OrdersCancelTestOrderByCustomerResponseSchema,
  OrdersCreateTestOrderRequestSchema,
  OrdersCreateTestOrderResponseSchema,
  PriceSchema,
  TestOrderSchema,
  TestOrderAddressSchema,
  TestOrderDeliveryDetailsSchema,
  TestOrderLineItemSchema,
  TestOrderLineItemProductSchema,
  TestOrderPickupDetailsSchema,
  TestOrderPickupDetailsPickupPersonSchema,
} from '../../components/schemas'
import { TestordersModel } from './model'

export const testorders = new Elysia()
  .model({
    OrderLineItemProductFee: OrderLineItemProductFeeSchema,
    OrderLineItemProductVariantAttribute: OrderLineItemProductVariantAttributeSchema,
    OrderLineItemReturnInfo: OrderLineItemReturnInfoSchema,
    OrderLineItemShippingDetails: OrderLineItemShippingDetailsSchema,
    OrderLineItemShippingDetailsMethod: OrderLineItemShippingDetailsMethodSchema,
    OrderPromotion: OrderPromotionSchema,
    OrderPromotionItem: OrderPromotionItemSchema,
    OrdersAdvanceTestOrderResponse: OrdersAdvanceTestOrderResponseSchema,
    OrdersCancelTestOrderByCustomerRequest: OrdersCancelTestOrderByCustomerRequestSchema,
    OrdersCancelTestOrderByCustomerResponse: OrdersCancelTestOrderByCustomerResponseSchema,
    OrdersCreateTestOrderRequest: OrdersCreateTestOrderRequestSchema,
    OrdersCreateTestOrderResponse: OrdersCreateTestOrderResponseSchema,
    Price: PriceSchema,
    TestOrder: TestOrderSchema,
    TestOrderAddress: TestOrderAddressSchema,
    TestOrderDeliveryDetails: TestOrderDeliveryDetailsSchema,
    TestOrderLineItem: TestOrderLineItemSchema,
    TestOrderLineItemProduct: TestOrderLineItemProductSchema,
    TestOrderPickupDetails: TestOrderPickupDetailsSchema,
    TestOrderPickupDetailsPickupPerson: TestOrderPickupDetailsPickupPersonSchema,
  })
  .post('/:cssGroupId/testorders', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TestordersModel.contentOrdersCreatetestorderParams,
    query: TestordersModel.contentOrdersCreatetestorderQuery,
    body: 'OrdersCreateTestOrderRequest',
    response: { 200: 'OrdersCreateTestOrderResponse' },
    detail: {
      tags: ['orders'],
      description: 'Sandbox only. Creates a test order.',
      operationId: 'content.orders.createtestorder',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:cssGroupId/testorders/:orderId/advance', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TestordersModel.contentOrdersAdvancetestorderParams,
    query: TestordersModel.contentOrdersAdvancetestorderQuery,
    response: { 200: 'OrdersAdvanceTestOrderResponse' },
    detail: {
      tags: ['orders'],
      description:
        'Sandbox only. Moves a test order from state "`inProgress`" to state "`pendingShipment`".',
      operationId: 'content.orders.advancetestorder',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:cssGroupId/testorders/:orderId/cancelByCustomer', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TestordersModel.contentOrdersCanceltestorderbycustomerParams,
    query: TestordersModel.contentOrdersCanceltestorderbycustomerQuery,
    body: 'OrdersCancelTestOrderByCustomerRequest',
    response: { 200: 'OrdersCancelTestOrderByCustomerResponse' },
    detail: {
      tags: ['orders'],
      description: 'Sandbox only. Cancels a test order for customer-initiated cancellation.',
      operationId: 'content.orders.canceltestorderbycustomer',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })

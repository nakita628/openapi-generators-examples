import { Elysia } from 'elysia'
import {
  AddressSchema,
  BillToSchema,
  ContactSchema,
  ErrorSchema,
  ErrorFieldSchema,
  ErrorLimitSchema,
  LineItemSchema,
  LineItemPricingSchema,
  LineItemPricingTaxDetailSchema,
  LineItemSummarySchema,
  LineItemTaxCollectorSchema,
  OrderSchema,
  OrderFeeSchema,
  OrderListSchema,
  OrderPricingSchema,
  OrderSummarySchema,
  OrderSummaryPricingSchema,
  PaginationSchema,
  PaymentSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Address: AddressSchema,
    BillTo: BillToSchema,
    Contact: ContactSchema,
    Error: ErrorSchema,
    ErrorField: ErrorFieldSchema,
    ErrorLimit: ErrorLimitSchema,
    LineItem: LineItemSchema,
    LineItemPricing: LineItemPricingSchema,
    LineItemPricingTaxDetail: LineItemPricingTaxDetailSchema,
    LineItemSummary: LineItemSummarySchema,
    LineItemTaxCollector: LineItemTaxCollectorSchema,
    Order: OrderSchema,
    OrderFee: OrderFeeSchema,
    OrderList: OrderListSchema,
    OrderPricing: OrderPricingSchema,
    OrderSummary: OrderSummarySchema,
    OrderSummaryPricing: OrderSummaryPricingSchema,
    Pagination: PaginationSchema,
    Payment: PaymentSchema,
  })
  .get('/v1/orders', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.listQuery,
    headers: V1Model.listHeaders,
    response: {
      200: 'OrderList',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: 'ErrorLimit',
      500: 'Error',
      504: 'Error',
    },
    detail: {
      tags: ['v1'],
      summary:
        'Retrieve a list of orders for the authenticated shopper. Only one filter may be used at a time',
      description:
        '<strong>API Resellers</strong><ul><li>This endpoint does not support subaccounts and therefore API Resellers should not supply an X-Shopper-Id header</li></ul>',
      operationId: 'list',
    },
  })
  .get('/v1/orders/:orderId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.getParams,
    headers: V1Model.getHeaders,
    response: {
      200: 'Order',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'ErrorLimit',
      500: 'Error',
      504: 'Error',
    },
    detail: {
      tags: ['v1'],
      summary: 'Retrieve details for specified order',
      description:
        '<strong>API Resellers</strong><ul><li>This endpoint does not support subaccounts and therefore API Resellers should not supply an X-Shopper-Id header</li></ul>',
      operationId: 'get',
    },
  })

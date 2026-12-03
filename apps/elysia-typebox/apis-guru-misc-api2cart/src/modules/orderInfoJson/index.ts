import { Elysia } from 'elysia'
import {
  A2CDateTimeSchema,
  BaseCustomerSchema,
  CountrySchema,
  CurrencySchema,
  CustomerAddressSchema,
  OrderSchema,
  OrderItemSchema,
  OrderItemOptionSchema,
  OrderPaymentMethodSchema,
  OrderRefundSchema,
  OrderShippingMethodSchema,
  OrderStatusSchema,
  OrderStatusHistoryItemSchema,
  OrderStatusRefundSchema,
  OrderStatusRefundItemSchema,
  OrderTotalSchema,
  OrderTotalsSchema,
  OrderTotalsNewDiscountSchema,
  StateSchema,
} from '../../components/schemas'
import { OrderInfoJsonModel } from './model'

export const orderInfoJson = new Elysia()
  .model({
    A2CDateTime: A2CDateTimeSchema,
    BaseCustomer: BaseCustomerSchema,
    Country: CountrySchema,
    Currency: CurrencySchema,
    CustomerAddress: CustomerAddressSchema,
    Order: OrderSchema,
    OrderItem: OrderItemSchema,
    OrderItemOption: OrderItemOptionSchema,
    OrderPaymentMethod: OrderPaymentMethodSchema,
    OrderRefund: OrderRefundSchema,
    OrderShippingMethod: OrderShippingMethodSchema,
    OrderStatus: OrderStatusSchema,
    OrderStatusHistoryItem: OrderStatusHistoryItemSchema,
    OrderStatusRefund: OrderStatusRefundSchema,
    OrderStatusRefundItem: OrderStatusRefundItemSchema,
    OrderTotal: OrderTotalSchema,
    OrderTotals: OrderTotalsSchema,
    OrderTotalsNewDiscount: OrderTotalsNewDiscountSchema,
    State: StateSchema,
  })
  .get('/order.info.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrderInfoJsonModel.OrderInfoQuery,
    response: { 200: OrderInfoJsonModel.OrderInfoResponse200 },
    detail: {
      tags: ['order'],
      description: 'Info about a specific order by ID',
      operationId: 'OrderInfo',
      security: [{ api_key: [], store_key: [] }],
    },
  })

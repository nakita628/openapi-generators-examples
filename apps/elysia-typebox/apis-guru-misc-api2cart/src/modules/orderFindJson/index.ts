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
import { OrderFindJsonModel } from './model'

export const orderFindJson = new Elysia()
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
  .get('/order.find.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrderFindJsonModel.OrderFindQuery,
    response: { 200: OrderFindJsonModel.OrderFindResponse200 },
    detail: {
      tags: ['order'],
      description:
        'This method is deprecated and won\'t be supported in the future. Please use "order.list" instead.',
      operationId: 'OrderFind',
      security: [{ api_key: [], store_key: [] }],
    },
  })

import { Elysia } from 'elysia'
import {
  ListOfOrdersSchema,
  OrderSchema,
  OrderHeaderSchema,
  OrderLineItemSchema,
  PaginationLinksSchema,
} from '../../components/schemas'
import { OrdersModel } from './model'

export const orders = new Elysia()
  .model({
    ListOfOrders: ListOfOrdersSchema,
    Order: OrderSchema,
    OrderHeader: OrderHeaderSchema,
    OrderLineItem: OrderLineItemSchema,
    PaginationLinks: PaginationLinksSchema,
  })
  .get('/orders', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrdersModel.getOrdersQuery,
    response: { 200: 'ListOfOrders' },
    detail: {
      tags: [],
      summary: 'List `orders`',
      description: 'Gets a paginated list of all `orders`.',
      operationId: 'getOrders',
    },
  })
  .get('/orders/:orderId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.getOrdersByOrderIdParams,
    response: { 200: 'Order' },
    detail: {
      tags: [],
      summary: 'Get an `order`',
      description:
        'Gets the details of a specific `order`, including a paginated list of all its lines.',
      operationId: 'getOrdersByOrderId',
    },
  })

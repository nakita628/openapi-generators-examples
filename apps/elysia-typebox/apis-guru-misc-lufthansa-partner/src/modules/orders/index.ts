import { Elysia } from 'elysia'
import { OrdersModel } from './model'

export const orders = new Elysia().get(
  '/orders/orders/:orderID/:name',
  ({ params, headers }) => { throw new Error('Not implemented') },
  {
    params: OrdersModel.OrdersParams,
    headers: OrdersModel.OrdersHeaders,
    response: { 200: OrdersModel.OrdersResponse200 },
    detail: {
      tags: ['Orders'],
      summary: 'Orders',
      description:
        'Retrieve order by ID and optionally name. This service is only accessible for LH privileged partners',
      operationId: 'Orders',
      security: [{ auth: [] }],
    },
  },
)

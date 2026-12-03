import { Elysia, t } from 'elysia'
import { OrdersModel } from './model'

export const orders = new Elysia()
  .get('/orders', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrdersModel.getOrdersQuery,
    response: { 200: OrdersModel.getOrdersResponse200, 404: OrdersModel.getOrdersResponse404 },
    detail: {
      tags: ['Orders'],
      summary: 'List of Orders',
      description: 'Retrieve many orders at once',
      operationId: 'get-orders',
      security: [{ fdcAuth: ['oms'] }],
    },
  })
  .post('/orders', ({ body }) => { throw new Error('Not implemented') }, {
    body: OrdersModel.postOrdersBody,
    response: {
      201: OrdersModel.postOrdersResponse201,
      400: OrdersModel.postOrdersResponse400,
      401: t.Void(),
      403: OrdersModel.postOrdersResponse403,
      409: OrdersModel.postOrdersResponse409,
      422: OrdersModel.postOrdersResponse422,
    },
    detail: {
      tags: ['Orders'],
      summary: 'New Order',
      description:
        "Error Notes&#58;\n* When `409 Conflict` is a 'Duplicate Order' the `context` will include the FDC `id`, see samples.\n",
      operationId: 'post-orders',
      security: [{ fdcAuth: ['oms'] }],
    },
  })
  .get('/orders/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.getOrderParams,
    query: OrdersModel.getOrderQuery,
    response: { 200: OrdersModel.getOrderResponse200, 404: t.Void() },
    detail: {
      tags: ['Orders'],
      summary: 'Order Details',
      description:
        'For the fastest results use the FDC provided `id` however you can use your `merchantOrderId` as the `id`.',
      operationId: 'getOrder',
      security: [{ fdcAuth: ['oms'] }],
    },
  })
  .delete('/orders/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.deleteOrdersIdParams,
    response: {
      200: OrdersModel.deleteOrdersIdResponse200,
      404: t.Void(),
      405: OrdersModel.deleteOrdersIdResponse405,
    },
    detail: {
      tags: ['Orders'],
      summary: 'Cancel an Order',
      description: 'Request an order is canceled to prevent shipment.',
      operationId: 'delete-orders-id',
      security: [{ fdcAuth: ['oms'] }],
    },
  })
  .put('/orders/:id/ship', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.putOrdersIdShipParams,
    body: OrdersModel.putOrdersIdShipBody,
    response: { 200: OrdersModel.putOrdersIdShipResponse200, 404: t.Void() },
    detail: {
      tags: ['Partners'],
      summary: 'Ship an Order',
      description:
        'Note, this API is used to update orders and is reserved for our shipping partners.',
      operationId: 'put-orders-id-ship',
      security: [{ fdcAuth: ['oms'] }],
    },
  })
  .put('/orders/:id/status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.putOrdersIdStatusParams,
    body: OrdersModel.putOrdersIdStatusBody,
    response: { 200: OrdersModel.putOrdersIdStatusResponse200, 404: t.Void() },
    detail: {
      tags: ['Partners'],
      summary: 'Update Order Status',
      description:
        'Note, this API is used to update orders and is reserved for our shipping partners.',
      operationId: 'put-orders-id-status',
      security: [{ fdcAuth: ['oms'] }],
    },
  })

import { Elysia, t } from 'elysia'
import { OrderSchema } from '../../components/schemas'
import { StoreModel } from './model'

export const store = new Elysia()
  .model({ Order: OrderSchema })
  .get('/store/inventory', () => { throw new Error('Not implemented') }, {
    response: { 200: StoreModel.getInventoryResponse200 },
    detail: {
      tags: ['store'],
      summary: 'Returns pet inventories by status',
      description: 'Returns a map of status codes to quantities',
      operationId: 'getInventory',
      security: [{ api_key: [] }],
    },
  })
  .post('/store/order', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Order',
    response: { 200: 'Order', 400: t.Void() },
    detail: { tags: ['store'], summary: 'Place an order for a pet', operationId: 'placeOrder' },
  })
  .get('/store/order/:orderId', ({ params }) => { throw new Error('Not implemented') }, {
    params: StoreModel.getOrderByIdParams,
    response: { 200: 'Order', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['store'],
      summary: 'Find purchase order by ID',
      description:
        'For valid response try integer IDs with value >= 1 and <= 10. Other values will generated exceptions',
      operationId: 'getOrderById',
    },
  })
  .delete('/store/order/:orderId', ({ params }) => { throw new Error('Not implemented') }, {
    params: StoreModel.deleteOrderParams,
    response: { 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['store'],
      summary: 'Delete purchase order by ID',
      description:
        'For valid response try integer IDs with positive integer value. Negative or non-integer values will generate API errors',
      operationId: 'deleteOrder',
    },
  })

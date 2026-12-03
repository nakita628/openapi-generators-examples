import { Elysia } from 'elysia'
import { OrderRefundAddSchema } from '../../components/schemas'
import { OrderRefundAddJsonModel } from './model'

export const orderRefundAddJson = new Elysia()
  .model({ OrderRefundAdd: OrderRefundAddSchema })
  .post('/order.refund.add.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrderRefundAdd',
    response: { 200: OrderRefundAddJsonModel.OrderRefundAddResponse200 },
    detail: {
      tags: ['order'],
      description: 'Add a refund to the order.',
      operationId: 'OrderRefundAdd',
      security: [{ api_key: [], store_key: [] }],
    },
  })

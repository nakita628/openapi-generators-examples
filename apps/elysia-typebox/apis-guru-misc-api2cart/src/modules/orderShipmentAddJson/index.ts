import { Elysia } from 'elysia'
import { OrderShipmentAddSchema } from '../../components/schemas'
import { OrderShipmentAddJsonModel } from './model'

export const orderShipmentAddJson = new Elysia()
  .model({ OrderShipmentAdd: OrderShipmentAddSchema })
  .post('/order.shipment.add.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrderShipmentAdd',
    response: { 200: OrderShipmentAddJsonModel.OrderShipmentAddResponse200 },
    detail: {
      tags: ['order'],
      description: 'Add a shipment to the order.',
      operationId: 'OrderShipmentAdd',
      security: [{ api_key: [], store_key: [] }],
    },
  })

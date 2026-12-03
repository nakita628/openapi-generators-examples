import { Elysia } from 'elysia'
import { OrderShipmentUpdateSchema } from '../../components/schemas'
import { OrderShipmentUpdateJsonModel } from './model'

export const orderShipmentUpdateJson = new Elysia()
  .model({ OrderShipmentUpdate: OrderShipmentUpdateSchema })
  .put('/order.shipment.update.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrderShipmentUpdate',
    response: { 200: OrderShipmentUpdateJsonModel.OrderShipmentUpdateResponse200 },
    detail: {
      tags: ['order'],
      description: "Update order's shipment information.",
      operationId: 'OrderShipmentUpdate',
      security: [{ api_key: [], store_key: [] }],
    },
  })

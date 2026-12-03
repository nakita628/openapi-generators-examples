import { Elysia } from 'elysia'
import { OrderShipmentTrackingAddSchema } from '../../components/schemas'
import { OrderShipmentTrackingAddJsonModel } from './model'

export const orderShipmentTrackingAddJson = new Elysia()
  .model({ OrderShipmentTrackingAdd: OrderShipmentTrackingAddSchema })
  .post('/order.shipment.tracking.add.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrderShipmentTrackingAdd',
    response: { 200: OrderShipmentTrackingAddJsonModel.OrderShipmentTrackingAddResponse200 },
    detail: {
      tags: ['order'],
      description: "Add order shipment's tracking info.",
      operationId: 'OrderShipmentTrackingAdd',
      security: [{ api_key: [], store_key: [] }],
    },
  })

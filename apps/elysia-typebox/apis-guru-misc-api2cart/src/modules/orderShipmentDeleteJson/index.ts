import { Elysia } from 'elysia'
import { OrderShipmentDeleteJsonModel } from './model'

export const orderShipmentDeleteJson = new Elysia().delete(
  '/order.shipment.delete.json',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: OrderShipmentDeleteJsonModel.OrderShipmentDeleteQuery,
    response: { 200: OrderShipmentDeleteJsonModel.OrderShipmentDeleteResponse200 },
    detail: {
      tags: ['order'],
      description: "Delete order's shipment.",
      operationId: 'OrderShipmentDelete',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)

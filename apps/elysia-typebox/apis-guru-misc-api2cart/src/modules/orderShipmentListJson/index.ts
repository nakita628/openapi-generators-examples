import { Elysia } from 'elysia'
import {
  A2CDateTimeSchema,
  ModelResponseOrderShipmentListSchema,
  PaginationSchema,
  ResponseOrderShipmentListResultSchema,
  ShipmentSchema,
  ShipmentItemSchema,
  ShipmentTrackingNumberSchema,
} from '../../components/schemas'
import { OrderShipmentListJsonModel } from './model'

export const orderShipmentListJson = new Elysia()
  .model({
    A2CDateTime: A2CDateTimeSchema,
    ModelResponseOrderShipmentList: ModelResponseOrderShipmentListSchema,
    Pagination: PaginationSchema,
    ResponseOrderShipmentListResult: ResponseOrderShipmentListResultSchema,
    Shipment: ShipmentSchema,
    ShipmentItem: ShipmentItemSchema,
    ShipmentTrackingNumber: ShipmentTrackingNumberSchema,
  })
  .get('/order.shipment.list.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrderShipmentListJsonModel.OrderShipmentListQuery,
    response: { 200: 'ModelResponseOrderShipmentList' },
    detail: {
      tags: ['order'],
      description: 'Get list of shipments by orders.',
      operationId: 'OrderShipmentList',
      security: [{ api_key: [], store_key: [] }],
    },
  })

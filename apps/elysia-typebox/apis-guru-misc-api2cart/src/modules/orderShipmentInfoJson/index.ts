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
import { OrderShipmentInfoJsonModel } from './model'

export const orderShipmentInfoJson = new Elysia()
  .model({
    A2CDateTime: A2CDateTimeSchema,
    ModelResponseOrderShipmentList: ModelResponseOrderShipmentListSchema,
    Pagination: PaginationSchema,
    ResponseOrderShipmentListResult: ResponseOrderShipmentListResultSchema,
    Shipment: ShipmentSchema,
    ShipmentItem: ShipmentItemSchema,
    ShipmentTrackingNumber: ShipmentTrackingNumberSchema,
  })
  .get('/order.shipment.info.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrderShipmentInfoJsonModel.OrderShipmentInfoQuery,
    response: { 200: 'ModelResponseOrderShipmentList' },
    detail: {
      tags: ['order'],
      description: 'Get information of shipment.',
      operationId: 'OrderShipmentInfo',
      security: [{ api_key: [], store_key: [] }],
    },
  })

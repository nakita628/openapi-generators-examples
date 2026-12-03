import { Elysia, t } from 'elysia'
import { DriverStatusSchema } from '../../components/schemas'
import { DriverOnTheirWayToDeliveryAddressModel } from './model'

export const driverOnTheirWayToDeliveryAddress = new Elysia()
  .model({ DriverStatus: DriverStatusSchema })
  .put('/driver-on-their-way-to-delivery-address', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DriverStatus',
    response: { 200: t.Void() },
    detail: {
      tags: ['Order Delivery Webhooks', 'publicly-accessible'],
      summary: 'Driver on their way to delivery address',
      description: 'Driver on their way to delivery address',
      operationId: 'putDriverOnTheirWayToDeliveryAddress',
    },
  })

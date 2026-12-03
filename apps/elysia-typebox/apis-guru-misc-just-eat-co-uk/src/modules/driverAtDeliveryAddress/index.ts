import { Elysia, t } from 'elysia'
import { DriverStatusSchema } from '../../components/schemas'
import { DriverAtDeliveryAddressModel } from './model'

export const driverAtDeliveryAddress = new Elysia()
  .model({ DriverStatus: DriverStatusSchema })
  .put('/driver-at-delivery-address', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DriverStatus',
    response: { 200: t.Void() },
    detail: {
      tags: ['Order Delivery Webhooks', 'publicly-accessible'],
      summary: 'Driver at delivery address',
      description: 'Driver at delivery address',
      operationId: 'putDriverAtDeliveryAddress',
    },
  })

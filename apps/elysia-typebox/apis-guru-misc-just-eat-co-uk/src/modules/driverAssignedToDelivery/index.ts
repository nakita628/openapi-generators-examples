import { Elysia, t } from 'elysia'
import { DriverStatusSchema } from '../../components/schemas'
import { DriverAssignedToDeliveryModel } from './model'

export const driverAssignedToDelivery = new Elysia()
  .model({ DriverStatus: DriverStatusSchema })
  .put('/driver-assigned-to-delivery', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DriverStatus',
    response: { 200: t.Void() },
    detail: {
      tags: ['Order Delivery Webhooks', 'publicly-accessible'],
      summary: 'Driver Assigned to Delivery',
      description: 'Driver Assigned to Delivery',
      operationId: 'putDriverAssignedToDelivery',
    },
  })

import { Elysia, t } from 'elysia'
import { DriverStatusSchema } from '../../components/schemas'
import { DriverHasDeliveredOrderModel } from './model'

export const driverHasDeliveredOrder = new Elysia()
  .model({ DriverStatus: DriverStatusSchema })
  .put('/driver-has-delivered-order', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DriverStatus',
    response: { 200: t.Void() },
    detail: {
      tags: ['Order Delivery Webhooks', 'publicly-accessible'],
      summary: 'Driver has delivered order',
      description: 'Driver has delivered order',
      operationId: 'putDriverHasDeliveredOrder',
    },
  })

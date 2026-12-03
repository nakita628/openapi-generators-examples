import { Elysia, t } from 'elysia'
import { DriverLocationSchema, LocationV2Schema } from '../../components/schemas'
import { DriverLocationModel } from './model'

export const driverLocation = new Elysia()
  .model({ DriverLocation: DriverLocationSchema, LocationV2: LocationV2Schema })
  .put('/driver-location', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DriverLocation',
    response: { 200: t.Void() },
    detail: {
      tags: ['Order Delivery Webhooks', 'publicly-accessible'],
      summary: 'Driver Location',
      description: 'Driver Location',
      operationId: 'putDriverLocation',
    },
  })

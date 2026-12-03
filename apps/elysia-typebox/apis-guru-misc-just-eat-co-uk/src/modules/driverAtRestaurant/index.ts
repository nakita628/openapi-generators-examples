import { Elysia, t } from 'elysia'
import { DriverStatusSchema } from '../../components/schemas'
import { DriverAtRestaurantModel } from './model'

export const driverAtRestaurant = new Elysia()
  .model({ DriverStatus: DriverStatusSchema })
  .put('/driver-at-restaurant', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DriverStatus',
    response: { 200: t.Void() },
    detail: {
      tags: ['Order Delivery Webhooks', 'publicly-accessible'],
      summary: 'Driver at restaurant',
      description: 'Driver at restaurant',
      operationId: 'putDriverAtRestaurant',
    },
  })

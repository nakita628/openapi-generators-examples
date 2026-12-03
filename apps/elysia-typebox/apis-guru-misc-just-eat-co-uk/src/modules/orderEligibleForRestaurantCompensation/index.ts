import { Elysia, t } from 'elysia'
import { OrderEligibleForRestaurantCompensationSchema } from '../../components/schemas'
import { OrderEligibleForRestaurantCompensationModel } from './model'

export const orderEligibleForRestaurantCompensation = new Elysia()
  .model({ OrderEligibleForRestaurantCompensation: OrderEligibleForRestaurantCompensationSchema })
  .post('/order-eligible-for-restaurant-compensation', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrderEligibleForRestaurantCompensation',
    response: { 200: t.Void() },
    detail: {
      tags: ['RestaurantQueries Webhooks', 'publicly-accessible'],
      summary: 'Order Eligible For Restaurant Compensation',
      description:
        'This webhook will be invoked for every cancelled order and it will inform if the order is eligible for compensation.\n',
      operationId: 'postOrderEligibleForRestaurantCompensation',
    },
  })

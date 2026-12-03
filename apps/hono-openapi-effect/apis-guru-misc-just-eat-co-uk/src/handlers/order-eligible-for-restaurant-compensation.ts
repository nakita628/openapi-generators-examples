import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { OrderEligibleForRestaurantCompensationSchema } from '../components'

export const orderEligibleForRestaurantCompensationHandler = new Hono().post(
  '/order-eligible-for-restaurant-compensation',
  describeRoute({
    description:
      'This webhook will be invoked for every cancelled order and it will inform if the order is eligible for compensation.\n',
    responses: {
      '200': {
        description:
          'Respond with a 200 status code to indicate that you have received the notification.',
      },
    },
    summary: 'Order Eligible For Restaurant Compensation',
    tags: ['RestaurantQueries Webhooks', 'publicly-accessible'],
  }),
  validator('json', Schema.toStandardSchemaV1(OrderEligibleForRestaurantCompensationSchema)),
  (c) => { throw new Error('Not implemented') },
)

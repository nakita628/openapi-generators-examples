import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { OrderEligibleForRestaurantCompensationSchema } from '../components'

export const orderEligibleForRestaurantCompensationHandler = new Hono().post(
  '/order-eligible-for-restaurant-compensation',
  sValidator('json', OrderEligibleForRestaurantCompensationSchema),
  (c) => { throw new Error('Not implemented') },
)

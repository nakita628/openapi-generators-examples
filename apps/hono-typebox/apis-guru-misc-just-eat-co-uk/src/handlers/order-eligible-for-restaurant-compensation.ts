import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { OrderEligibleForRestaurantCompensationSchema } from '../components'

export const orderEligibleForRestaurantCompensationHandler = new Hono().post(
  '/order-eligible-for-restaurant-compensation',
  tbValidator('json', OrderEligibleForRestaurantCompensationSchema),
  (c) => { throw new Error('Not implemented') },
)

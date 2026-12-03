import { Hono } from 'hono'
import { postOrderEligibleForRestaurantCompensationHandler } from '../routes'

export const orderEligibleForRestaurantCompensationHandler = new Hono().post(
  '/order-eligible-for-restaurant-compensation',
  postOrderEligibleForRestaurantCompensationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

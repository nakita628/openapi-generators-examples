import { Hono } from 'hono'
import { putDriverAtRestaurantHandler } from '../routes'

export const driverAtRestaurantHandler = new Hono().put(
  '/driver-at-restaurant',
  putDriverAtRestaurantHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { putRestaurantOnlineStatusHandler } from '../routes'

export const restaurantOnlineStatusHandler = new Hono().put(
  '/restaurant-online-status',
  putRestaurantOnlineStatusHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

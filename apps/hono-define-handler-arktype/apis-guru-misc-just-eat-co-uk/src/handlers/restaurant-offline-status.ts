import { Hono } from 'hono'
import { putRestaurantOfflineStatusHandler } from '../routes'

export const restaurantOfflineStatusHandler = new Hono().put(
  '/restaurant-offline-status',
  putRestaurantOfflineStatusHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

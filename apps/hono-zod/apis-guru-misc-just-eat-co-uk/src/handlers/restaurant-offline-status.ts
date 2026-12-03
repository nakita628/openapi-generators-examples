import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { RestaurantOfflineStatusSchema } from '../components'

export const restaurantOfflineStatusHandler = new Hono().put(
  '/restaurant-offline-status',
  sValidator('json', RestaurantOfflineStatusSchema),
  (c) => { throw new Error('Not implemented') },
)

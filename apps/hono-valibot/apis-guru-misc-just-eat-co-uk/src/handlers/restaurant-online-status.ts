import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { RestaurantOfflineStatusSchema } from '../components'

export const restaurantOnlineStatusHandler = new Hono().put(
  '/restaurant-online-status',
  sValidator('json', RestaurantOfflineStatusSchema),
  (c) => { throw new Error('Not implemented') },
)

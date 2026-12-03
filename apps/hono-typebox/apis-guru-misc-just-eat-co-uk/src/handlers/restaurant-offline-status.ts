import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { RestaurantOfflineStatusSchema } from '../components'

export const restaurantOfflineStatusHandler = new Hono().put(
  '/restaurant-offline-status',
  tbValidator('json', RestaurantOfflineStatusSchema),
  (c) => { throw new Error('Not implemented') },
)

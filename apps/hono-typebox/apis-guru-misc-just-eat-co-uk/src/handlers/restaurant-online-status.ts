import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { RestaurantOfflineStatusSchema } from '../components'

export const restaurantOnlineStatusHandler = new Hono().put(
  '/restaurant-online-status',
  tbValidator('json', RestaurantOfflineStatusSchema),
  (c) => { throw new Error('Not implemented') },
)

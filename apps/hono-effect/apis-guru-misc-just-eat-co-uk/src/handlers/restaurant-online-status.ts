import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { RestaurantOfflineStatusSchema } from '../components'

export const restaurantOnlineStatusHandler = new Hono().put(
  '/restaurant-online-status',
  sValidator('json', Schema.toStandardSchemaV1(RestaurantOfflineStatusSchema)),
  (c) => { throw new Error('Not implemented') },
)

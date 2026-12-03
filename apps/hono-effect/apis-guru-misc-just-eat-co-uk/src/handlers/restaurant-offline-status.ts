import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { RestaurantOfflineStatusSchema } from '../components'

export const restaurantOfflineStatusHandler = new Hono().put(
  '/restaurant-offline-status',
  sValidator('json', Schema.toStandardSchemaV1(RestaurantOfflineStatusSchema)),
  (c) => { throw new Error('Not implemented') },
)

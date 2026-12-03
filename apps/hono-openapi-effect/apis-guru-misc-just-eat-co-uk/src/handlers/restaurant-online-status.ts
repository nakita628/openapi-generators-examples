import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { RestaurantOfflineStatusSchema } from '../components'

export const restaurantOnlineStatusHandler = new Hono().put(
  '/restaurant-online-status',
  describeRoute({
    description:
      'Callback to notify that a restaurant is now able to come back online as there are no longer any active offline Restaurant Events',
    responses: { '200': { description: 'OK' } },
    summary: 'Restaurant Online Status',
    tags: ['Restaurant Events Webhooks', 'publicly-accessible'],
  }),
  validator('json', Schema.toStandardSchemaV1(RestaurantOfflineStatusSchema)),
  (c) => { throw new Error('Not implemented') },
)

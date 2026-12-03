import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { RestaurantOfflineStatusSchema } from '../components'

export const restaurantOfflineStatusHandler = new Hono().put(
  '/restaurant-offline-status',
  describeRoute({
    description:
      "Callback to notify that a restaurant has been taken offline through an active Restaurant Event or there's been a change in whether the restaurant can override a previous offline status.",
    responses: { '200': { description: 'OK' } },
    summary: 'Restaurant Offline Status',
    tags: ['Restaurant Events Webhooks', 'publicly-accessible'],
  }),
  validator('json', Schema.toStandardSchemaV1(RestaurantOfflineStatusSchema)),
  (c) => { throw new Error('Not implemented') },
)

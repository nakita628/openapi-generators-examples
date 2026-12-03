import { Elysia, t } from 'elysia'
import { RestaurantOfflineStatusSchema } from '../../components/schemas'
import { RestaurantOfflineStatusModel } from './model'

export const restaurantOfflineStatus = new Elysia()
  .model({ RestaurantOfflineStatus: RestaurantOfflineStatusSchema })
  .put('/restaurant-offline-status', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RestaurantOfflineStatus',
    response: { 200: t.Void() },
    detail: {
      tags: ['Restaurant Events Webhooks', 'publicly-accessible'],
      summary: 'Restaurant Offline Status',
      description:
        "Callback to notify that a restaurant has been taken offline through an active Restaurant Event or there's been a change in whether the restaurant can override a previous offline status.",
      operationId: 'putRestaurantOfflineStatus',
    },
  })

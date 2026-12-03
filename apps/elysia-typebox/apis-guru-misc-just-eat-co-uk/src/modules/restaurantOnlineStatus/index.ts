import { Elysia, t } from 'elysia'
import { RestaurantOfflineStatusSchema } from '../../components/schemas'
import { RestaurantOnlineStatusModel } from './model'

export const restaurantOnlineStatus = new Elysia()
  .model({ RestaurantOfflineStatus: RestaurantOfflineStatusSchema })
  .put('/restaurant-online-status', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RestaurantOfflineStatus',
    response: { 200: t.Void() },
    detail: {
      tags: ['Restaurant Events Webhooks', 'publicly-accessible'],
      summary: 'Restaurant Online Status',
      description:
        'Callback to notify that a restaurant is now able to come back online as there are no longer any active offline Restaurant Events',
      operationId: 'putRestaurantOnlineStatus',
    },
  })

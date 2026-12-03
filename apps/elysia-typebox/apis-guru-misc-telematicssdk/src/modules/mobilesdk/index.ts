import { Elysia } from 'elysia'
import { MobilesdkModel } from './model'

export const mobilesdk = new Elysia().get(
  '/mobilesdk/stage/track/get_track/v1',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: MobilesdkModel.tripsTripDetailsQuery,
    response: { 200: MobilesdkModel.tripsTripDetailsResponse200 },
    detail: {
      tags: ['2. For mobile app (Optional)', '2.2. User trips (Optional)'],
      summary: 'Trips - trip details',
      description: 'Trips - trip details',
      operationId: 'tripsTripDetails',
    },
  },
)

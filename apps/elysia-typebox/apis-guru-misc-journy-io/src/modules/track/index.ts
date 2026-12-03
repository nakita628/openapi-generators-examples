import { Elysia } from 'elysia'
import { TrackModel } from './model'

export const track = new Elysia().post('/track', ({ body }) => { throw new Error('Not implemented') }, {
  body: TrackModel.trackEventBody,
  response: {
    201: TrackModel.trackEventResponse201,
    400: TrackModel.trackEventResponse400,
    401: TrackModel.trackEventResponse401,
    403: TrackModel.trackEventResponse403,
    429: TrackModel.trackEventResponse429,
    500: TrackModel.trackEventResponse500,
  },
  detail: {
    tags: ['Track'],
    summary: 'Track event',
    description: 'Endpoint used to track an event for a user or an account.',
    operationId: 'trackEvent',
  },
})

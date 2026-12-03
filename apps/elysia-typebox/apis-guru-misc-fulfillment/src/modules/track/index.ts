import { Elysia, t } from 'elysia'
import { TrackModel } from './model'

export const track = new Elysia().get('/track', ({ query }) => { throw new Error('Not implemented') }, {
  query: TrackModel.getTrackQuery,
  response: { 200: TrackModel.getTrackResponse200, 404: t.Void(), 429: t.Void() },
  detail: {
    tags: ['Tracking'],
    summary: 'Tracking',
    description:
      'Get uniformed tracking events for any package, this response is carrier independent. Please note, an API Key is required for throttling purposes, please contact your success manager for details.',
    operationId: 'get-track',
  },
})

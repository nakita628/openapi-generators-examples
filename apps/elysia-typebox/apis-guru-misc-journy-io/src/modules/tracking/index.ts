import { Elysia } from 'elysia'
import { TrackingModel } from './model'

export const tracking = new Elysia().get('/tracking/snippet', ({ query }) => { throw new Error('Not implemented') }, {
  query: TrackingModel.getTrackingSnippetQuery,
  response: {
    200: TrackingModel.getTrackingSnippetResponse200,
    400: TrackingModel.getTrackingSnippetResponse400,
    401: TrackingModel.getTrackingSnippetResponse401,
    403: TrackingModel.getTrackingSnippetResponse403,
    404: TrackingModel.getTrackingSnippetResponse404,
    429: TrackingModel.getTrackingSnippetResponse429,
    500: TrackingModel.getTrackingSnippetResponse500,
  },
  detail: {
    tags: ['Websites'],
    summary: 'Get snippet for a website',
    description: 'Endpoint used to get a snippet for a website.',
    operationId: 'getTrackingSnippet',
  },
})

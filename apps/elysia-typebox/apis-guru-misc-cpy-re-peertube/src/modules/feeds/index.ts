import { Elysia, t } from 'elysia'
import { FeedsModel } from './model'

export const feeds = new Elysia()
  .get('/feeds/subscriptions.:format', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FeedsModel.getSyndicatedSubscriptionVideosParams,
    query: FeedsModel.getSyndicatedSubscriptionVideosQuery,
    response: { 204: FeedsModel.getSyndicatedSubscriptionVideosResponse204, 406: t.Void() },
    detail: {
      tags: ['Video Feeds'],
      summary: 'List videos of subscriptions tied to a token',
      operationId: 'getSyndicatedSubscriptionVideos',
    },
  })
  .get('/feeds/video-comments.:format', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FeedsModel.getSyndicatedCommentsParams,
    query: FeedsModel.getSyndicatedCommentsQuery,
    response: {
      204: FeedsModel.getSyndicatedCommentsResponse204,
      400: t.Void(),
      404: t.Void(),
      406: t.Void(),
    },
    detail: {
      tags: ['Video Feeds'],
      summary: 'List comments on videos',
      operationId: 'getSyndicatedComments',
    },
  })
  .get('/feeds/videos.:format', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FeedsModel.getSyndicatedVideosParams,
    query: FeedsModel.getSyndicatedVideosQuery,
    response: { 204: FeedsModel.getSyndicatedVideosResponse204, 404: t.Void(), 406: t.Void() },
    detail: { tags: ['Video Feeds'], summary: 'List videos', operationId: 'getSyndicatedVideos' },
  })

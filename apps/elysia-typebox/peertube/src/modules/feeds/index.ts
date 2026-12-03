import { Elysia, t } from 'elysia'
import { PodcastChaptersSchema } from '../../components/schemas'
import { FeedsModel } from './model'

export const feeds = new Elysia()
  .model({ PodcastChapters: PodcastChaptersSchema })
  .get('/feeds/video-comments.:format', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FeedsModel.getSyndicatedCommentsParams,
    query: FeedsModel.getSyndicatedCommentsQuery,
    response: {
      200: FeedsModel.getSyndicatedCommentsResponse200,
      400: t.Void(),
      404: t.Void(),
      406: t.Void(),
    },
    detail: {
      tags: ['Video Feeds'],
      summary: 'Comments on videos feeds',
      operationId: 'getSyndicatedComments',
    },
  })
  .get('/feeds/videos.:format', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FeedsModel.getSyndicatedVideosParams,
    query: FeedsModel.getSyndicatedVideosQuery,
    response: { 200: FeedsModel.getSyndicatedVideosResponse200, 404: t.Void(), 406: t.Void() },
    detail: {
      tags: ['Video Feeds'],
      summary: 'Common videos feeds',
      operationId: 'getSyndicatedVideos',
    },
  })
  .get('/feeds/subscriptions.:format', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FeedsModel.getSyndicatedSubscriptionVideosParams,
    query: FeedsModel.getSyndicatedSubscriptionVideosQuery,
    response: { 200: FeedsModel.getSyndicatedSubscriptionVideosResponse200, 406: t.Void() },
    detail: {
      tags: ['Video Feeds'],
      summary: 'Videos of subscriptions feeds',
      operationId: 'getSyndicatedSubscriptionVideos',
    },
  })
  .get('/feeds/podcast/videos.xml', ({ query }) => { throw new Error('Not implemented') }, {
    query: FeedsModel.getVideosPodcastFeedQuery,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Video Feeds'],
      summary: 'Videos podcast feed',
      operationId: 'getVideosPodcastFeed',
    },
  })
  .get('/feeds/podcast/video-chapters.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: FeedsModel.getVideoPodcastChaptersQuery,
    response: { 200: 'PodcastChapters', 404: t.Void(), 406: t.Void() },
    detail: {
      tags: ['Video Feeds'],
      summary: 'Video chapters of podcast feeds',
      description:
        '**PeerTube >= 9.0** Chapters of a video in the Podcasting 2.0 JSON format, referenced by the `podcast:chapters` tag of podcast feed items.\nSee https://podcasting2.org/docs/podcast-namespace/tags/chapters\n',
      operationId: 'getVideoPodcastChapters',
    },
  })

import { Elysia, t } from 'elysia'
import { ErrorSchema, FeedSchema } from '../../components/schemas'
import { FeedsModel } from './model'

export const feeds = new Elysia()
  .model({ Error: ErrorSchema, Feed: FeedSchema })
  .get('/feeds', () => { throw new Error('Not implemented') }, {
    response: { 200: FeedsModel.listFeedsResponse200, 401: t.Void() },
    detail: {
      tags: ['Feeds'],
      summary: 'Get all feeds',
      description: 'Retrieve all RSS feed subscriptions for the authenticated user.',
      operationId: 'listFeeds',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/feeds', ({ body }) => { throw new Error('Not implemented') }, {
    body: FeedsModel.createFeedBody,
    response: { 201: 'Feed', 400: 'Error', 401: t.Void() },
    detail: {
      tags: ['Feeds'],
      summary: 'Create a new feed',
      description:
        'Create a new RSS feed subscription. The feed will be periodically fetched and matching items will be imported as bookmarks.',
      operationId: 'createFeed',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/feeds/:feedId', ({ params }) => { throw new Error('Not implemented') }, {
    params: FeedsModel.getFeedParams,
    response: { 200: 'Feed', 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Feeds'],
      summary: 'Get a single feed',
      description: 'Retrieve a single RSS feed subscription by its ID.',
      operationId: 'getFeed',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/feeds/:feedId', ({ params }) => { throw new Error('Not implemented') }, {
    params: FeedsModel.deleteFeedParams,
    response: { 204: t.Void(), 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Feeds'],
      summary: 'Delete a feed',
      description:
        'Delete an RSS feed subscription. Previously imported bookmarks are not affected.',
      operationId: 'deleteFeed',
      security: [{ bearerAuth: [] }],
    },
  })
  .patch('/feeds/:feedId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FeedsModel.updateFeedParams,
    body: FeedsModel.updateFeedBody,
    response: { 200: 'Feed', 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Feeds'],
      summary: 'Update a feed',
      description: 'Update an RSS feed subscription. Only provided fields will be changed.',
      operationId: 'updateFeed',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/feeds/:feedId/fetch', ({ params }) => { throw new Error('Not implemented') }, {
    params: FeedsModel.fetchFeedNowParams,
    response: { 204: t.Void(), 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Feeds'],
      summary: 'Trigger a feed fetch',
      description:
        'Trigger an immediate fetch of the RSS feed. The fetch is enqueued and processed asynchronously.',
      operationId: 'fetchFeedNow',
      security: [{ bearerAuth: [] }],
    },
  })

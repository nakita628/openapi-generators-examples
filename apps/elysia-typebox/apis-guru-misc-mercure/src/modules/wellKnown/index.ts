import { Elysia, t } from 'elysia'
import { WellKnownModel } from './model'

export const wellKnown = new Elysia()
  .get('/.well-known/mercure', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: WellKnownModel.getWellKnownMercureQuery,
    headers: WellKnownModel.getWellKnownMercureHeaders,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: { tags: [], summary: 'Subscribe to updates', operationId: 'get.wellKnownMercure' },
  })
  .post('/.well-known/mercure', ({ body }) => { throw new Error('Not implemented') }, {
    body: WellKnownModel.postWellKnownMercureBody,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: { tags: [], summary: 'Publish an update', operationId: 'post.wellKnownMercure' },
  })
  .get('/.well-known/mercure/subscriptions', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: [],
      summary: 'Active subscriptions',
      operationId: 'get.wellKnownMercureSubscriptions',
    },
  })
  .get('/.well-known/mercure/subscriptions/:topic', ({ params }) => { throw new Error('Not implemented') }, {
    params: WellKnownModel.getWellKnownMercureSubscriptionsByTopicParams,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: [],
      summary: 'Active subscriptions for the given topic',
      operationId: 'get.wellKnownMercureSubscriptionsByTopic',
    },
  })
  .get('/.well-known/mercure/subscriptions/:topic/:subscriber', ({ params }) => { throw new Error('Not implemented') }, {
    params: WellKnownModel.getWellKnownMercureSubscriptionsByTopicBySubscriberParams,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: [],
      summary: 'Active subscription for the given topic and subscriber',
      operationId: 'get.wellKnownMercureSubscriptionsByTopicBySubscriber',
    },
  })

import { Elysia, t } from 'elysia'
import {
  ProtectedResourceMetadataSchema,
  SubscriptionSchema,
  SubscriptionsSchema,
} from '../../components/schemas'
import { WellKnownModel } from './model'

export const wellKnown = new Elysia()
  .model({
    ProtectedResourceMetadata: ProtectedResourceMetadataSchema,
    Subscription: SubscriptionSchema,
    Subscriptions: SubscriptionsSchema,
  })
  .get('/.well-known/mercure', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: WellKnownModel.getWellKnownMercureQuery,
    headers: WellKnownModel.getWellKnownMercureHeaders,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: { tags: [], summary: 'Subscribe to updates', operationId: 'get.wellKnownMercure' },
  })
  .post('/.well-known/mercure', ({ body }) => { throw new Error('Not implemented') }, {
    body: WellKnownModel.postWellKnownMercureBody,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: { tags: [], summary: 'Publish an update', operationId: 'post.wellKnownMercure' },
  })
  .get('/.well-known/oauth-protected-resource/.well-known/mercure', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ProtectedResourceMetadata' },
    detail: {
      tags: [],
      summary: 'OAuth 2.0 protected resource metadata',
      description:
        'RFC 9728 protected resource metadata for the hub, advertising its resource identifier, accepted bearer methods, and (when configured) authorization servers.',
      operationId: 'get.wellKnownOauthProtectedResource.wellKnownMercure',
    },
  })
  .get('/.well-known/mercure/subscriptions', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Subscriptions', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: [],
      summary: 'Active subscriptions',
      operationId: 'get.wellKnownMercureSubscriptions',
    },
  })
  .get('/.well-known/mercure/subscriptions/:match_type/:match', ({ params }) => { throw new Error('Not implemented') }, {
    params: WellKnownModel.getWellKnownMercureSubscriptionsByMatchTypeByMatchParams,
    response: { 200: 'Subscriptions', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: [],
      summary: 'Active subscriptions for the given topic matcher',
      operationId: 'get.wellKnownMercureSubscriptionsByMatch_typeByMatch',
    },
  })
  .get('/.well-known/mercure/subscriptions/:match_type/:match/:subscriber', ({ params }) => { throw new Error('Not implemented') }, {
    params: WellKnownModel.getWellKnownMercureSubscriptionsByMatchTypeByMatchBySubscriberParams,
    response: { 200: 'Subscriptions', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: [],
      summary: 'Active subscription for the given matcher and subscriber',
      operationId: 'get.wellKnownMercureSubscriptionsByMatch_typeByMatchBySubscriber',
    },
  })

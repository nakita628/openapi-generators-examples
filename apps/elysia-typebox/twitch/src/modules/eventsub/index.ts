import { Elysia, t } from 'elysia'
import {
  CreateConduitsBodySchema,
  CreateConduitsResponseSchema,
  CreateEventSubSubscriptionBodySchema,
  CreateEventSubSubscriptionResponseSchema,
  EventSubSubscriptionSchema,
  GetConduitShardsResponseSchema,
  GetConduitsResponseSchema,
  GetEventSubSubscriptionsResponseSchema,
  UpdateConduitShardsBodySchema,
  UpdateConduitShardsResponseSchema,
  UpdateConduitsBodySchema,
  UpdateConduitsResponseSchema,
} from '../../components/schemas'
import { EventsubModel } from './model'

export const eventsub = new Elysia()
  .model({
    CreateConduitsBody: CreateConduitsBodySchema,
    CreateConduitsResponse: CreateConduitsResponseSchema,
    CreateEventSubSubscriptionBody: CreateEventSubSubscriptionBodySchema,
    CreateEventSubSubscriptionResponse: CreateEventSubSubscriptionResponseSchema,
    EventSubSubscription: EventSubSubscriptionSchema,
    GetConduitShardsResponse: GetConduitShardsResponseSchema,
    GetConduitsResponse: GetConduitsResponseSchema,
    GetEventSubSubscriptionsResponse: GetEventSubSubscriptionsResponseSchema,
    UpdateConduitShardsBody: UpdateConduitShardsBodySchema,
    UpdateConduitShardsResponse: UpdateConduitShardsResponseSchema,
    UpdateConduitsBody: UpdateConduitsBodySchema,
    UpdateConduitsResponse: UpdateConduitsResponseSchema,
  })
  .get('/eventsub/conduits', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetConduitsResponse', 401: t.Void() },
    detail: {
      tags: ['Conduits'],
      summary: 'Gets the conduits for a client ID.',
      description:
        'Gets the [conduits](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/) for a client ID.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens).',
      operationId: 'get-conduits',
      security: [{ twitch_auth: [] }],
    },
  })
  .post('/eventsub/conduits', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateConduitsBody',
    response: { 200: 'CreateConduitsResponse', 400: t.Void(), 401: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Conduits'],
      summary: 'Creates a new conduit.',
      description:
        'Creates a new [conduit](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/).\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens).',
      operationId: 'create-conduits',
      security: [{ twitch_auth: [] }],
    },
  })
  .delete('/eventsub/conduits', ({ query }) => { throw new Error('Not implemented') }, {
    query: EventsubModel.deleteConduitQuery,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Conduits'],
      summary: 'Deletes a specified conduit.',
      description:
        'Deletes a specified [conduit](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/). Note that it may take some time for Eventsub subscriptions on a deleted [conduit](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/) to show as disabled when calling [Get Eventsub Subscriptions](https://dev.twitch.tv/docs/api/reference/#get-eventsub-subscriptions).\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens).',
      operationId: 'delete-conduit',
      security: [{ twitch_auth: [] }],
    },
  })
  .patch('/eventsub/conduits', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateConduitsBody',
    response: { 200: 'UpdateConduitsResponse', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Conduits'],
      summary: 'Updates a conduit’s shard count.',
      description:
        'Updates a [conduit’s](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/) shard count. To delete shards, update the count to a lower number, and the shards above the count will be deleted. For example, if the existing shard count is 100, by resetting shard count to 50, shards 50-99 are disabled.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens).',
      operationId: 'update-conduits',
      security: [{ twitch_auth: [] }],
    },
  })
  .get('/eventsub/conduits/shards', ({ query }) => { throw new Error('Not implemented') }, {
    query: EventsubModel.getConduitShardsQuery,
    response: { 200: 'GetConduitShardsResponse', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Conduits'],
      summary: 'Gets a lists of all shards for a conduit.',
      description:
        'Gets a lists of all shards for a [conduit](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/).\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens).',
      operationId: 'get-conduit-shards',
      security: [{ twitch_auth: [] }],
    },
  })
  .patch('/eventsub/conduits/shards', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateConduitShardsBody',
    response: { 202: 'UpdateConduitShardsResponse', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Conduits'],
      summary: 'Updates shard(s) for a conduit.',
      description:
        'Updates shard(s) for a [conduit](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/). You can update up to 100 shards in a single request.\n\n**NOTE:** Shard IDs are indexed starting at 0, so a conduit with a `shard_count` of 5 will have shards with IDs 0 through 4.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens).',
      operationId: 'update-conduit-shards',
      security: [{ twitch_auth: [] }],
    },
  })
  .get('/eventsub/subscriptions', ({ query }) => { throw new Error('Not implemented') }, {
    query: EventsubModel.getEventsubSubscriptionsQuery,
    response: { 200: 'GetEventSubSubscriptionsResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['EventSub'],
      summary: 'Gets a list of EventSub subscriptions that the client in the access token created.',
      description:
        'Gets a list of EventSub subscriptions that the client in the access token created.\n\n__Authorization:__\n\nIf you use [Webhooks](https://dev.twitch.tv/docs/eventsub/handling-webhook-events) or [Conduits](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/) to receive events, the request must specify an app access token. The request will fail if you use a user access token.\n\nIf you use [WebSockets to receive events](https://dev.twitch.tv/docs/eventsub/handling-websocket-events), the request must specify a user access token. The request will fail if you use an app access token. The token may include any scopes.\n\n__Request Query Parameters:__\n\nUse the _status_, _type_, _user\\_id_, _subscription\\_id_, and _conduit\\_id_ query parameters to filter the list of subscriptions that are returned. The filters are mutually exclusive; the request fails if you specify more than one filter.',
      operationId: 'get-eventsub-subscriptions',
      security: [{ twitch_auth: [] }],
    },
  })
  .post('/eventsub/subscriptions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateEventSubSubscriptionBody',
    response: {
      202: 'CreateEventSubSubscriptionResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      409: t.Void(),
      410: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['EventSub'],
      summary: 'Creates an EventSub subscription.',
      description:
        'Creates an EventSub subscription.\n\n__Authorization:__\n\nIf you use [webhooks to receive events](https://dev.twitch.tv/docs/eventsub/handling-webhook-events), the request must specify an app access token. The request will fail if you use a user access token. If the subscription type requires user authorization, the user must have granted your app (client ID) permissions to receive those events before you subscribe to them. For example, to subscribe to [channel.subscribe](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#channelsubscribe) events, your app must get a user access token that includes the `channel:read:subscriptions` scope, which adds the required permission to your app access token’s client ID.\n\nIf you use [WebSockets to receive events](https://dev.twitch.tv/docs/eventsub/handling-websocket-events), the request must specify a user access token. The request will fail if you use an app access token. If the subscription type requires user authorization, the token must include the required scope. However, if the subscription type doesn’t include user authorization, the token may include any scopes or no scopes.\n\nIf you use [Conduits](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/) to receive events, the request must specify an app access token. The request will fail if you use a user access token.',
      operationId: 'create-eventsub-subscription',
      security: [{ twitch_auth: ['channel:read:subscriptions'] }],
    },
  })
  .delete('/eventsub/subscriptions', ({ query }) => { throw new Error('Not implemented') }, {
    query: EventsubModel.deleteEventsubSubscriptionQuery,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['EventSub'],
      summary: 'Deletes an EventSub subscription.',
      description:
        'Deletes an EventSub subscription.\n\n__Authorization:__\n\nIf you use [webhooks to receive events](https://dev.twitch.tv/docs/eventsub/handling-webhook-events), the request must specify an app access token. The request will fail if you use a user access token.\n\nIf you use [WebSockets to receive events](https://dev.twitch.tv/docs/eventsub/handling-websocket-events), the request must specify a user access token. The request will fail if you use an app access token. The token may include any scopes.',
      operationId: 'delete-eventsub-subscription',
      security: [{ twitch_auth: [] }],
    },
  })

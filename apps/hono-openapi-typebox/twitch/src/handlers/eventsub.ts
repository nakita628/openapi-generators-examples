import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  GetConduitsResponseSchema,
  CreateConduitsBodySchema,
  CreateConduitsResponseSchema,
  UpdateConduitsBodySchema,
  UpdateConduitsResponseSchema,
  GetConduitShardsResponseSchema,
  UpdateConduitShardsBodySchema,
  UpdateConduitShardsResponseSchema,
  CreateEventSubSubscriptionBodySchema,
  CreateEventSubSubscriptionResponseSchema,
  GetEventSubSubscriptionsResponseSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const eventsubHandler = new Hono()
  .get(
    '/eventsub/conduits',
    describeRoute({
      summary: 'Gets the conduits for a client ID.',
      description:
        'Gets the [conduits](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/) for a client ID.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens).',
      tags: ['Conduits'],
      externalDocs: {
        description: 'Get Conduits',
        url: 'https://dev.twitch.tv/docs/api/reference#get-conduits',
      },
      operationId: 'get-conduits',
      responses: {
        '200': {
          description: 'Successfully retrieved conduits.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetConduitsResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/eventsub/conduits' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      { id: '26b1c993-bfcf-44d9-b876-379dacafe75a', shard_count: 15 },
                      { id: 'bfcfc993-26b1-b876-44d9-afe75a379dac', shard_count: 5 },
                    ],
                  },
                },
              },
            },
          },
        },
        '401': { description: 'Authorization header required with an app access token.' },
      },
      security: [{ twitch_auth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eventsub/conduits',
    describeRoute({
      summary: 'Creates a new conduit.',
      description:
        'Creates a new [conduit](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/).\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens).',
      tags: ['Conduits'],
      externalDocs: {
        description: 'Create Conduits',
        url: 'https://dev.twitch.tv/docs/api/reference#create-conduits',
      },
      operationId: 'create-conduits',
      responses: {
        '200': {
          description: 'Conduit created.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateConduitsResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\n```bash\ncurl -X POST 'https://api.twitch.tv/helix/eventsub/conduits' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2' \\\n-H 'Content-Type: application/json' \\\n-d '{\"shard_count\": 5}'\n```",
                  value: { data: [{ id: 'bfcfc993-26b1-b876-44d9-afe75a379dac', shard_count: 5 }] },
                },
              },
            },
          },
        },
        '400': { description: 'Invalid shard count.' },
        '401': { description: 'Authorization header required with an app access token.' },
        '429': { description: 'Conduit limit reached.' },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator('json', toStandardSchemaV1(CreateConduitsBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eventsub/conduits',
    describeRoute({
      summary: 'Deletes a specified conduit.',
      description:
        'Deletes a specified [conduit](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/). Note that it may take some time for Eventsub subscriptions on a deleted [conduit](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/) to show as disabled when calling [Get Eventsub Subscriptions](https://dev.twitch.tv/docs/api/reference/#get-eventsub-subscriptions).\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens).',
      tags: ['Conduits'],
      externalDocs: {
        description: 'Delete Conduit',
        url: 'https://dev.twitch.tv/docs/api/reference#delete-conduit',
      },
      operationId: 'delete-conduit',
      responses: {
        '204': {
          description:
            "Successfully deleted the conduit.\n\n__Examples__\n\n_Request:_\n\n```bash\ncurl -X DELETE 'https://api.twitch.tv/helix/eventsub/conduits?id=bfcfc993-26b1-b876-44d9-afe75a379dac' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
        },
        '400': { description: 'The id query parameter is required.' },
        '401': { description: 'Authorization header required with an app access token.' },
        '404': {
          description:
            '* Conduit not found.\n* Conduit’s owner must match the client ID in the access token.',
        },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/eventsub/conduits',
    describeRoute({
      summary: 'Updates a conduit’s shard count.',
      description:
        'Updates a [conduit’s](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/) shard count. To delete shards, update the count to a lower number, and the shards above the count will be deleted. For example, if the existing shard count is 100, by resetting shard count to 50, shards 50-99 are disabled.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens).',
      tags: ['Conduits'],
      externalDocs: {
        description: 'Update Conduits',
        url: 'https://dev.twitch.tv/docs/api/reference#update-conduits',
      },
      operationId: 'update-conduits',
      responses: {
        '200': {
          description: 'Conduit updated.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateConduitsResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\n```bash\ncurl -X PATCH 'https://api.twitch.tv/helix/eventsub/conduits' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2' \\\n-H 'Content-Type: application/json' \\\n-d '{\n  \"id\":\"bfcfc993-26b1-b876-44d9-afe75a379dac\",\n  \"shard_count\":5\n}'\n```",
                  value: { data: [{ id: 'bfcfc993-26b1-b876-44d9-afe75a379dac', shard_count: 5 }] },
                },
              },
            },
          },
        },
        '400': { description: '* Invalid shard count\n* The id query parameter is required.' },
        '401': { description: 'Authorization header required with an app access token.' },
        '404': {
          description:
            '* Conduit not found.\n* Conduit’s owner must match the client ID in the access token.',
        },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator('json', toStandardSchemaV1(UpdateConduitsBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eventsub/conduits/shards',
    describeRoute({
      summary: 'Gets a lists of all shards for a conduit.',
      description:
        'Gets a lists of all shards for a [conduit](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/).\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens).',
      tags: ['Conduits'],
      externalDocs: {
        description: 'Get Conduit Shards',
        url: 'https://dev.twitch.tv/docs/api/reference#get-conduit-shards',
      },
      operationId: 'get-conduit-shards',
      responses: {
        '200': {
          description: 'Successfully retrieved shards.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetConduitShardsResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/eventsub/conduits/shards?conduit_id=bfcfc993-26b1-b876-44d9-afe75a379dac' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        id: '0',
                        status: 'enabled',
                        transport: {
                          method: 'webhook',
                          callback: 'https://this-is-a-callback.com',
                        },
                      },
                      {
                        id: '1',
                        status: 'webhook_callback_verification_pending',
                        transport: {
                          method: 'webhook',
                          callback: 'https://this-is-a-callback-2.com',
                        },
                      },
                      {
                        id: '2',
                        status: 'enabled',
                        transport: {
                          method: 'websocket',
                          session_id: '9fd5164a-a958-4c60-b7f4-6a7202506ca0',
                          connected_at: '2020-11-10T14:32:18.730260295Z',
                        },
                      },
                      {
                        id: '3',
                        status: 'enabled',
                        transport: {
                          method: 'websocket',
                          session_id: '238b4b08-13f1-4b8f-8d31-56665a7a9d9f',
                          connected_at: '2020-11-10T14:32:18.730260295Z',
                        },
                      },
                      {
                        id: '4',
                        status: 'websocket_disconnected',
                        transport: {
                          method: 'websocket',
                          session_id: 'ad1c9fc3-0d99-4eb7-8a04-8608e8ff9ec9',
                          connected_at: '2020-11-10T14:32:18.730260295Z',
                          disconnected_at: '2020-11-11T14:32:18.730260295Z',
                        },
                      },
                    ],
                    pagination: {},
                  },
                },
              },
            },
          },
        },
        '400': { description: 'The id query parameter is required.' },
        '401': { description: 'Authorization header required with an app access token.' },
        '404': {
          description:
            '* Conduit not found.\n* Conduit’s owner must match the client ID in the access token.',
        },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          conduit_id: Type.String(),
          status: Type.Optional(Type.String()),
          after: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/eventsub/conduits/shards',
    describeRoute({
      summary: 'Updates shard(s) for a conduit.',
      description:
        'Updates shard(s) for a [conduit](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/). You can update up to 100 shards in a single request.\n\n**NOTE:** Shard IDs are indexed starting at 0, so a conduit with a `shard_count` of 5 will have shards with IDs 0 through 4.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens).',
      tags: ['Conduits'],
      externalDocs: {
        description: 'Update Conduit Shards',
        url: 'https://dev.twitch.tv/docs/api/reference#update-conduit-shards',
      },
      operationId: 'update-conduit-shards',
      responses: {
        '202': {
          description: 'Successfully updated shards.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateConduitShardsResponseSchema)),
              examples: {
                Example: {
                  description:
                    '_Request:_\n\n```bash\ncurl -X PATCH \'https://api.twitch.tv/helix/eventsub/conduits/shards\' \\\n-H \'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y\' \\\n-H \'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2\' \\\n-H \'Content-Type: application/json\' \\\n-d \'{\n  "conduit_id":"bfcfc993-26b1-b876-44d9-afe75a379dac",\n  "shards": [{\n    "id": "0",\n    "transport": {\n        "method": "webhook",\n        "callback": "https://this-is-a-callback.com",\n        "secret": "s3cre7"\n    }\n  },\n  {\n    "id": "1",\n    "transport": {\n        "method": "webhook",\n        "callback": "https://this-is-a-callback-2.com",\n        "secret": "s3cre7"\n    }\n  },\n  {\n    "id": "3",\n    "transport":{\n        "method": "webhook",\n        "callback": "https://this-is-a-callback-3.com",\n        "secret": "s3cre7"\n    }\n  }]\n}\'\n```',
                  value: {
                    data: [
                      {
                        id: '0',
                        status: 'enabled',
                        transport: {
                          method: 'webhook',
                          callback: 'https://this-is-a-callback.com',
                        },
                      },
                      {
                        id: '1',
                        status: 'webhook_callback_verification_pending',
                        transport: {
                          method: 'webhook',
                          callback: 'https://this-is-a-callback-2.com',
                        },
                      },
                    ],
                    errors: [
                      {
                        id: '3',
                        message: "The shard id is outside the conduit's range",
                        code: 'invalid_parameter',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': { description: '* The \\`conduit\\_id\\` query parameter is required.' },
        '401': {
          description: 'Authorization header requires using an App Access Token for this request.',
        },
        '404': {
          description:
            "* The specified `conduit_id` does not exist.\n* Conduit's owner must match the Client ID in the access token.",
        },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator('json', toStandardSchemaV1(UpdateConduitShardsBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eventsub/subscriptions',
    describeRoute({
      summary: 'Gets a list of EventSub subscriptions that the client in the access token created.',
      description:
        'Gets a list of EventSub subscriptions that the client in the access token created.\n\n__Authorization:__\n\nIf you use [Webhooks](https://dev.twitch.tv/docs/eventsub/handling-webhook-events) or [Conduits](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/) to receive events, the request must specify an app access token. The request will fail if you use a user access token.\n\nIf you use [WebSockets to receive events](https://dev.twitch.tv/docs/eventsub/handling-websocket-events), the request must specify a user access token. The request will fail if you use an app access token. The token may include any scopes.\n\n__Request Query Parameters:__\n\nUse the _status_, _type_, _user\\_id_, _subscription\\_id_, and _conduit\\_id_ query parameters to filter the list of subscriptions that are returned. The filters are mutually exclusive; the request fails if you specify more than one filter.',
      tags: ['EventSub'],
      externalDocs: {
        description: 'Get EventSub Subscriptions',
        url: 'https://dev.twitch.tv/docs/api/reference#get-eventsub-subscriptions',
      },
      operationId: 'get-eventsub-subscriptions',
      responses: {
        '200': {
          description: 'Successfully retrieved the subscriptions.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetEventSubSubscriptionsResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nGets a list of EventSub subscriptions that you created. The list is ordered by the oldest subscription first.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/eventsub/subscriptions' \\\n-H 'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx' \\\n-H 'Client-Id: wbmytr93xzw8zbg0p1izqyzzc5mbiz'\n```\n\n```bash\n# Twitch CLI example that gets a list of EventSub subscriptions that you created.\n\ntwitch api get /eventsub/subscriptions\n```",
                  value: {
                    total: 2,
                    data: [
                      {
                        id: '26b1c993-bfcf-44d9-b876-379dacafe75a',
                        status: 'enabled',
                        type: 'stream.online',
                        version: '1',
                        condition: { broadcaster_user_id: '1234' },
                        created_at: '2020-11-10T20:08:33.12345678Z',
                        transport: {
                          method: 'webhook',
                          callback: 'https://this-is-a-callback.com',
                        },
                        cost: 1,
                      },
                      {
                        id: '35016908-41ff-33ce-7879-61b8dfc2ee16',
                        status: 'webhook_callback_verification_pending',
                        type: 'user.update',
                        version: '1',
                        condition: { user_id: '1234' },
                        created_at: '2020-11-10T14:32:18.730260295Z',
                        transport: {
                          method: 'webhook',
                          callback: 'https://this-is-a-callback.com',
                        },
                        cost: 0,
                      },
                    ],
                    total_cost: 1,
                    max_total_cost: 10000,
                    pagination: {},
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            '* The request may specify only one filter query parameter. For example, either _type_ or _status_ or _user\\_id_.\n* The value in the _type_ query parameter is not valid.\n* The value in the _status_ query parameter is not valid.\n* The cursor specified in the _after_ query parameter is not valid.',
        },
        '401': {
          description:
            '* The Authorization header is required and must specify an app access token.\n* The access token is not valid.\n* The ID in the Client-Id header must match the client ID in the access token.',
        },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Optional(
            Type.Union([
              Type.Literal('enabled'),
              Type.Literal('webhook_callback_verification_pending'),
              Type.Literal('webhook_callback_verification_failed'),
              Type.Literal('notification_failures_exceeded'),
              Type.Literal('authorization_revoked'),
              Type.Literal('moderator_removed'),
              Type.Literal('user_removed'),
              Type.Literal('chat_user_banned'),
              Type.Literal('version_removed'),
              Type.Literal('beta_maintenance'),
              Type.Literal('websocket_disconnected'),
              Type.Literal('websocket_failed_ping_pong'),
              Type.Literal('websocket_received_inbound_traffic'),
              Type.Literal('websocket_connection_unused'),
              Type.Literal('websocket_internal_error'),
              Type.Literal('websocket_network_timeout'),
              Type.Literal('websocket_network_error'),
              Type.Literal('websocket_failed_to_reconnect'),
              Type.Literal('conduit_deleted'),
            ]),
          ),
          type: Type.Optional(
            Type.Union([
              Type.Literal('automod.message.hold'),
              Type.Literal('automod.message.update'),
              Type.Literal('automod.settings.update'),
              Type.Literal('automod.terms.update'),
              Type.Literal('channel.bits.use'),
              Type.Literal('channel.update'),
              Type.Literal('channel.follow'),
              Type.Literal('channel.ad_break.begin'),
              Type.Literal('channel.chat.clear'),
              Type.Literal('channel.chat.clear_user_messages'),
              Type.Literal('channel.chat.message'),
              Type.Literal('channel.chat.message_delete'),
              Type.Literal('channel.chat.notification'),
              Type.Literal('channel.chat_settings.update'),
              Type.Literal('channel.chat.user_message_hold'),
              Type.Literal('channel.chat.user_message_update'),
              Type.Literal('channel.shared_chat.begin'),
              Type.Literal('channel.shared_chat.update'),
              Type.Literal('channel.shared_chat.end'),
              Type.Literal('channel.subscribe'),
              Type.Literal('channel.subscription.end'),
              Type.Literal('channel.subscription.gift'),
              Type.Literal('channel.subscription.message'),
              Type.Literal('channel.cheer'),
              Type.Literal('channel.raid'),
              Type.Literal('channel.ban'),
              Type.Literal('channel.unban'),
              Type.Literal('channel.unban_request.create'),
              Type.Literal('channel.unban_request.resolve'),
              Type.Literal('channel.moderate'),
              Type.Literal('channel.moderator.add'),
              Type.Literal('channel.moderator.remove'),
              Type.Literal('channel.guest_star_session.begin'),
              Type.Literal('channel.guest_star_session.end'),
              Type.Literal('channel.guest_star_guest.update'),
              Type.Literal('channel.guest_star_settings.update'),
              Type.Literal('channel.channel_points_automatic_reward_redemption.add'),
              Type.Literal('channel.channel_points_custom_reward.add'),
              Type.Literal('channel.channel_points_custom_reward.update'),
              Type.Literal('channel.channel_points_custom_reward.remove'),
              Type.Literal('channel.channel_points_custom_reward_redemption.add'),
              Type.Literal('channel.channel_points_custom_reward_redemption.update'),
              Type.Literal('channel.custom_power_up_redemption.add'),
              Type.Literal('channel.poll.begin'),
              Type.Literal('channel.poll.progress'),
              Type.Literal('channel.poll.end'),
              Type.Literal('channel.prediction.begin'),
              Type.Literal('channel.prediction.progress'),
              Type.Literal('channel.prediction.lock'),
              Type.Literal('channel.prediction.end'),
              Type.Literal('channel.suspicious_user.message'),
              Type.Literal('channel.suspicious_user.update'),
              Type.Literal('channel.vip.add'),
              Type.Literal('channel.vip.remove'),
              Type.Literal('channel.warning.acknowledge'),
              Type.Literal('channel.warning.send'),
              Type.Literal('channel.charity_campaign.donate'),
              Type.Literal('channel.charity_campaign.start'),
              Type.Literal('channel.charity_campaign.progress'),
              Type.Literal('channel.charity_campaign.stop'),
              Type.Literal('conduit.shard.disabled'),
              Type.Literal('drop.entitlement.grant'),
              Type.Literal('extension.bits_transaction.create'),
              Type.Literal('channel.goal.begin'),
              Type.Literal('channel.goal.progress'),
              Type.Literal('channel.goal.end'),
              Type.Literal('channel.hype_train.begin'),
              Type.Literal('channel.hype_train.progress'),
              Type.Literal('channel.hype_train.end'),
              Type.Literal('channel.shield_mode.begin'),
              Type.Literal('channel.shield_mode.end'),
              Type.Literal('channel.shoutout.create'),
              Type.Literal('channel.shoutout.receive'),
              Type.Literal('stream.online'),
              Type.Literal('stream.offline'),
              Type.Literal('user.authorization.grant'),
              Type.Literal('user.authorization.revoke'),
              Type.Literal('user.update'),
              Type.Literal('user.whisper.message'),
            ]),
          ),
          user_id: Type.Optional(Type.String()),
          subscription_id: Type.Optional(Type.String()),
          conduit_id: Type.Optional(Type.String()),
          after: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eventsub/subscriptions',
    describeRoute({
      summary: 'Creates an EventSub subscription.',
      description:
        'Creates an EventSub subscription.\n\n__Authorization:__\n\nIf you use [webhooks to receive events](https://dev.twitch.tv/docs/eventsub/handling-webhook-events), the request must specify an app access token. The request will fail if you use a user access token. If the subscription type requires user authorization, the user must have granted your app (client ID) permissions to receive those events before you subscribe to them. For example, to subscribe to [channel.subscribe](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#channelsubscribe) events, your app must get a user access token that includes the `channel:read:subscriptions` scope, which adds the required permission to your app access token’s client ID.\n\nIf you use [WebSockets to receive events](https://dev.twitch.tv/docs/eventsub/handling-websocket-events), the request must specify a user access token. The request will fail if you use an app access token. If the subscription type requires user authorization, the token must include the required scope. However, if the subscription type doesn’t include user authorization, the token may include any scopes or no scopes.\n\nIf you use [Conduits](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/) to receive events, the request must specify an app access token. The request will fail if you use a user access token.',
      tags: ['EventSub'],
      externalDocs: {
        description: 'Create EventSub Subscription',
        url: 'https://dev.twitch.tv/docs/api/reference#create-eventsub-subscription',
      },
      operationId: 'create-eventsub-subscription',
      responses: {
        '202': {
          description: 'Successfully accepted the subscription request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateEventSubSubscriptionResponseSchema)),
              examples: {
                'Example 1': {
                  description:
                    '_Request:_\n\nFor a **webhook** `method` type. Adds a user.update subscription.\n\n```bash\ncurl -X POST \'https://api.twitch.tv/helix/eventsub/subscriptions\' \\\n-H \'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx\' \\\n-H \'Client-Id: wbmytr93xzw8zbg0p1izqyzzc5mbiz\' \\\n-H \'Content-Type: application/json\' \\\n-d \'{\n  "type": "user.update",\n  "version": "1",\n  "condition": {\n    "user_id": "1234"\n  },\n  "transport": {\n    "method": "webhook",\n    "callback": "https://this-is-a-callback.com",\n    "secret":"s3cre7"\n  }\n}\'\n```\n\n```bash\n# Twitch CLI example that adds a user.update subscription.\n\ntwitch api post /eventsub/subscriptions -b \'{"type":"user.update","version":"1","condition":{"user_id":"1234"},"transport":{"method":"webhook","callback":"https://this-is-a-callback.com","secret":"s3cre7"}}\'Example Response - Webhook\n```',
                  value: {
                    data: [
                      {
                        id: '26b1c993-bfcf-44d9-b876-379dacafe75a',
                        status: 'webhook_callback_verification_pending',
                        type: 'user.update',
                        version: '1',
                        condition: { user_id: '1234' },
                        created_at: '2020-11-10T14:32:18.730260295Z',
                        transport: {
                          method: 'webhook',
                          callback: 'https://this-is-a-callback.com',
                        },
                        cost: 1,
                      },
                    ],
                    total: 1,
                    total_cost: 1,
                    max_total_cost: 10000,
                  },
                },
                'Example 2': {
                  description:
                    '_Request:_\n\nFor a **websocket** `method` type.\n\n```bash\ncurl -X POST \'https://api.twitch.tv/helix/eventsub/subscriptions\' \\\n-H \'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx\' \\\n-H \'Client-Id: wbmytr93xzw8zbg0p1izqyzzc5mbiz\' \\\n-H \'Content-Type: application/json\' \\\n-d \'{\n    "type": "user.update",\n    "version": "1",\n    "condition": {\n        "user_id": "1234"\n    },\n    "transport": {\n        "method": "websocket",\n        "session_id": "AQoQexAWVYKSTIu4ec_2VAxyuhAB"\n    }\n}\'\n```',
                  value: {
                    data: [
                      {
                        id: '26b1c993-bfcf-44d9-b876-379dacafe75a',
                        status: 'enabled',
                        type: 'user.update',
                        version: '1',
                        condition: { user_id: '1234' },
                        created_at: '2020-11-10T14:32:18.730260295Z',
                        transport: {
                          method: 'websocket',
                          session_id: 'AgoQD6Q1d5Q6TpaD6JknqX2a0hIGY2VsbC1z',
                          connected_at: '2026-06-17T18:32:27Z',
                        },
                        cost: 1,
                      },
                    ],
                    total: 1,
                    total_cost: 1,
                    max_total_cost: 10000,
                  },
                },
                'Example 3': {
                  description:
                    '_Request:_\n\nFor a **conduit** `method` type.\n\n```text\nExample RequestExample Requestcurl -X POST \'https://api.twitch.tv/helix/eventsub/subscriptions\' \\\n-H \'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx\' \\\n-H \'Client-Id: wbmytr93xzw8zbg0p1izqyzzc5mbiz\' \\\n-H \'Content-Type: application/json\' \\\n-d \'{\n    "type":"user.update",\n    "version":"1",\n    "condition":{\n        "user_id":"1234"\n    },\n    "transport":{\n        "method":"conduit",\n        "conduit_id":"bfcfc993-26b1-b876-44d9-afe75a379dac"\n    }\n}\'\n```',
                  value: {
                    data: [
                      {
                        id: '26b1c993-bfcf-44d9-b876-379dacafe75a',
                        status: 'enabled',
                        type: 'user.update',
                        version: '1',
                        condition: { user_id: '1234' },
                        created_at: '2020-11-10T14:32:18.730260295Z',
                        transport: {
                          method: 'conduit',
                          conduit_id: 'bfcfc993-26b1-b876-44d9-afe75a379dac',
                        },
                        cost: 1,
                      },
                    ],
                    total: 1,
                    total_cost: 1,
                    max_total_cost: 10000,
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            "* The `condition` field is required.\n* The user specified in the `condition` object does not exist.\n* The `condition` object is missing one or more required fields.\n* The combination of values in the `version` and `type` fields is not valid.\n* The length of the string in the `secret` field is not valid.\n* The URL in the transport's `callback` field is not valid. The URL must use the HTTPS protocol and the 443 port number.\n* The value specified in the `method` field is not valid.\n* The `callback` field is required if you specify the webhook transport method.\n* The `session_id` field is required if you specify the WebSocket transport method.\n* The combination of subscription type and version is not valid.\n* The `conduit_id` field is required if you specify the Conduit transport method.",
        },
        '401': {
          description:
            '* The Authorization header is required and must specify an app access token if the transport method is webhook.\n* The Authorization header is required and must specify a user access token if the transport method is WebSocket.\n* The access token is not valid.\n* The ID in the Client-Id header must match the client ID in the access token.',
        },
        '403': { description: 'The access token is missing the required scopes.' },
        '409': {
          description:
            'A subscription already exists for the specified event type and `condition` combination. The `id` value in the error response represents the existing EventSub subscription.',
        },
        '410': {
          description:
            'The subscription type and version combination has been removed and can no longer be subscribed to.',
        },
        '429': {
          description:
            'The request exceeds the number of subscriptions that you may create with the same combination of `type` and `condition` values.',
        },
      },
      security: [{ twitch_auth: ['channel:read:subscriptions'] }],
    }),
    validator('json', toStandardSchemaV1(CreateEventSubSubscriptionBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eventsub/subscriptions',
    describeRoute({
      summary: 'Deletes an EventSub subscription.',
      description:
        'Deletes an EventSub subscription.\n\n__Authorization:__\n\nIf you use [webhooks to receive events](https://dev.twitch.tv/docs/eventsub/handling-webhook-events), the request must specify an app access token. The request will fail if you use a user access token.\n\nIf you use [WebSockets to receive events](https://dev.twitch.tv/docs/eventsub/handling-websocket-events), the request must specify a user access token. The request will fail if you use an app access token. The token may include any scopes.',
      tags: ['EventSub'],
      externalDocs: {
        description: 'Delete EventSub Subscription',
        url: 'https://dev.twitch.tv/docs/api/reference#delete-eventsub-subscription',
      },
      operationId: 'delete-eventsub-subscription',
      responses: {
        '204': {
          description:
            "Successfully deleted the subscription.\n\n__Examples__\n\n_Request:_\n\nDeletes the specified EventSub subscription.\n\n```bash\ncurl -X DELETE\n'https://api.twitch.tv/helix/eventsub/subscriptions?id=26b1c993-bfcf-44d9-b876-379dacafe75a' \\\n-H 'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx' \\\n-H 'Client-Id: wbmytr93xzw8zbg0p1izqyzzc5mbiz'\n```\n\n```bash\n# Twitch CLI example that deletes the specified subscription.\n\ntwitch api delete /eventsub/subscriptions -q id=c839a466-034a-4d77-8d4d-c9a751516e7\n```",
        },
        '400': { description: '* The _id_ query parameter is required.' },
        '401': {
          description:
            '* The Authorization header is required and must specify an app access token.\n* The access token is not valid.\n* The ID in the Client-Id header must match the client ID in the access token.',
        },
        '404': { description: '* The subscription was not found.' },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )

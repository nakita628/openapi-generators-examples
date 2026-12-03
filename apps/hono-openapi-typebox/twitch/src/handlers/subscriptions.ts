import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  GetBroadcasterSubscriptionsResponseSchema,
  CheckUserSubscriptionResponseSchema,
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

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions',
    describeRoute({
      summary: 'Gets a list of users that subscribe to the specified broadcaster.',
      description:
        'Gets a list of users that subscribe to the specified broadcaster.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:subscriptions** scope.\n\nA Twitch extensions may use an app access token if the broadcaster has granted the **channel:read:subscriptions** scope from within the Twitch Extensions manager.',
      tags: ['Subscriptions'],
      externalDocs: {
        description: 'Get Broadcaster Subscriptions',
        url: 'https://dev.twitch.tv/docs/api/reference#get-broadcaster-subscriptions',
      },
      operationId: 'get-broadcaster-subscriptions',
      responses: {
        '200': {
          description: 'Successfully retrieved the broadcaster’s list of subscribers.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetBroadcasterSubscriptionsResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/subscriptions?broadcaster_id=141981764' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        broadcaster_id: '141981764',
                        broadcaster_login: 'twitchdev',
                        broadcaster_name: 'TwitchDev',
                        gifter_id: '12826',
                        gifter_login: 'twitch',
                        gifter_name: 'Twitch',
                        is_gift: true,
                        tier: '1000',
                        plan_name: 'Channel Subscription (twitchdev)',
                        user_id: '527115020',
                        user_name: 'twitchgaming',
                        user_login: 'twitchgaming',
                      },
                    ],
                    pagination: { cursor: 'xxxx' },
                    total: 13,
                    points: 13,
                  },
                },
              },
            },
          },
        },
        '400': { description: '* The _broadcaster\\_id_ query parameter is required.' },
        '401': {
          description:
            '* The ID in _broadcaster\\_id_ must match the user ID found in the request’s OAuth token.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **channel:read:subscriptions** scope.\n* The access token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
      },
      security: [{ twitch_auth: ['channel:read:subscriptions'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          broadcaster_id: Type.String(),
          user_id: Type.Optional(Type.Array(Type.String())),
          first: Type.Optional(Type.String()),
          after: Type.Optional(Type.String()),
          before: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/user',
    describeRoute({
      summary: 'Checks whether the user subscribes to the broadcaster’s channel.',
      description:
        'Checks whether the user subscribes to the broadcaster’s channel.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:read:subscriptions** scope.',
      tags: ['Subscriptions'],
      externalDocs: {
        description: 'Check User Subscription',
        url: 'https://dev.twitch.tv/docs/api/reference#check-user-subscription',
      },
      operationId: 'check-user-subscription',
      responses: {
        '200': {
          description: 'The user subscribes to the broadcaster.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CheckUserSubscriptionResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nChecks whether the user subscribes to the broadcaster’s channel.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/subscriptions/user?broadcaster_id=149747285&user_id=141981764' \\\n-H 'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx' \\\n-H 'Client-Id: wbmytr93xzw8zbg0p1izqyzzc5mbiz'\n```",
                  value: {
                    data: [
                      {
                        broadcaster_id: '149747285',
                        broadcaster_name: 'TwitchPresents',
                        broadcaster_login: 'twitchpresents',
                        is_gift: false,
                        tier: '1000',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            '* The _broadcaster\\_id_ query parameter is required.\n* The _user\\_id_ query parameter is required.',
        },
        '401': {
          description:
            '* The ID in _user\\_id_ must match the user ID found in the request’s OAuth token.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **user:read:subscriptions** scope.\n* The access token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
        '404': {
          description:
            '* The user in _user\\_id_ does not subscribe to the broadcaster in _broadcaster\\_id_.',
        },
      },
      security: [{ twitch_auth: ['user:read:subscriptions'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ broadcaster_id: Type.String(), user_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )

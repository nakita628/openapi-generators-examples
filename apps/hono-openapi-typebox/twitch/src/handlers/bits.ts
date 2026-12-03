import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  GetBitsLeaderboardResponseSchema,
  GetCheermotesResponseSchema,
  GetCustomPowerUpResponseSchema,
  GetExtensionBitsProductsResponseSchema,
  UpdateExtensionBitsProductBodySchema,
  UpdateExtensionBitsProductResponseSchema,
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

export const bitsHandler = new Hono()
  .get(
    '/bits/leaderboard',
    describeRoute({
      summary: 'Gets the Bits leaderboard for the authenticated broadcaster.',
      description:
        'Gets the Bits leaderboard for the authenticated broadcaster.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **bits:read** scope.',
      tags: ['Bits'],
      externalDocs: {
        description: 'Get Bits Leaderboard',
        url: 'https://dev.twitch.tv/docs/api/reference#get-bits-leaderboard',
      },
      operationId: 'get-bits-leaderboard',
      responses: {
        '200': {
          description: 'Successfully retrieved the broadcaster’s Bits leaderboard.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetBitsLeaderboardResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nGets information about the authenticated broadcaster’s top two Bits leaderboard entries for the specified week.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/bits/leaderboard?count=2&period=week&started_at=2018-02-05T08%3A00%3A00Z' \\\n-H 'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        user_id: '158010205',
                        user_login: 'tundracowboy',
                        user_name: 'TundraCowboy',
                        rank: 1,
                        score: 12543,
                      },
                      {
                        user_id: '7168163',
                        user_login: 'topramens',
                        user_name: 'Topramens',
                        rank: 2,
                        score: 6900,
                      },
                    ],
                    date_range: {
                      started_at: '2018-02-05T08:00:00Z',
                      ended_at: '2018-02-12T08:00:00Z',
                    },
                    total: 2,
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            '* The time period specified in the _period_ query parameter is not valid.\n* The _started\\_at_ query parameter is required if _period_ is not set to _all_.\n* The value in the _count_ query parameter is outside the range of allowed values.',
        },
        '401': {
          description:
            '* The Authorization header is required and must specify a user access token.\n* The user access token must include the the **bits:read** scope.\n* The access token is not valid.\n* The ID in the Client-Id header must match the client ID in the access token.',
        },
      },
      security: [{ twitch_auth: ['bits:read'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          period: Type.Optional(
            Type.Union([
              Type.Literal('day'),
              Type.Literal('week'),
              Type.Literal('month'),
              Type.Literal('year'),
              Type.Literal('all'),
            ]),
          ),
          started_at: Type.Optional(Type.String({ format: 'date-time' })),
          user_id: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bits/cheermotes',
    describeRoute({
      summary: 'Gets a list of Cheermotes that users can use to cheer Bits.',
      description:
        'Gets a list of Cheermotes that users can use to cheer Bits in any Bits-enabled channel’s chat room. Cheermotes are animated emotes that viewers can assign Bits to.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      tags: ['Bits'],
      externalDocs: {
        description: 'Get Cheermotes',
        url: 'https://dev.twitch.tv/docs/api/reference#get-cheermotes',
      },
      operationId: 'get-cheermotes',
      responses: {
        '200': {
          description: 'Successfully retrieved the Cheermotes.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetCheermotesResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nGets a list of all global Cheermotes.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/bits/cheermotes' \\\n-H 'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx' \\\n-H 'Client-Id: wbmytr93xzw8zbg0p1izqyzzc5mbiz'\n```\n\nGets a list of all global Cheermotes and any Cheermotes that the broadcaster has uploaded.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/bits/cheermotes?broadcaster_id=41245072' \\\n-H 'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx' \\\n-H 'Client-Id: wbmytr93xzw8zbg0p1izqyzzc5mbiz'\n```",
                  value: {
                    data: [
                      {
                        prefix: 'Cheer',
                        tiers: [
                          {
                            min_bits: 1,
                            id: '1',
                            color: '#979797',
                            images: {
                              dark: {
                                animated: {
                                  '1': 'https://d3aqoihi2n8ty8.cloudfront.net/actions/cheer/dark/animated/1/1.gif',
                                  '2': 'https://d3aqoihi2n8ty8.cloudfront.net/actions/cheer/dark/animated/1/2.gif',
                                  '3': 'https://d3aqoihi2n8ty8.cloudfront.net/actions/cheer/dark/animated/1/3.gif',
                                  '4': 'https://d3aqoihi2n8ty8.cloudfront.net/actions/cheer/dark/animated/1/4.gif',
                                  '1.5':
                                    'https://d3aqoihi2n8ty8.cloudfront.net/actions/cheer/dark/animated/1/1.5.gif',
                                },
                                static: {
                                  '1': 'https://d3aqoihi2n8ty8.cloudfront.net/actions/cheer/dark/static/1/1.png',
                                  '2': 'https://d3aqoihi2n8ty8.cloudfront.net/actions/cheer/dark/static/1/2.png',
                                  '3': 'https://d3aqoihi2n8ty8.cloudfront.net/actions/cheer/dark/static/1/3.png',
                                  '4': 'https://d3aqoihi2n8ty8.cloudfront.net/actions/cheer/dark/static/1/4.png',
                                  '1.5':
                                    'https://d3aqoihi2n8ty8.cloudfront.net/actions/cheer/dark/static/1/1.5.png',
                                },
                              },
                              light: {
                                animated: {
                                  '1': 'https://d3aqoihi2n8ty8.cloudfront.net/actions/cheer/light/animated/1/1.gif',
                                  '2': 'https://d3aqoihi2n8ty8.cloudfront.net/actions/cheer/light/animated/1/2.gif',
                                  '3': 'https://d3aqoihi2n8ty8.cloudfront.net/actions/cheer/light/animated/1/3.gif',
                                  '4': 'https://d3aqoihi2n8ty8.cloudfront.net/actions/cheer/light/animated/1/4.gif',
                                  '1.5':
                                    'https://d3aqoihi2n8ty8.cloudfront.net/actions/cheer/light/animated/1/1.5.gif',
                                },
                                static: {
                                  '1': 'https://d3aqoihi2n8ty8.cloudfront.net/actions/cheer/light/static/1/1.png',
                                  '2': 'https://d3aqoihi2n8ty8.cloudfront.net/actions/cheer/light/static/1/2.png',
                                  '3': 'https://d3aqoihi2n8ty8.cloudfront.net/actions/cheer/light/static/1/3.png',
                                  '4': 'https://d3aqoihi2n8ty8.cloudfront.net/actions/cheer/light/static/1/4.png',
                                  '1.5':
                                    'https://d3aqoihi2n8ty8.cloudfront.net/actions/cheer/light/static/1/1.5.png',
                                },
                              },
                            },
                            can_cheer: true,
                            show_in_bits_card: true,
                          },
                        ],
                        type: 'global_first_party',
                        order: 1,
                        last_updated: '2018-05-22T00:06:04Z',
                        is_charitable: false,
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '401': {
          description:
            '* The Authorization header is required and must specify an app access token or user access token.\n* The ID in the Client-Id header must match the Client ID in the OAuth token.',
        },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ broadcaster_id: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bits/custom_power_ups',
    describeRoute({
      summary: 'NEW Gets a list of custom Power-ups that the specified broadcaster created.',
      description:
        'NEW Gets a list of custom Power-ups that the specified broadcaster created.\n\n**NOTE**: A channel may offer a maximum of 50 custom Power-ups, which includes both enabled and disabled Power-ups.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **bits:read** scope.',
      tags: ['Bits'],
      externalDocs: {
        description: 'Get Custom Power-up',
        url: 'https://dev.twitch.tv/docs/api/reference#get-custom-power-up',
      },
      operationId: 'get-custom-power-up',
      responses: {
        '200': {
          description: 'Successfully retrieved the broadcaster’s list of custom Power-ups.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetCustomPowerUpResponseSchema)),
              examples: {
                'Example 1': {
                  description:
                    "_Request:_\n\nGets the broadcaster’s list of custom Power-ups.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/bits/custom_power_ups?broadcaster_id=274637212'\n-H 'Client-Id: gx2pv4208cff0ig9ou7nk3riccffxt' \\\n-H 'Authorization: Bearer vjxv3i0l4zxru966wsnwji51tmpkj2'\n```",
                  value: {
                    data: [
                      {
                        broadcaster_name: 'torpedo09',
                        broadcaster_login: 'torpedo09',
                        broadcaster_id: '274637212',
                        id: '92af127c-7326-4483-a52b-b0da0be61c02',
                        image: null,
                        background_color: '#00FF00',
                        is_enabled: true,
                        bits: 100,
                        title: 'game analysis',
                        prompt: '',
                        is_user_input_required: false,
                        max_per_stream_setting: { is_enabled: false, max_per_stream: 0 },
                        max_per_user_per_stream_setting: {
                          is_enabled: false,
                          max_per_user_per_stream: 0,
                        },
                        global_cooldown_setting: { is_enabled: false, global_cooldown_seconds: 0 },
                        is_paused: false,
                        is_in_stock: true,
                        default_image: {
                          url_1x:
                            'https://static-cdn.jtvnw.net/twilight-static-assets/Default-Power-up-Line-Lightshade-28x28.png',
                          url_2x:
                            'https://static-cdn.jtvnw.net/twilight-static-assets/Default-Power-up-Line-Lightshade-56x56.png',
                          url_4x:
                            'https://static-cdn.jtvnw.net/twilight-static-assets/Default-Power-up-Line-Lightshade-112x112.png',
                        },
                        redemptions_redeemed_current_stream: null,
                        cooldown_expires_at: null,
                      },
                    ],
                  },
                },
                'Example 2': {
                  description:
                    "_Request:_\n\nGets a specific custom Power-up using the id parameter.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/bits/custom_power_ups?broadcaster_id=274637212&id=92af127c-7326-4483-a52b-b0da0be61c02'\n-H 'Client-Id: gx2pv4208cff0ig9ou7nk3riccffxt' \\\n-H 'Authorization: Bearer vjxv3i0l4zxru966wsnwji51tmpkj2'\n```",
                  value: {
                    data: [
                      {
                        broadcaster_name: 'torpedo09',
                        broadcaster_login: 'torpedo09',
                        broadcaster_id: '274637212',
                        id: '92af127c-7326-4483-a52b-b0da0be61c02',
                        image: null,
                        background_color: '#00FF00',
                        is_enabled: true,
                        bits: 100,
                        title: 'game analysis',
                        prompt: '',
                        is_user_input_required: false,
                        max_per_stream_setting: { is_enabled: false, max_per_stream: 0 },
                        max_per_user_per_stream_setting: {
                          is_enabled: false,
                          max_per_user_per_stream: 0,
                        },
                        global_cooldown_setting: { is_enabled: false, global_cooldown_seconds: 0 },
                        is_paused: false,
                        is_in_stock: true,
                        default_image: {
                          url_1x:
                            'https://static-cdn.jtvnw.net/twilight-static-assets/Default-Power-up-Line-Lightshade-28x28.png',
                          url_2x:
                            'https://static-cdn.jtvnw.net/twilight-static-assets/Default-Power-up-Line-Lightshade-56x56.png',
                          url_4x:
                            'https://static-cdn.jtvnw.net/twilight-static-assets/Default-Power-up-Line-Lightshade-112x112.png',
                        },
                        redemptions_redeemed_current_stream: null,
                        cooldown_expires_at: null,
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
            '* The _broadcaster\\_id_ query parameter is required.\n* The request exceeds the maximum number of _id_ query parameters that you may specify.',
        },
        '401': {
          description:
            '* The Authorization header must specify a user access token.\n* The user access token must include the **bits:read** scope.\n* The OAuth token is not valid.\n* The ID in the Client-Id header must match the Client ID in the OAuth token.',
        },
        '403': { description: '* The broadcaster is not a partner or affiliate.' },
        '404': {
          description:
            '* All of the custom Power-ups specified using the _id_ query parameter were not found.',
        },
        '500': {
          description:
            'An internal server error occurred. Please report this issue on [our issue tracker](https://github.com/twitchdev/issues/).',
        },
      },
      security: [{ twitch_auth: ['bits:read'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          broadcaster_id: Type.String(),
          id: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bits/extensions',
    describeRoute({
      summary: 'Gets the list of Bits products that belongs to the extension.',
      description:
        'Gets the list of Bits products that belongs to the extension. The client ID in the app access token identifies the extension.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The client ID in the app access token must be the extension’s client ID.',
      tags: ['Extensions'],
      externalDocs: {
        description: 'Get Extension Bits Products',
        url: 'https://dev.twitch.tv/docs/api/reference#get-extension-bits-products',
      },
      operationId: 'get-extension-bits-products',
      responses: {
        '200': {
          description: 'Successfully retrieved the list of products.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetExtensionBitsProductsResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nGets the extension’s products including its disabled and expired products.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/bits/extensions?should_include_all=true' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        sku: '1010',
                        cost: { amount: 990, type: 'bits' },
                        in_development: true,
                        display_name: 'Rusty Crate 2',
                        expiration: '2021-05-18T09:10:13.397Z',
                        is_broadcast: false,
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': { description: '* The ID in the Client-Id header must belong to an extension.' },
        '401': {
          description:
            '* The Authorization header is required and must specify an app access token; you may not specify a user access token.\n* The OAuth token is not valid.\n* The ID in the Client-Id header must match the Client ID in the OAuth token.',
        },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          should_include_all: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bits/extensions',
    describeRoute({
      summary: 'Adds or updates a Bits product that the extension created.',
      description:
        'Adds or updates a Bits product that the extension created. If the SKU doesn’t exist, the product is added. You may update all fields except the `sku` field.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The client ID in the app access token must match the extension’s client ID.',
      tags: ['Extensions'],
      externalDocs: {
        description: 'Update Extension Bits Product',
        url: 'https://dev.twitch.tv/docs/api/reference#update-extension-bits-product',
      },
      operationId: 'update-extension-bits-product',
      responses: {
        '200': {
          description: 'Successfully created the product.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateExtensionBitsProductResponseSchema)),
              examples: {
                Example: {
                  description:
                    '_Request:_\n\n```bash\ncurl -X PUT \'https://api.twitch.tv/helix/bits/extensions\' \\\n-H \'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y\' \\\n-H \'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2\' \\\n-H \'Content-Type: application/json\' \\\n-d {\n  "sku": "1010",\n  "cost": {\n    "amount": 990,\n    "type": "bits"\n  },\n  "in_development": true,\n  "display_name": "Rusty Crate 2",\n  "is_broadcast": true,\n  "expiration": "2021-05-18T09:10:13.397Z"\n}\n```',
                  value: {
                    data: [
                      {
                        sku: '1010',
                        cost: { amount: 990, type: 'bits' },
                        in_development: true,
                        display_name: 'Rusty Crate 2',
                        expiration: '2021-05-18T09:10:13.397Z',
                        is_broadcast: true,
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
            "* The `sku` field is required.\n* The value in the `sku` field is not valid. The SKU may contain only alphanumeric characters, dashes (-), underscores (\\_), and periods (.).\n* The `cost` object's `amount` field is required.\n* The value in the `cost` object's `amount` field is not valid.\n* The `cost` object's `type` field is required.\n* The value in the `cost` object's `type` field is not valid.\n* The `display_name` field is required.\n* The ID in the Client-Id header must belong to the extension.",
        },
        '401': {
          description:
            '* The Authorization header is required and must specify an app access token; you may not specify a user access token.\n* The OAuth token is not valid.\n* The ID in the Client-Id header must match the Client ID in the OAuth token.',
        },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator('json', toStandardSchemaV1(UpdateExtensionBitsProductBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )

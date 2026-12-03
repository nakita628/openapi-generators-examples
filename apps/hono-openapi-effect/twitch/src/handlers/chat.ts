import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  GetChattersResponseSchema,
  GetChannelEmotesResponseSchema,
  GetGlobalEmotesResponseSchema,
  GetEmoteSetsResponseSchema,
  GetChannelChatBadgesResponseSchema,
  GetGlobalChatBadgesResponseSchema,
  GetChatSettingsResponseSchema,
  GetUserEmotesResponseSchema,
  UpdateChatSettingsBodySchema,
  UpdateChatSettingsResponseSchema,
  SendChatAnnouncementBodySchema,
  SendChatMessageBodySchema,
  SendChatMessageResponseSchema,
  GetPinnedChatMessageResponseSchema,
  GetUserChatColorResponseSchema,
} from '../components'

export const chatHandler = new Hono()
  .get(
    '/chat/chatters',
    describeRoute({
      summary: 'Gets the list of users that are connected to the broadcaster’s chat session.',
      description:
        'Gets the list of users that are connected to the broadcaster’s chat session.\n\n**NOTE**: There is a delay between when users join and leave a chat and when the list is updated accordingly.\n\nTo determine whether a user is a moderator or VIP, use the [Get Moderators](https://dev.twitch.tv/docs/api/reference#get-moderators) and [Get VIPs](https://dev.twitch.tv/docs/api/reference#get-vips) endpoints. You can check the roles of up to 100 users.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:read:chatters** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:read:chatters** scope for the user represented by the `moderator_id` query parameter.',
      tags: ['Chat'],
      externalDocs: {
        description: 'Get Chatters',
        url: 'https://dev.twitch.tv/docs/api/reference#get-chatters',
      },
      operationId: 'get-chatters',
      responses: {
        '200': {
          description: 'Successfully retrieved the broadcaster’s list of chatters.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetChattersResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nGets the list of users that are connected to the specified broadcaster’s chat room.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/chat/chatters?broadcaster_id=123456&moderator_id=654321' \\\n-H 'Authorization: Bearer kpvy3cjboyptmiacwr0c19hotn5s' \\\n-H 'Client-Id: hof5gwx0su6owfn0nyan9c87zr6t'\n```",
                  value: {
                    data: [
                      {
                        user_id: '128393656',
                        user_login: 'smittysmithers',
                        user_name: 'smittysmithers',
                      },
                    ],
                    pagination: { cursor: 'eyJiIjpudWxsLCJhIjp7Ik9mZnNldCI6NX19' },
                    total: 8,
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            '* The _broadcaster\\_id_ query parameter is required.\n* The ID in the _broadcaster\\_id_ query parameter is not valid.\n* The _moderator\\_id_ query parameter is required.\n* The ID in the _moderator\\_id_ query parameter is not valid.',
        },
        '401': {
          description:
            '* The ID in the _moderator\\_id_ query parameter must match the user ID in the access token.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **moderator:read:chatters** scope.\n* The access token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
        '403': {
          description:
            "* The user in the _moderator\\_id_ query parameter is not one of the broadcaster's moderators.",
        },
      },
      security: [{ twitch_auth: ['moderator:read:chatters'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          first: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/emotes',
    describeRoute({
      summary: 'Gets the broadcaster’s list of custom emotes.',
      description:
        'Gets the broadcaster’s list of custom emotes. Broadcasters create these custom emotes for users who subscribe to or follow the channel or cheer Bits in the channel’s chat window. [Learn More](https://dev.twitch.tv/docs/irc/emotes)\n\nFor information about the custom emotes, see [subscriber emotes](https://help.twitch.tv/s/article/subscriber-emote-guide), [Bits tier emotes](https://help.twitch.tv/s/article/custom-bit-badges-guide?language=bg#slots), and [follower emotes](https://blog.twitch.tv/en/2021/06/04/kicking-off-10-years-with-our-biggest-emote-update-ever/).\n\n**NOTE:** With the exception of custom follower emotes, users may use custom emotes in any Twitch chat.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      tags: ['Chat'],
      externalDocs: {
        description: 'Get Channel Emotes',
        url: 'https://dev.twitch.tv/docs/api/reference#get-channel-emotes',
      },
      operationId: 'get-channel-emotes',
      responses: {
        '200': {
          description: "Successfully retrieved broadcaster's list of custom emotes.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetChannelEmotesResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nGets custom emotes that the TwitchDev channel created.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/chat/emotes?broadcaster_id=141981764' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```\n\n```bash\n# Twitch CLI example that gets the custom emotes for the specified channel.\n\ntwitch api get /chat/emotes -q broadcaster_id=141981764\n```",
                  value: {
                    data: [
                      {
                        id: '304456832',
                        name: 'twitchdevPitchfork',
                        images: {
                          url_1x:
                            'https://static-cdn.jtvnw.net/emoticons/v2/304456832/static/light/1.0',
                          url_2x:
                            'https://static-cdn.jtvnw.net/emoticons/v2/304456832/static/light/2.0',
                          url_4x:
                            'https://static-cdn.jtvnw.net/emoticons/v2/304456832/static/light/3.0',
                        },
                        tier: '1000',
                        emote_type: 'subscriptions',
                        emote_set_id: '301590448',
                        format: ['static'],
                        scale: ['1.0', '2.0', '3.0'],
                        theme_mode: ['light', 'dark'],
                      },
                      {
                        id: 'emotesv2_4c3b4ed516de493bbcd2df2f5d450f49',
                        name: 'twitchdevHyperPitchfork',
                        images: {
                          url_1x:
                            'https://static-cdn.jtvnw.net/emoticons/v2/emotesv2_4c3b4ed516de493bbcd2df2f5d450f49/static/light/1.0',
                          url_2x:
                            'https://static-cdn.jtvnw.net/emoticons/v2/emotesv2_4c3b4ed516de493bbcd2df2f5d450f49/static/light/2.0',
                          url_4x:
                            'https://static-cdn.jtvnw.net/emoticons/v2/emotesv2_4c3b4ed516de493bbcd2df2f5d450f49/static/light/3.0',
                        },
                        tier: '1000',
                        emote_type: 'subscriptions',
                        emote_set_id: '318939165',
                        format: ['static', 'animated'],
                        scale: ['1.0', '2.0', '3.0'],
                        theme_mode: ['light', 'dark'],
                      },
                    ],
                    template:
                      'https://static-cdn.jtvnw.net/emoticons/v2/{{id}}/{{format}}/{{theme_mode}}/{{scale}}',
                  },
                },
              },
            },
          },
        },
        '400': { description: '* The _broadcaster\\_id_ query parameter is required.' },
        '401': {
          description:
            '* The Authorization header is required and must specify a valid app access token or user access token.\n* The OAuth token is not valid.\n* The ID in the Client-Id header must match the Client ID in the OAuth token.',
        },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/emotes/global',
    describeRoute({
      summary: 'Gets all global emotes.',
      description:
        'Gets the list of [global emotes](https://www.twitch.tv/creatorcamp/en/learn-the-basics/emotes/). Global emotes are Twitch-created emotes that users can use in any Twitch chat.\n\n[Learn More](https://dev.twitch.tv/docs/irc/emotes)\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).\n\n__Request Query Parameters:__\n\nNone',
      tags: ['Chat'],
      externalDocs: {
        description: 'Get Global Emotes',
        url: 'https://dev.twitch.tv/docs/api/reference#get-global-emotes',
      },
      operationId: 'get-global-emotes',
      responses: {
        '200': {
          description: "Successfully retrieved Twitch's list of global emotes.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetGlobalEmotesResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nGets all global emotes.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/chat/emotes/global' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```\n\n```bash\n# Twitch CLI example that gets all global emotes.\n\ntwitch api get /chat/emotes/global\n```",
                  value: {
                    data: [
                      {
                        id: '196892',
                        name: 'TwitchUnity',
                        images: {
                          url_1x:
                            'https://static-cdn.jtvnw.net/emoticons/v2/196892/static/light/1.0',
                          url_2x:
                            'https://static-cdn.jtvnw.net/emoticons/v2/196892/static/light/2.0',
                          url_4x:
                            'https://static-cdn.jtvnw.net/emoticons/v2/196892/static/light/3.0',
                        },
                        format: ['static'],
                        scale: ['1.0', '2.0', '3.0'],
                        theme_mode: ['light', 'dark'],
                      },
                    ],
                    template:
                      'https://static-cdn.jtvnw.net/emoticons/v2/{{id}}/{{format}}/{{theme_mode}}/{{scale}}',
                  },
                },
              },
            },
          },
        },
        '401': {
          description:
            '* The Authorization header is required and must specify a valid app access token or user access token.\n* The OAuth token is not valid.\n* The ID in the Client-Id header must match the Client ID in the OAuth token.',
        },
      },
      security: [{ twitch_auth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/emotes/set',
    describeRoute({
      summary: 'Gets emotes for one or more specified emote sets.',
      description:
        'Gets emotes for one or more specified emote sets.\n\nAn emote set groups emotes that have a similar context. For example, Twitch places all the subscriber emotes that a broadcaster uploads for their channel in the same emote set.\n\n[Learn More](https://dev.twitch.tv/docs/irc/emotes)\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      tags: ['Chat'],
      externalDocs: {
        description: 'Get Emote Sets',
        url: 'https://dev.twitch.tv/docs/api/reference#get-emote-sets',
      },
      operationId: 'get-emote-sets',
      responses: {
        '200': {
          description: 'Successfully retrieved the emotes for the specified emote sets.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetEmoteSetsResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nGets the emotes for the TwitchDev subscriber emote set.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/chat/emotes/set?emote_set_id=301590448' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```\n\n```bash\n# Twitch CLI example that gets the emotes for the specified emote set.\n\ntwitch api get /chat/emotes/set -q emote_set_id=301590448\n```",
                  value: {
                    data: [
                      {
                        id: '304456832',
                        name: 'twitchdevPitchfork',
                        images: {
                          url_1x:
                            'https://static-cdn.jtvnw.net/emoticons/v2/304456832/static/light/1.0',
                          url_2x:
                            'https://static-cdn.jtvnw.net/emoticons/v2/304456832/static/light/2.0',
                          url_4x:
                            'https://static-cdn.jtvnw.net/emoticons/v2/304456832/static/light/3.0',
                        },
                        emote_type: 'subscriptions',
                        emote_set_id: '301590448',
                        owner_id: '141981764',
                        format: ['static'],
                        scale: ['1.0', '2.0', '3.0'],
                        theme_mode: ['light', 'dark'],
                      },
                    ],
                    template:
                      'https://static-cdn.jtvnw.net/emoticons/v2/{{id}}/{{format}}/{{theme_mode}}/{{scale}}',
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            '* The _emote\\_set\\_id_ query parameter is required.\n* The number of _emote\\_set\\_id_ query parameters exceeds the maximum allowed.',
        },
        '401': {
          description:
            '* The Authorization header is required and must specify a valid app access token or user access token.\n* The OAuth token is not valid.\n* The ID in the Client-Id header must match the Client ID in the OAuth token.',
        },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          emote_set_id: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/badges',
    describeRoute({
      summary: 'Gets the broadcaster’s list of custom chat badges.',
      description:
        'Gets the broadcaster’s list of custom chat badges. The list is empty if the broadcaster hasn’t created custom chat badges. For information about custom badges, see [subscriber badges](https://help.twitch.tv/s/article/subscriber-badge-guide) and [Bits badges](https://help.twitch.tv/s/article/custom-bit-badges-guide).\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      tags: ['Chat'],
      externalDocs: {
        description: 'Get Channel Chat Badges',
        url: 'https://dev.twitch.tv/docs/api/reference#get-channel-chat-badges',
      },
      operationId: 'get-channel-chat-badges',
      responses: {
        '200': {
          description: 'Successfully retrieved the broadcaster’s custom chat badges.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetChannelChatBadgesResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nGet the list of custom chat badges that the BlueLava Twitch channel created.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/chat/badges?broadcaster_id=135093069' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        set_id: 'bits',
                        versions: [
                          {
                            id: '1',
                            image_url_1x:
                              'https://static-cdn.jtvnw.net/badges/v1/743a0f3b-84b3-450b-96a0-503d7f4a9764/1',
                            image_url_2x:
                              'https://static-cdn.jtvnw.net/badges/v1/743a0f3b-84b3-450b-96a0-503d7f4a9764/2',
                            image_url_4x:
                              'https://static-cdn.jtvnw.net/badges/v1/743a0f3b-84b3-450b-96a0-503d7f4a9764/3',
                            title: 'cheer 1',
                            description: 'cheer 1',
                            click_action: 'visit_url',
                            click_url: 'https://bits.twitch.tv',
                          },
                        ],
                      },
                      {
                        set_id: 'subscriber',
                        versions: [
                          {
                            id: '0',
                            image_url_1x:
                              'https://static-cdn.jtvnw.net/badges/v1/eb4a8a4c-eacd-4f5e-b9f2-394348310442/1',
                            image_url_2x:
                              'https://static-cdn.jtvnw.net/badges/v1/eb4a8a4c-eacd-4f5e-b9f2-394348310442/2',
                            image_url_4x:
                              'https://static-cdn.jtvnw.net/badges/v1/eb4a8a4c-eacd-4f5e-b9f2-394348310442/3',
                            title: 'Subscriber',
                            description: 'Subscriber',
                            click_action: 'subscribe_to_channel',
                            click_url: null,
                          },
                        ],
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': { description: '* The _broadcaster\\_id_ query parameter is required.' },
        '401': {
          description:
            '* The Authorization header is required and must specify a valid app access token or user access token.\n* The OAuth token is not valid.\n* The ID in the Client-Id header must match the Client ID in the OAuth token.',
        },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/badges/global',
    describeRoute({
      summary: 'Gets Twitch’s list of chat badges.',
      description:
        'Gets Twitch’s list of chat badges, which users may use in any channel’s chat room. For information about chat badges, see [Twitch Chat Badges Guide](https://help.twitch.tv/s/article/twitch-chat-badges-guide).\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).\n\n__Request Query Parameters:__\n\nNone',
      tags: ['Chat'],
      externalDocs: {
        description: 'Get Global Chat Badges',
        url: 'https://dev.twitch.tv/docs/api/reference#get-global-chat-badges',
      },
      operationId: 'get-global-chat-badges',
      responses: {
        '200': {
          description: 'Successfully retrieved the list of global chat badges.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetGlobalChatBadgesResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nGets the list of global chat badges.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/chat/badges/global' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        set_id: 'vip',
                        versions: [
                          {
                            id: '1',
                            image_url_1x:
                              'https://static-cdn.jtvnw.net/badges/v1/b817aba4-fad8-49e2-b88a-7cc744dfa6ec/1',
                            image_url_2x:
                              'https://static-cdn.jtvnw.net/badges/v1/b817aba4-fad8-49e2-b88a-7cc744dfa6ec/2',
                            image_url_4x:
                              'https://static-cdn.jtvnw.net/badges/v1/b817aba4-fad8-49e2-b88a-7cc744dfa6ec/3',
                            title: 'VIP',
                            description: 'VIP',
                            click_action: 'visit_url',
                            click_url:
                              'https://help.twitch.tv/customer/en/portal/articles/659115-twitch-chat-badges-guide',
                          },
                        ],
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
            '* The Authorization header is required and must specify a valid app access token or user access token.\n* The OAuth token is not valid.\n* The ID in the Client-Id header must match the Client ID in the OAuth token.',
        },
      },
      security: [{ twitch_auth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/settings',
    describeRoute({
      summary: 'Gets the broadcaster’s chat settings.',
      description:
        'Gets the broadcaster’s chat settings.\n\nFor an overview of chat settings, see [Chat Commands for Broadcasters and Moderators](https://help.twitch.tv/s/article/chat-commands#AllMods) and [Moderator Preferences](https://help.twitch.tv/s/article/setting-up-moderation-for-your-twitch-channel#modpreferences).\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      tags: ['Chat'],
      externalDocs: {
        description: 'Get Chat Settings',
        url: 'https://dev.twitch.tv/docs/api/reference#get-chat-settings',
      },
      operationId: 'get-chat-settings',
      responses: {
        '200': {
          description: 'Successfully retrieved the broadcaster’s chat settings.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetChatSettingsResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/chat/settings?broadcaster_id=1234' \\\n-H 'Authorization: Bearer 4a4x78f5wqvkybms7mxfist3jmzul' \\\n-H 'Client-Id: t214nt8z1rdtbj69hyarjvh5mi6fh'\n```",
                  value: {
                    data: [
                      {
                        broadcaster_id: '713936733',
                        slow_mode: false,
                        slow_mode_wait_time: null,
                        follower_mode: true,
                        follower_mode_duration: 0,
                        subscriber_mode: false,
                        emote_mode: false,
                        unique_chat_mode: false,
                        non_moderator_chat_delay: true,
                        non_moderator_chat_delay_duration: 4,
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': { description: '* The _broadcaster\\_id_ query parameter is required.' },
        '401': {
          description:
            '* The Authorization header is required and must specify a valid app access token or user access token.\n* The OAuth token is not valid.\n* The ID in the Client-Id header must match the Client ID in the OAuth token.',
        },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/chat/settings',
    describeRoute({
      summary: 'Updates the broadcaster’s chat settings.',
      description:
        'Updates the broadcaster’s chat settings.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:chat\\_settings** scope. The user ID associated with the token must match the `moderator_id` in the query parameter.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:manage:chat\\_settings** scope for the user represented by the `moderator_id` query parameter.\n\n__Request Body:__\n\nAll fields are optional. Specify only those fields that you want to update.\n\nTo set the `slow_mode_wait_time` or `follower_mode_duration` field to its default value, set the corresponding `slow_mode` or `follower_mode` field to **true** (and don’t include the `slow_mode_wait_time` or `follower_mode_duration` field).\n\nTo set the `slow_mode_wait_time`, `follower_mode_duration`, or `non_moderator_chat_delay_duration` field’s value, you must set the corresponding `slow_mode`, `follower_mode`, or `non_moderator_chat_delay` field to **true**.\n\nTo remove the `slow_mode_wait_time`, `follower_mode_duration`, or `non_moderator_chat_delay_duration` field’s value, set the corresponding `slow_mode`, `follower_mode`, or `non_moderator_chat_delay` field to **false** (and don’t include the `slow_mode_wait_time`, `follower_mode_duration`, or `non_moderator_chat_delay_duration` field).',
      tags: ['Chat'],
      externalDocs: {
        description: 'Update Chat Settings',
        url: 'https://dev.twitch.tv/docs/api/reference#update-chat-settings',
      },
      operationId: 'update-chat-settings',
      responses: {
        '200': {
          description: 'Successfully updated the broadcaster’s chat settings.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateChatSettingsResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nThis example disables `follower_mode` by setting it to false.\n\n```bash\ncurl -X PATCH 'https://api.twitch.tv/helix/chat/settings?broadcaster_id=1234&moderator_id=5678' \\\n-H 'Authorization: Bearer 4a4x78f5wqvkybms7mxfist3jmzul' \\\n-H 'Client-Id: t214nt8z1rdtbj69hyarjvh5mi6fh' \\\n-H 'Content-Type: application/json' \\\n-d '{\"follower_mode\": false}'\n```\n\nTo change a setting’s value, the request must specify the mode field and its corresponding value field. For example, to change the value of `slow_mode_wait_time`, the request must also specify `slow_mode` even if it’s already **true**.\n\n```bash\ncurl -X PATCH 'https://https://api.twitch.tv/helix/chat/settings?broadcaster_id=1234&moderator_id=5678' \\\n-H 'Authorization: Bearer 8j9yq1kpl92w96trqy7sintbsihdp' \\\n-H 'Client-Id: 0vql4f5yqu4spo6zrz1pkumcqwa9c' \\\n-H 'Content-Type: application/json' \\\n-d '{\"slow_mode\": true, \"slow_mode_wait_time\": 10}'\n```",
                  value: {
                    data: [
                      {
                        broadcaster_id: '1234',
                        moderator_id: '5678',
                        slow_mode: true,
                        slow_mode_wait_time: 10,
                        follower_mode: false,
                        follower_mode_duration: null,
                        subscriber_mode: false,
                        emote_mode: false,
                        unique_chat_mode: false,
                        non_moderator_chat_delay: false,
                        non_moderator_chat_delay_duration: null,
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
            '* The _broadcaster\\_id_ query parameter is required.\n* The _moderator\\_id_ query parameter is required.\n* If _slow\\_mode_ is **true**, the `slow_mode_wait_time` field must be set to a valid value.\n* If `follower_mode` is **true**, the `follower_mode_duration` field must be set to a valid value.\n* If `non_moderator_chat_delay` is **true**, the `non_moderator_chat_delay_duration` field must be set to a valid value.',
        },
        '401': {
          description:
            '* The ID in the _moderator\\_id_ query parameter must match the user ID in the user access token.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **moderator:manage:chat\\_settings** scope.\n* The access token is not valid.\n* The ID in the Client-Id header must match the client ID in the access token.',
        },
        '403': {
          description:
            "* The user in the _moderator\\_id_ query parameter must have moderator privileges in the broadcaster's channel.",
        },
      },
      security: [{ twitch_auth: ['moderator:manage:chat_settings'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcaster_id: Schema.String, moderator_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateChatSettingsBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/emotes/user',
    describeRoute({
      summary: 'Retrieves emotes available to the user across all channels.',
      description:
        'Retrieves emotes available to the user across all channels.\n\n__Authorization:__\n\n* Requires a user access token that includes the **user:read:emotes** scope.\n* Query parameter `user_id` must match the `user_id` in the user access token.',
      tags: ['Chat'],
      externalDocs: {
        description: 'Get User Emotes',
        url: 'https://dev.twitch.tv/docs/api/reference#get-user-emotes',
      },
      operationId: 'get-user-emotes',
      responses: {
        '200': {
          description: 'Successfully retrieved the emotes.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetUserEmotesResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/chat/emotes/user?user_id=123456' \\\n-H 'Authorization: Bearer kpvy3cjboyptmiacwr0c19hotn5s' \\\n-H 'Client-Id: hof5gwx0su6owfn0nyan9c87zr6t'\n```",
                  value: {
                    data: [
                      {
                        emote_set_id: '',
                        emote_type: 'hypetrain',
                        format: ['static'],
                        id: '304420818',
                        name: 'HypeLol',
                        owner_id: '477339272',
                        scale: ['1.0', '2.0', '3.0'],
                        theme_mode: ['light', 'dark'],
                      },
                    ],
                    template:
                      'https://static-cdn.jtvnw.net/emoticons/v2/{{id}}/{{format}}/{{theme_mode}}/{{scale}}',
                    pagination: { cursor: 'eyJiIjpudWxsLJxhIjoiIn0gf5' },
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            '* The _user\\_id_ query parameter is required.\n* The ID in the _user\\_id_ query parameter is not valid.',
        },
        '401': {
          description:
            '* The ID in _user\\_id_ must match the user ID in the user access token.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **user:read:emotes** scope.\n* The access token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
      },
      security: [{ twitch_auth: ['user:read:emotes'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          after: Schema.optionalKey(Schema.String),
          broadcaster_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/announcements',
    describeRoute({
      summary: 'Sends an announcement to the broadcaster’s chat room.',
      description:
        'Sends an announcement to the broadcaster’s chat room.\n\n**Rate Limits**: One announcement may be sent every 2 seconds.**NOTE:** When sending announcements during a Shared Chat session, behaviors differ depending on your authentication token type:\n\n* When using an _App Access Token_, announcements will only be sent to the source channel (defined by the `broadcaster_id` parameter) by default. Announcements can be sent to all channels by using the `for_source_only` parameter and setting it to `false`.\n* When using a _User Access Token_, announcements will be sent to all channels in the shared chat session, including the source channel. This behavior cannot be changed with this token type.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:announcements** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through prior authorizations, has:  \n    \n* The **moderator:manage:announcements** and **user:bot** scopes for the user represented by the `moderator_id` in the query parameter, and  \n* The **channel:bot** scope for the user represented by the `broadcaster_id` query parameter.',
      tags: ['Chat'],
      externalDocs: {
        description: 'Send Chat Announcement',
        url: 'https://dev.twitch.tv/docs/api/reference#send-chat-announcement',
      },
      operationId: 'send-chat-announcement',
      responses: {
        '204': {
          description:
            "Successfully sent the announcement.\n\n__Examples__\n\n_Request:_\n\nSends an announcement to the broadcaster’s chat room.\n\n```bash\ncurl -X POST 'https://api.twitch.tv/helix/chat/announcements?broadcaster_id=11111&moderator_id=44444' \\\n-H 'Authorization: Bearer kpvy3cjboyptmdkiacwr0c19hotn5s' \\\n-H 'Client-Id: hof5gwx0su6owfnys0nyan9c87zr6t' \\\n-H 'Content-Type: application/json' \\\n-d '{\"message\":\"Hello chat!\",\"color\":\"purple\"}'\n```\n\n_Request:_\n\nSends an announcement to the source channel only (default for app tokens).\n\n```bash\ncurl -X POST 'https://api.twitch.tv/helix/chat/announcements?broadcaster_id=11111&moderator_id=44444' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: hof5gwx0su6owfnys0nyan9c87zr6t' \\\n-H 'Content-Type: application/json' \\\n-d '{\"message\":\"Hello chat!\",\"color\":\"purple\"}'\n```",
        },
        '400': {
          description:
            "* The `message` field in the request's body is required.\n* The `message` field may not contain an empty string.\n* The string in the `message` field failed review.\n* The specified color is not valid.\n* Cannot set `for_source_only` if User Access Token is used.",
        },
        '401': {
          description:
            '* The Authorization header is required and must contain an access token.\n* The user access token is missing the **moderator:manage:announcements** scope.\n* The OAuth token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the OAuth token.\n* The sender must have authorized the app with the **moderator:manage:announcements** and **user:bot** scopes.\n* The broadcaster must have authorized the app with the **channel:bot** scope.',
        },
        '429': {
          description:
            'The sender has exceeded the number of announcements they may send to this **broadcaster\\_id** within a given window.',
        },
      },
      security: [{ twitch_auth: ['moderator:manage:announcements', 'user:bot', 'channel:bot'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcaster_id: Schema.String, moderator_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SendChatAnnouncementBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/shoutouts',
    describeRoute({
      summary: 'Sends a Shoutout to the specified broadcaster.',
      description:
        'Sends a Shoutout to the specified broadcaster. Typically, you send Shoutouts when you or one of your moderators notice another broadcaster in your chat, the other broadcaster is coming up in conversation, or after they raid your broadcast.\n\nTwitch’s Shoutout feature is a great way for you to show support for other broadcasters and help them grow. Viewers who do not follow the other broadcaster will see a pop-up Follow button in your chat that they can click to follow the other broadcaster. [Learn More](https://help.twitch.tv/s/article/shoutouts)\n\n**Rate Limits**: The broadcaster may send a Shoutout once every 2 minutes. They may send the same broadcaster a Shoutout once every 60 minutes.\n\nTo receive notifications when a Shoutout is sent or received, subscribe to the [channel.shoutout.create](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#channelshoutoutcreate) and [channel.shoutout.receive](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#channelshoutoutreceive) subscription types. The **channel.shoutout.create** event includes cooldown periods that indicate when the broadcaster may send another Shoutout without exceeding the endpoint’s rate limit.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:shoutouts** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through prior authorizations, has:  \n    \n* The **moderator:manage:shoutouts** and **user:bot** scopes for the user represented by the `moderator_id` in the query parameter, and  \n* The **channel:bot** scope for the user represented by the `broadcaster_id` query parameter.',
      tags: ['Chat'],
      externalDocs: {
        description: 'Send a Shoutout',
        url: 'https://dev.twitch.tv/docs/api/reference#send-a-shoutout',
      },
      operationId: 'send-a-shoutout',
      responses: {
        '204': {
          description:
            "Successfully sent the specified broadcaster a Shoutout.\n\n__Examples__\n\n_Request:_\n\n```bash\ncurl -X POST 'https://api.twitch.tv/helix/chat/shoutouts?from_broadcaster_id=12345&to_broadcaster_id=626262&moderator_id=98765' \\\n-H 'Authorization: Bearer kpvy3cjboyptmdkiacwr0c19hotn5s' \\\n-H 'Client-Id: hof5gwx0su6owfnys0nyan9c87zr6t'\n```",
        },
        '400': {
          description:
            '* The _from\\_broadcaster\\_id_ query parameter is required.\n* The ID in the _from\\_broadcaster\\_id_ query parameter is not valid.\n* The _to\\_broadcaster\\_id_ query parameter is required.\n* The ID in the _to\\_broadcaster\\_id_ query parameter is not valid.\n* The broadcaster may not give themselves a Shoutout.\n* The broadcaster is not streaming live or does not have one or more viewers.',
        },
        '401': {
          description:
            '* The ID in _moderator\\_id_ must match the user ID in the user access token.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **moderator:manage:shoutouts** scope.\n* The access token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
        '403': {
          description:
            "* The user in _moderator\\_id_ is not one of the broadcaster's moderators.\n* The broadcaster may not send the specified broadcaster a Shoutout.",
        },
        '429': {
          description:
            "* The broadcaster exceeded the number of Shoutouts they may send within a given window. See the endpoint's Rate Limits.\n* The broadcaster exceeded the number of Shoutouts they may send the same broadcaster within a given window. See the endpoint's Rate Limits.",
        },
      },
      security: [{ twitch_auth: ['moderator:manage:shoutouts', 'user:bot', 'channel:bot'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from_broadcaster_id: Schema.String,
          to_broadcaster_id: Schema.String,
          moderator_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/messages',
    describeRoute({
      summary: 'Sends a message to the broadcaster’s chat room.',
      description:
        'Sends a message to the broadcaster’s chat room.\n\n**NOTE:** When sending messages to a Shared Chat session, behaviors differ depending on your authentication token type:\n\n* When using an _App Access Token_, messages will only be sent to the source channel (defined by the `broadcaster_id` parameter) by default starting on May 19, 2025\\. Messages can be sent to all channels by using the `for_source_only` parameter and setting it to `false`.\n* When using a _User Access Token_, messages will be sent to all channels in the shared chat session, including the source channel. This behavior cannot be changed with this token type.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:write:chat** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has:  \n    \n* The **user:write:chat** scope and the **user:bot** scope for the user represented by the `sender_id` query parameter, and  \n* The **channel:bot** scope for the user represented by the `broadcaster_id` query parameter, unless the user represented by the `sender_id` already has moderator status.',
      tags: ['Chat'],
      externalDocs: {
        description: 'Send Chat Message',
        url: 'https://dev.twitch.tv/docs/api/reference#send-chat-message',
      },
      operationId: 'send-chat-message',
      responses: {
        '200': {
          description: 'Successfully sent the specified broadcaster a message.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SendChatMessageResponseSchema)),
              examples: {
                Example: {
                  description:
                    '_Request:_\n\n```bash\ncurl -X POST \'https://api.twitch.tv/helix/chat/messages\' \\\n-H \'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx\' \\\n-H \'Client-Id: wbmytr93xzw8zbg0p1izqyzzc5mbiz\' \\\n-H \'Content-Type: application/json\' \\\n-d \'{\n  "broadcaster_id": "12826",\n  "sender_id": "141981764",\n  "message": "Hello, world! twitchdevHype",\n  "for_source_only": true\n}\'\n```',
                  value: { data: [{ message_id: 'abc-123-def', is_sent: true }] },
                },
              },
            },
          },
        },
        '400': {
          description:
            '* The _broadcaster\\_id_ query parameter is required.\n* The ID in the _broadcaster\\_id_ query parameter is not valid.\n* The _sender\\_id_ query parameter is required.\n* The ID in the _sender\\_id_ query parameter is not valid.\n* The _text_ query parameter is required.\n* The ID in the _reply\\_parent\\_message\\_id_ query parameter is not valid.\n* Cannot set \\*for\\_source\\_only\\* if User Access Token is used.\n* The _reply\\_parent\\_message\\_id_ parameter is not supported when _pin_ is true.\n* The _for\\_source\\_only_ parameter is not supported when _pin_ is true.',
        },
        '401': {
          description:
            '* The ID in the user\\_id query parameter must match the user ID in the access token.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the user:write:chat scope.\n* Pinning requires the **moderator:manage:chat\\_messages** scope.\n* The access token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
        '403': {
          description:
            'The sender is not permitted to send chat messages to the broadcaster’s chat room.',
        },
        '422': { description: 'The message is too large.' },
        '429': { description: 'The rate limit has been exceeded.' },
      },
      security: [{ twitch_auth: ['user:write:chat', 'user:bot', 'channel:bot'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(SendChatMessageBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/pins',
    describeRoute({
      summary: 'NEW Gets the currently pinned message for the broadcaster’s chat room.',
      description:
        'NEW Gets the currently pinned message for the specified broadcaster’s chat room, including message fragments. Only one mod-pinned message can be active per channel at a time.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:chat\\_messages** or **moderator:read:chat\\_messages** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has:  \n    \n* The **moderator:manage:chat\\_messages** or **moderator:read:chat\\_messages** scope, and the **user:bot** scope for the user represented by the `moderator_id` query parameter, and  \n* The **channel:bot** scope for the user represented by the `broadcaster_id` query parameter.',
      tags: ['Chat'],
      externalDocs: {
        description: 'Get Pinned Chat Message',
        url: 'https://dev.twitch.tv/docs/api/reference#get-pinned-chat-message',
      },
      operationId: 'get-pinned-chat-message',
      responses: {
        '200': {
          description: 'Successfully retrieved pinned message(s).',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetPinnedChatMessageResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/chat/pins?broadcaster_id=197886470&moderator_id=141981764' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        message_id: 'abc-def-123-456',
                        broadcaster_id: '197886470',
                        sender_user_id: '12826',
                        sender_user_login: 'twitch',
                        sender_user_name: 'Twitch',
                        pinned_by_user_id: '141981764',
                        pinned_by_user_login: 'twitchdev',
                        pinned_by_user_name: 'TwitchDev',
                        message: {
                          text: 'Welcome! bleedPurple Type !rules',
                          fragments: [
                            {
                              type: 'text',
                              text: 'Welcome! ',
                              cheermote: null,
                              emote: null,
                              mention: null,
                            },
                            {
                              type: 'emote',
                              text: 'bleedPurple',
                              cheermote: null,
                              emote: {
                                id: '62835',
                                emote_set_id: '0',
                                owner_id: '0',
                                format: ['static'],
                              },
                              mention: null,
                            },
                            {
                              type: 'text',
                              text: ' Type !rules',
                              cheermote: null,
                              emote: null,
                              mention: null,
                            },
                          ],
                        },
                        starts_at: '2026-05-06T12:30:00Z',
                        ends_at: '2026-05-06T12:35:00Z',
                        updated_at: '2026-05-06T12:30:00Z',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': { description: 'A required query parameter is missing.' },
        '401': {
          description:
            '* The Authorization header is required and must specify a user access token or app access token.\n* The access token must include the **moderator:manage:chat\\_messages** or **moderator:read:chat\\_messages** scope.',
        },
        '403': {
          description: 'The user does not have permission to moderate the broadcaster’s chat room.',
        },
        '500': { description: 'An unexpected error occurred.' },
      },
      security: [
        {
          twitch_auth: [
            'moderator:manage:chat_messages',
            'moderator:read:chat_messages',
            'user:bot',
            'channel:bot',
          ],
        },
      ],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcaster_id: Schema.String, moderator_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/chat/pins',
    describeRoute({
      summary: 'NEW Pins a chat message to the specified broadcaster’s chat room.',
      description:
        'NEW Pins a chat message to the top of the specified broadcaster’s chat room. Only one mod-pinned message can be active per channel at a time. If a mod-pinned message already exists, it is automatically replaced.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:chat\\_messages** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has:  \n    \n* The **moderator:manage:chat\\_messages** and **user:bot** scopes for the user represented by the `moderator_id` query parameter, and  \n* The **channel:bot** scope for the user represented by the `broadcaster_id` query parameter.',
      tags: ['Chat'],
      externalDocs: {
        description: 'Pin Chat Message',
        url: 'https://dev.twitch.tv/docs/api/reference#pin-chat-message',
      },
      operationId: 'pin-chat-message',
      responses: {
        '204': {
          description:
            "Successfully pinned the message.\n\n__Examples__\n\n_Request:_\n\n```bash\ncurl -X PUT 'https://api.twitch.tv/helix/chat/pins?broadcaster_id=197886470&moderator_id=141981764&message_id=abc-def-123&duration_seconds=300' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
        },
        '400': {
          description:
            '* A required query parameter is missing or invalid.\n* The _duration\\_seconds_ value is invalid.',
        },
        '401': {
          description:
            '* The Authorization header is required and must specify a user access token or app access token.\n* The access token must include the **moderator:manage:chat\\_messages** scope.',
        },
        '403': {
          description: 'The user does not have permission to pin messages in this channel.',
        },
        '404': { description: 'The specified message was not found.' },
        '409': { description: 'The message is already pinned.' },
        '429': { description: 'The rate limit for pinning messages has been exceeded.' },
      },
      security: [{ twitch_auth: ['moderator:manage:chat_messages', 'user:bot', 'channel:bot'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          message_id: Schema.String,
          duration_seconds: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/pins',
    describeRoute({
      summary: 'NEW Unpins a pinned chat message from the broadcaster’s chat room.',
      description:
        'NEW Unpins a pinned chat message from the specified broadcaster’s chat room.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:chat\\_messages** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has:  \n    \n* The **moderator:manage:chat\\_messages** and **user:bot** scopes for the user represented by the `moderator_id` query parameter, and  \n* The **channel:bot** scope for the user represented by the `broadcaster_id` query parameter.',
      tags: ['Chat'],
      externalDocs: {
        description: 'Unpin Chat Message',
        url: 'https://dev.twitch.tv/docs/api/reference#unpin-chat-message',
      },
      operationId: 'unpin-chat-message',
      responses: {
        '204': {
          description:
            "Successfully unpinned the message.\n\n__Examples__\n\n_Request:_\n\n```bash\ncurl -X DELETE 'https://api.twitch.tv/helix/chat/pins?broadcaster_id=197886470&moderator_id=141981764&message_id=789-xyz' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
        },
        '400': { description: 'A required query parameter is missing.' },
        '401': {
          description:
            '* The Authorization header is required and must specify a user access token or app access token.\n* The access token must include the **moderator:manage:chat\\_messages** scope.',
        },
        '403': {
          description: 'The user does not have permission to unpin messages in this channel.',
        },
        '404': { description: 'The specified pinned message was not found.' },
        '429': { description: 'The rate limit for unpinning messages has been exceeded.' },
      },
      security: [{ twitch_auth: ['moderator:manage:chat_messages', 'user:bot', 'channel:bot'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          message_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/chat/pins',
    describeRoute({
      summary: 'NEW Updates the duration of a pinned chat message.',
      description:
        'NEW Updates the duration of an existing pinned chat message.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:chat\\_messages** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has:  \n    \n* The **moderator:manage:chat\\_messages** and **user:bot** scopes for the user represented by the `moderator_id` query parameter, and  \n* The **channel:bot** scope for the user represented by the `broadcaster_id` query parameter.',
      tags: ['Chat'],
      externalDocs: {
        description: 'Update Pinned Chat Message',
        url: 'https://dev.twitch.tv/docs/api/reference#update-pinned-chat-message',
      },
      operationId: 'update-pinned-chat-message',
      responses: {
        '204': {
          description:
            "Successfully updated the pinned message.\n\n__Examples__\n\n_Request:_\n\n```bash\ncurl -X PATCH 'https://api.twitch.tv/helix/chat/pins?broadcaster_id=197886470&moderator_id=141981764&message_id=789-xyz&duration_seconds=600' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
        },
        '400': {
          description:
            '* A required query parameter is missing or invalid.\n* The _duration\\_seconds_ value is invalid.',
        },
        '401': {
          description:
            '* The Authorization header is required and must specify a user access token or app access token.\n* The access token must include the **moderator:manage:chat\\_messages** scope.',
        },
        '403': {
          description:
            'The user does not have permission to update pinned messages in this channel.',
        },
        '404': { description: 'The specified pinned message was not found.' },
        '429': { description: 'The rate limit for updating pinned messages has been exceeded.' },
      },
      security: [{ twitch_auth: ['moderator:manage:chat_messages', 'user:bot', 'channel:bot'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          message_id: Schema.String,
          duration_seconds: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/color',
    describeRoute({
      summary: 'Gets the color used for the user’s name in chat.',
      description:
        'Gets the color used for the user’s name in chat.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      tags: ['Chat'],
      externalDocs: {
        description: 'Get User Chat Color',
        url: 'https://dev.twitch.tv/docs/api/reference#get-user-chat-color',
      },
      operationId: 'get-user-chat-color',
      responses: {
        '200': {
          description: 'Successfully retrieved the chat color used by the specified users.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetUserChatColorResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nGets the chat color code used by the specified users.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/chat/color?user_id=11111&user_id=44444' \\\n-H 'Authorization: Bearer kpvy3cjboyptmdkiacwr0c19hotn5s' \\\n-H 'Client-Id: hof5gwx0su6owfnys0nyan9c87zr6t'\n```",
                  value: {
                    data: [
                      {
                        user_id: '11111',
                        user_name: 'SpeedySpeedster1',
                        user_login: 'speedyspeedster1',
                        color: '#9146FF',
                      },
                      {
                        user_id: '44444',
                        user_name: 'SpeedySpeedster2',
                        user_login: 'speedyspeedster2',
                        color: '',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': { description: '* The ID in the _user\\_id_ query parameter is not valid.' },
        '401': {
          description:
            '* The Authorization header is required and must contain an app access token or user access token.\n* The OAuth token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the OAuth token.',
        },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/chat/color',
    describeRoute({
      summary: 'Updates the color used for the user’s name in chat.',
      description:
        'Updates the color used for the user’s name in chat.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:manage:chat\\_color** scope.',
      tags: ['Chat'],
      externalDocs: {
        description: 'Update User Chat Color',
        url: 'https://dev.twitch.tv/docs/api/reference#update-user-chat-color',
      },
      operationId: 'update-user-chat-color',
      responses: {
        '204': {
          description:
            "Successfully updated the user's chat color.\n\n__Examples__\n\n_Request:_\n\nUses a named color to change the color that the user uses for their name in chat.\n\n```bash\ncurl -X PUT 'https://api.twitch.tv/helix/chat/color?user_id=123&color=blue' \\\n-H 'Authorization: Bearer kpvy3cjboyptmdkiacwr0c19hotn5s' \\\n-H 'Client-Id: hof5gwx0su6owfnys0nyan9c87zr6t'\n```\n\nUses a color Hex code to change the color that the user uses for their name in chat.\n\n```bash\ncurl -X PUT 'https://api.twitch.tv/helix/chat/color?user_id=123&color=%239146FF' \\\n-H 'Authorization: Bearer kpvy3cjboyptmdkiacwr0c19hotn5s' \\\n-H 'Client-Id: hof5gwx0su6owfnys0nyan9c87zr6t'\n```",
        },
        '400': {
          description:
            '* The ID in the _user\\_id_ query parameter is not valid.\n* The _color_ query parameter is required.\n* The named color in the _color_ query parameter is not valid.\n* To specify a Hex color code, the user must be a Turbo or Prime user.',
        },
        '401': {
          description:
            '* The Authorization header is required and must contain a user access token.\n* The user access token must include the **user:manage:chat\\_color** scope.\n* The OAuth token is not valid.\n* The ID in the _user\\_id_ query parameter must match the user ID in the access token.\n* The client ID specified in the Client-Id header does not match the client ID specified in the OAuth token.',
        },
      },
      security: [{ twitch_auth: ['user:manage:chat_color'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          color: Schema.Literals([
            'blue',
            'blue_violet',
            'cadet_blue',
            'chocolate',
            'coral',
            'dodger_blue',
            'firebrick',
            'golden_rod',
            'green',
            'hot_pink',
            'orange_red',
            'red',
            'sea_green',
            'spring_green',
            'yellow_green',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

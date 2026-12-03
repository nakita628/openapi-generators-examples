import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  StartCommercialBodySchema,
  StartCommercialResponseSchema,
  GetAdScheduleResponseSchema,
  SnoozeNextAdResponseSchema,
  GetChannelInformationResponseSchema,
  ModifyChannelInformationBodySchema,
  GetChannelEditorsResponseSchema,
  GetFollowedChannelsResponseSchema,
  GetChannelFollowersResponseSchema,
  GetVIPsResponseSchema,
} from '../components'

export const channelsHandler = new Hono()
  .post(
    '/channels/commercial',
    describeRoute({
      summary: 'Starts a commercial on the specified channel.',
      description:
        'Starts a commercial on the specified channel.\n\n**NOTE**: Only partners and affiliates may run commercials and they must be streaming live at the time.\n\n**NOTE**: Only the broadcaster may start a commercial; the broadcaster’s editors and moderators may not start commercials on behalf of the broadcaster.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:edit:commercial** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **channel:edit:commercial** scope for the user represented by the `broadcaster_id` query parameter.',
      tags: ['Ads'],
      externalDocs: {
        description: 'Start Commercial',
        url: 'https://dev.twitch.tv/docs/api/reference#start-commercial',
      },
      operationId: 'start-commercial',
      responses: {
        '200': {
          description: 'Successfully started the commercial.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StartCommercialResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nThis request starts a commercial.\n\n```bash\ncurl -X POST 'https://api.twitch.tv/helix/channels/commercial' \\\n-H 'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx' \\\n-H 'Client-Id: wbmytr93xzw8zbg0p1izqyzzc5mbiz' \\\n-H 'Content-Type: application/json' \\\n--data-raw '{\n  \"broadcaster_id\": \"141981764\",\n  \"length\": 60\n}'\n```",
                  value: { data: [{ length: 60, message: '', retry_after: 480 }] },
                },
              },
            },
          },
        },
        '400': {
          description:
            '* The _broadcaster\\_id_ query parameter is required.\n* The _length_ query parameter is required.\n* The ID in _broadcaster\\_id_ is not valid.\n* To start a commercial, the broadcaster must be streaming live.\n* The broadcaster may not run another commercial until the cooldown period expires. The `retry_after` field in the previous start commercial response specifies the amount of time the broadcaster must wait between running commercials.',
        },
        '401': {
          description:
            '* The ID in `broadcaster_id` must match the user ID found in the request’s OAuth token.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **channel:edit:commercial** scope.\n* The OAuth token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the OAuth token.',
        },
        '404': { description: '* The ID in `broadcaster_id` was not found.' },
        '429': {
          description:
            '* The broadcaster may not run another commercial until the cooldown period expires. The `retry_after` field in the previous start commercial response specifies the amount of time the broadcaster must wait between running commercials.',
        },
      },
      security: [{ twitch_auth: ['channel:edit:commercial'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(StartCommercialBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/ads',
    describeRoute({
      summary: 'Returns ad schedule related information.',
      description:
        'This endpoint returns ad schedule related information, including snooze, when the last ad was run, when the next ad is scheduled, and if the channel is currently in pre-roll free time. Note that a new ad cannot be run until 8 minutes after running a previous ad.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:ads** scope. The user ID associated with the token must match the `broadcaster_id` in the query parameter.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **channel:read:ads** scope for the user represented by the `broadcaster_id` query parameter.',
      tags: ['Ads'],
      externalDocs: {
        description: 'Get Ad Schedule',
        url: 'https://dev.twitch.tv/docs/api/reference#get-ad-schedule',
      },
      operationId: 'get-ad-schedule',
      responses: {
        '200': {
          description: 'Returns the ad schedule information for the channel.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetAdScheduleResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nRetrieves the ad schedule for the TwitchDev channel.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/channels/ads?broadcaster_id=141981764' \\\n-H 'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx' \\\n-H 'Client-Id: wbmytr93xzw8zbg0p1izqyzzc5mbiz'\n```",
                  value: {
                    data: [
                      {
                        next_ad_at: '2023-08-01T23:08:18+00:00',
                        last_ad_at: '2023-08-01T23:08:18+00:00',
                        duration: '60',
                        preroll_free_time: '90',
                        snooze_count: '1',
                        snooze_refresh_at: '2023-08-01T23:08:18+00:00',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': { description: 'The broadcaster ID is not valid.' },
        '500': {
          description:
            'An internal server error occurred. Please report this issue on [our issue tracker](https://github.com/twitchdev/issues/).',
        },
      },
      security: [{ twitch_auth: ['channel:read:ads'] }],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/ads/schedule/snooze',
    describeRoute({
      summary: 'Pushes back the timestamp of the upcoming automatic mid-roll ad by 5 minutes.',
      description:
        'If available, pushes back the timestamp of the upcoming automatic mid-roll ad by 5 minutes. This endpoint duplicates the snooze functionality in the creator dashboard’s Ads Manager.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:ads** scope. The user ID associated with the token must match the `broadcaster_id` in the query parameter.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **channel:manage:ads** scope for the user represented by the `broadcaster_id` query parameter.',
      tags: ['Ads'],
      externalDocs: {
        description: 'Snooze Next Ad',
        url: 'https://dev.twitch.tv/docs/api/reference#snooze-next-ad',
      },
      operationId: 'snooze-next-ad',
      responses: {
        '200': {
          description:
            'User’s next ad is successfully snoozed. Their _snooze\\_count_ is decremented and _snooze\\_refresh\\_time_ and _next\\_ad\\_at_ are both updated.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SnoozeNextAdResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nSnooze the next ad.\n\n```bash\ncurl -X POST 'https://api.twitch.tv/helix/channels/ads/schedule/snooze?broadcaster_id=123' \\\n-H 'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx' \\\n-H 'Client-Id: wbmytr93xzw8zbg0p1izqyzzc5mbiz'\n```",
                  value: {
                    data: [
                      {
                        snooze_count: '1',
                        snooze_refresh_at: '2023-08-01T23:08:18+00:00',
                        next_ad_at: '2023-08-01T23:08:18+00:00',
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
            '* The channel is not currently live.\n* The broadcaster ID is not valid.\n* Channel does not have an upcoming scheduled ad break.',
        },
        '429': { description: 'Channel has no snoozes left.' },
        '500': {
          description:
            'An internal server error occurred. Please report this issue on [our issue tracker](https://github.com/twitchdev/issues/).',
        },
      },
      security: [{ twitch_auth: ['channel:manage:ads'] }],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels',
    describeRoute({
      summary: 'Gets information about one or more channels.',
      description:
        'Gets information about one or more channels.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      tags: ['Channels'],
      externalDocs: {
        description: 'Get Channel Information',
        url: 'https://dev.twitch.tv/docs/api/reference#get-channel-information',
      },
      operationId: 'get-channel-information',
      responses: {
        '200': {
          description: 'Successfully retrieved the list of channels.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetChannelInformationResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nGets information about the TwitchDev channel.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/channels?broadcaster_id=141981764' \\\n-H 'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx' \\\n-H 'Client-Id: wbmytr93xzw8zbg0p1izqyzzc5mbiz'\n```",
                  value: {
                    data: [
                      {
                        broadcaster_id: '141981764',
                        broadcaster_login: 'twitchdev',
                        broadcaster_name: 'TwitchDev',
                        broadcaster_language: 'en',
                        game_id: '509670',
                        game_name: 'Science & Technology',
                        title: 'TwitchDev Monthly Update // May 6, 2021',
                        delay: 0,
                        tags: ['DevsInTheKnow'],
                        content_classification_labels: [
                          'Gambling',
                          'DrugsIntoxication',
                          'MatureGame',
                        ],
                        is_branded_content: false,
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
            '* The _broadcaster\\_id_ query parameter is required.\n* The broadcaster ID is not valid.\n* The number of _broadcaster\\_id_ query parameters exceeds the maximum allowed.',
        },
        '401': {
          description:
            '* The Authorization header is required and must specify an app access token or user access token.\n* The OAuth token is not valid.\n* The ID in the Client-Id header must match the Client ID in the OAuth token.',
        },
        '429': {
          description:
            '* The application exceeded the number of calls it may make per minute. For details, see [Rate Limits](https://dev.twitch.tv/docs/api/guide#twitch-rate-limits).',
        },
        '500': {
          description:
            'An internal server error occurred. Please report this issue on [our issue tracker](https://github.com/twitchdev/issues/).',
        },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.Unknown.pipe(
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
  .patch(
    '/channels',
    describeRoute({
      summary: 'Updates a channel’s properties.',
      description:
        'Updates a channel’s properties.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:broadcast** scope.\n\n__Request Body:__\n\nAll fields are optional, but you must specify at least one field.',
      tags: ['Channels'],
      externalDocs: {
        description: 'Modify Channel Information',
        url: 'https://dev.twitch.tv/docs/api/reference#modify-channel-information',
      },
      operationId: 'modify-channel-information',
      responses: {
        '204': {
          description:
            'Successfully updated the channel’s properties.\n\n__Examples__\n\n_Request:_\n\n```bash\ncurl -X PATCH \'https://api.twitch.tv/helix/channels?broadcaster_id=41245072\' \\\n-H \'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx\' \\\n-H \'Client-Id: wbmytr93xzw8zbg0p1izqyzzc5mbiz\' \\\n-H \'Content-Type: application/json\' \\\n--data-raw \'{"game_id":"33214", "title":"there are helicopters in the game? REASON TO PLAY FORTNITE found", "broadcaster_language":"en", "tags":["LevelingUp"]}\'\n```\n\nSet CCLs for a Channel\n\n```bash\ncurl -X PATCH\n\'https://api.twitch.tv/helix/channels?broadcaster_id=41245072\' \\\n-H \'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx\' \\\n-H \'Client-Id: wbmytr93xzw8zbg0p1izqyzzc5mbiz\' \\\n-H \'Content-Type: application/json\' \\\n--data-raw \'{ \n    "game_id": "SomeGameID",\n    "content_classification_labels": [\n       {"id": "Gambling", "is_enabled": true}, \n       {"id": "DrugsIntoxication", "is_enabled": false}  \n     ],\n    "is_branded_content": true\n}\'\n```',
        },
        '400': {
          description:
            "* The _broadcaster\\_id_ query parameter is required.\n* The request must update at least one property.\n* The `title` field may not contain an empty string.\n* The ID in `game_id` is not valid.\n* To update the `delay` field, the broadcaster must have partner status.\n* The list in the `tags` field exceeds the maximum number of tags allowed.\n* A tag in the `tags` field exceeds the maximum length allowed.\n* A tag in the `tags` field is empty.\n* A tag in the `tags` field contains special characters or spaces.\n* One or more tags in the `tags` field failed AutoMod review.\n* Game restricted for user's age and region\n* Title exceeds the 140 character limit.",
        },
        '401': {
          description:
            '* User requests CCL for a channel they don’t own\n* The ID in _broadcaster\\_id_ must match the user ID found in the OAuth token.\n* The Authorization header is required and must specify a user access token.\n* The OAuth token must include the **channel:manage:broadcast** scope.\n* The OAuth token is not valid.\n* The ID in the Client-Id header must match the Client ID in the OAuth token.',
        },
        '403': {
          description:
            '* User requested gaming CCLs to be added to their channel\n* Unallowed CCLs declared for underaged authorized user in a restricted country',
        },
        '409': { description: 'User set the Branded Content flag too frequently' },
        '500': { description: '' },
      },
      security: [{ twitch_auth: ['channel:manage:broadcast'] }],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ModifyChannelInformationBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/editors',
    describeRoute({
      summary: 'Gets the broadcaster’s list editors.',
      description:
        'Gets the broadcaster’s list editors.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:editors** scope.',
      tags: ['Channels'],
      externalDocs: {
        description: 'Get Channel Editors',
        url: 'https://dev.twitch.tv/docs/api/reference#get-channel-editors',
      },
      operationId: 'get-channel-editors',
      responses: {
        '200': {
          description: "Successfully retrieved the broadcaster's list of editors.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetChannelEditorsResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nGets the list of editors for TwitchDev.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/channels/editors?broadcaster_id=141981764' \\\n-H 'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx' \\\n-H 'Client-Id: wbmytr93xzw8zbg0p1izqyzzc5mbiz' \\\n```",
                  value: {
                    data: [
                      {
                        user_id: '182891647',
                        user_name: 'mauerbac',
                        created_at: '2019-02-15T21:19:50.380833Z',
                      },
                      {
                        user_id: '135093069',
                        user_name: 'BlueLava',
                        created_at: '2018-03-07T16:28:29.872937Z',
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
            '* The ID in the _broadcaster\\_id_ query parameter must match the user ID found in the OAuth token.\n* The Authorization header is required and must specify a user access token.\n* The OAuth token must include the **channel:read:editors** scope.\n* The OAuth token is not valid.\n* The ID in the Client-Id header must match the Client ID in the OAuth token.',
        },
      },
      security: [{ twitch_auth: ['channel:read:editors'] }],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/followed',
    describeRoute({
      summary:
        'Gets a list of broadcasters that the specified user follows. You can also use this endpoint to see whether a user follows a specific broadcaster.',
      description:
        'Gets a list of broadcasters that the specified user follows. You can also use this endpoint to see whether a user follows a specific broadcaster.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:read:follows** scope.',
      tags: ['Channels'],
      externalDocs: {
        description: 'Get Followed Channels',
        url: 'https://dev.twitch.tv/docs/api/reference#get-followed-channels',
      },
      operationId: 'get-followed-channels',
      responses: {
        '200': {
          description: "Successfully retrieved the broadcaster's list of followers.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetFollowedChannelsResponseSchema)),
              examples: {
                'Example 1': {
                  description:
                    "_Request:_\n\nGets the list of broadcasters that the specified user follows.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/channels/followed?user_id=123456' \\\n-H 'Authorization: Bearer kpvy3cjboyptmiacwr0c19hotn5s' \\\n-H 'Client-Id: hof5gwx0su6owfn0nyan9c87zr6t'\n```",
                  value: {
                    total: 8,
                    data: [
                      {
                        broadcaster_id: '11111',
                        broadcaster_login: 'userloginname',
                        broadcaster_name: 'UserDisplayName',
                        followed_at: '2022-05-24T22:22:08Z',
                      },
                    ],
                    pagination: { cursor: 'eyJiIjpudWxsLCJhIjp7Ik9mZnNldCI6NX19' },
                  },
                },
                'Example 2': {
                  description:
                    "The `data` field is not an empty array, which means that the user does follow the specified broadcaster.\n\n_Request:_\n\nChecks whether the specified user follows the specified broadcaster.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/channels/followed?user_id=123456&broadcaster_id=654321' \\\n-H 'Authorization: Bearer kpvy3cjboyptmiacwr0c19hotn5s' \\\n-H 'Client-Id: hof5gwx0su6owfn0nyan9c87zr6t'\n```",
                  value: {
                    total: 8,
                    data: [
                      {
                        broadcaster_id: '654321',
                        broadcaster_login: 'basketweaver101',
                        broadcaster_name: 'BasketWeaver101',
                        followed_at: '2022-05-24T22:22:08Z',
                      },
                    ],
                    pagination: {},
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            'Possible reasons:  \n  \n* The _user\\_id_ query parameter is required.\n* The _broadcaster\\_id_ query parameter is not valid.\n* The _user\\_id_ query parameter is required.',
        },
        '401': {
          description:
            'Possible reasons:  \n  \n* The ID in the _user\\_id_ query parameter must match the user ID in the access token.\n* The Authorization header is required and must contain a user access token.\n* The user access token is missing the **user:read:follows** scope.\n* The OAuth token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the OAuth token.',
        },
      },
      security: [{ twitch_auth: ['user:read:follows'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          broadcaster_id: Schema.optionalKey(Schema.String),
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
    '/channels/followers',
    describeRoute({
      summary:
        'Gets a list of users that follow the specified broadcaster. You can also use this endpoint to see whether a specific user follows the broadcaster.',
      description:
        'Gets a list of users that follow the specified broadcaster. You can also use this endpoint to see whether a specific user follows the broadcaster.\n\n__Authorization:__\n\n* Requires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:read:followers** scope.\n* The ID in the broadcaster\\_id query parameter must match the user ID in the access token or the user ID in the access token must be a moderator for the specified broadcaster.\n\nThis endpoint will return specific follower information only if both of the above are true. If a scope is not provided or the user isn’t the broadcaster or a moderator for the specified channel, only the total follower count will be included in the response.',
      tags: ['Channels'],
      externalDocs: {
        description: 'Get Channel Followers',
        url: 'https://dev.twitch.tv/docs/api/reference#get-channel-followers',
      },
      operationId: 'get-channel-followers',
      responses: {
        '200': {
          description: 'Successfully retrieved the broadcaster’s list of followers.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetChannelFollowersResponseSchema)),
              examples: {
                'Example 1': {
                  description:
                    "_Request:_\n\nGets the list of users that follow the specified broadcaster.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/channels/followers?broadcaster_id=123456' \\\n-H 'Authorization: Bearer kpvy3cjboyptmiacwr0c19hotn5s' \\\n-H 'Client-Id: hof5gwx0su6owfn0nyan9c87zr6t'\n```",
                  value: {
                    total: 8,
                    data: [
                      {
                        user_id: '11111',
                        user_name: 'UserDisplayName',
                        user_login: 'userloginname',
                        followed_at: '2022-05-24T22:22:08Z',
                      },
                    ],
                    pagination: { cursor: 'eyJiIjpudWxsLCJhIjp7Ik9mZnNldCI6NX19' },
                  },
                },
                'Example 2': {
                  description:
                    "The `data` field is an empty array, which means the user doesn’t follow the specified broadcaster.\n\n_Request:_\n\nChecks whether the specified user follows the specified broadcaster.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/channels/followers?broadcaster_id=123456&user_id=654321' \\\n-H 'Authorization: Bearer kpvy3cjboyptmiacwr0c19hotn5s' \\\n-H 'Client-Id: hof5gwx0su6owfn0nyan9c87zr6t'\n```",
                  value: { total: 8, data: [], pagination: {} },
                },
              },
            },
          },
        },
        '400': {
          description:
            'Possible reasons:  \n  \n* The _broadcaster\\_id_ query parameter is required.\n* The _broadcaster\\_id_ query parameter is not valid.',
        },
        '401': {
          description:
            'Possible reasons:  \n  \n* The ID in the _broadcaster\\_id_ query parameter must match the user ID in the access token or the user must be a moderator for the specified broadcaster.\n* The Authorization header is required and must contain a user access token.\n* The user access token is missing the **moderator:read:followers** scope.\n* The OAuth token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the OAuth token.\n* The _user\\_id_ parameter was specified but either the user access token is missing the **moderator:read:followers** scope or the user is not the broadcaster or moderator for the specified channel',
        },
      },
      security: [{ twitch_auth: ['moderator:read:followers'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.optionalKey(Schema.String),
          broadcaster_id: Schema.String,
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
    '/channels/vips',
    describeRoute({
      summary: 'Gets a list of the broadcaster’s VIPs.',
      description:
        'Gets a list of the broadcaster’s VIPs.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:vips** scope. If your app also adds and removes VIP status, you can use the **channel:manage:vips** scope instead.',
      tags: ['Moderation'],
      externalDocs: {
        description: 'Get VIPs',
        url: 'https://dev.twitch.tv/docs/api/reference#get-vips',
      },
      operationId: 'get-vips',
      responses: {
        '200': {
          description: 'Successfully retrieved the broadcaster’s list of VIPs.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetVIPsResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nGets a list of the broadcaster’s VIPs\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/channels/vips?broadcaster_id=123' \\\n-H 'Authorization: Bearer kpvy3cjboyptmdkiacwr0c19hotn5s' \\\n-H 'Client-Id: hof5gwx0su6owfnys0nyan9c87zr6t'\n```\n\nGets a filtered list of the broadcaster’s VIPs. The list in the response contains only those users that are VIPs.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/channels/vips?broadcaster_id=123&user_id=456&user_id=678' \\\n-H 'Authorization: Bearer kpvy3cjboyptmdkiacwr0c19hotn5s' \\\n-H 'Client-Id: hof5gwx0su6owfnys0nyan9c87zr6t'\n```",
                  value: {
                    data: [
                      {
                        user_id: '11111',
                        user_name: 'UserDisplayName',
                        user_login: 'userloginname',
                      },
                    ],
                    pagination: { cursor: 'eyJiIjpudWxsLCJhIjp7Ik9mZnNldCI6NX19' },
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            '* The _broadcaster\\_id_ query parameter is required.\n* The ID in the _user\\_id_ query parameter is not valid.\n* The number of _user\\_id_ query parameters exceeds the maximum allowed.',
        },
        '401': {
          description:
            '* The Authorization header is required and must contain a user access token.\n* The user access token must include the **channel:read:vips** or **channel:manage:vips** scope.\n* The OAuth token is not valid.\n* The ID in the _broadcaster\\_id_ query parameter must match the user ID in the access token.\n* The client ID specified in the Client-Id header does not match the client ID specified in the OAuth token.',
        },
      },
      security: [{ twitch_auth: ['channel:read:vips', 'channel:manage:vips'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          broadcaster_id: Schema.String,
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
  .post(
    '/channels/vips',
    describeRoute({
      summary: 'Adds the specified user as a VIP in the broadcaster’s channel.',
      description:
        'Adds the specified user as a VIP in the broadcaster’s channel.\n\n**Rate Limits**: The broadcaster may add a maximum of 10 VIPs within a 10-second window.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:vips** scope.',
      tags: ['Moderation'],
      externalDocs: {
        description: 'Add Channel VIP',
        url: 'https://dev.twitch.tv/docs/api/reference#add-channel-vip',
      },
      operationId: 'add-channel-vip',
      responses: {
        '204': {
          description:
            "Successfully added the VIP.\n\n__Examples__\n\n_Request:_\n\nAdds a VIP to the broadcaster’s chat room.\n\n```bash\ncurl -X POST 'https://api.twitch.tv/helix/channels/vips?broadcaster_id=123&user_id=456' \\\n-H 'Authorization: Bearer kpvy3cjboyptmdkiacwr0c19hotn5s' \\\n-H 'Client-Id: hof5gwx0su6owfnys0nyan9c87zr6t'\n```",
        },
        '400': {
          description:
            "* The user in the _user\\_id_ query parameter is blocked from the broadcaster's channel.\n* The ID in the _broadcaster\\_id_ query parameter is not valid.\n* The ID in the _user\\_id_ query parameter is not valid.",
        },
        '401': {
          description:
            '* The Authorization header is required and must contain a user access token.\n* The user access token must include the **channel:manage:vips** scope.\n* The OAuth token is not valid.\n* The ID in the _broadcaster\\_id_ query parameter must match the user ID in the access token.\n* The client ID specified in the Client-Id header does not match the client ID specified in the OAuth token.',
        },
        '404': {
          description:
            '* The ID in _broadcaster\\_id_ was not found.\n* The ID in _user\\_id_ was not found.',
        },
        '409': {
          description:
            'The broadcaster doesn’t have available VIP slots. [Read More](https://help.twitch.tv/s/article/Managing-Roles-for-your-Channel?language=en%5FUS#types)',
        },
        '422': {
          description:
            '* The user in _user\\_id_ is a moderator. To make them a VIP, you must first remove them as a moderator (see [Remove Channel Moderator](https://dev.twitch.tv/docs/api/reference#remove-channel-moderator)).\n* The user in the _user\\_id_ query parameter is already a VIP.',
        },
        '425': {
          description:
            'The broadcaster must complete the Build a Community requirement before they may assign VIPs.',
        },
        '429': {
          description:
            'The broadcaster exceeded the number of VIP that they may add within a 10-second window. See Rate Limits for this endpoint above.',
        },
      },
      security: [{ twitch_auth: ['channel:manage:vips'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_id: Schema.String, broadcaster_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/vips',
    describeRoute({
      summary: 'Removes the specified user as a VIP in the broadcaster’s channel.',
      description:
        'Removes the specified user as a VIP in the broadcaster’s channel.\n\nIf the broadcaster is removing the user’s VIP status, the ID in the _broadcaster\\_id_ query parameter must match the user ID in the access token; otherwise, if the user is removing their VIP status themselves, the ID in the _user\\_id_ query parameter must match the user ID in the access token.\n\n**Rate Limits**: The broadcaster may remove a maximum of 10 VIPs within a 10-second window.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:vips** scope.',
      tags: ['Moderation'],
      externalDocs: {
        description: 'Remove Channel VIP',
        url: 'https://dev.twitch.tv/docs/api/reference#remove-channel-vip',
      },
      operationId: 'remove-channel-vip',
      responses: {
        '204': {
          description:
            "Successfully removed the VIP status from the user.\n\n__Examples__\n\n_Request:_\n\nRemoves the VIP user from the broadcaster’s channel.\n\n```bash\ncurl -X DELETE 'https://api.twitch.tv/helix/channels/vips?broadcaster_id=123&user_id=456' \\\n-H 'Authorization: Bearer kpvy3cjboyptmdkiacwr0c19hotn5s' \\\n-H 'Client-Id: hof5gwx0su6owfnys0nyan9c87zr6t'\n```",
        },
        '400': {
          description:
            '* The ID in _broadcaster\\_id_ is not valid.\n* The ID in _user\\_id_ is not valid.',
        },
        '401': {
          description:
            '* The Authorization header is required and must contain a user access token.\n* The user access token must include the **channel:manage:vips** scope.\n* The OAuth token is not valid.\n* The ID in the _broadcaster\\_id_ query parameter must match the user ID in the access token, unless the user ID in the access token is removing themselves as a VIP.\n* The client ID specified in the Client-Id header does not match the client ID specified in the OAuth token.',
        },
        '403': {
          description:
            "* The user in _broadcaster\\_id_ doesn't have permission to remove the user's VIP status.",
        },
        '404': {
          description:
            '* The ID in _broadcaster\\_id_ was not found.\n* The ID in _user\\_id_ was not found.',
        },
        '422': {
          description: "* The user in _user\\_id_ is not a VIP in the broadcaster's channel.",
        },
        '429': {
          description:
            'The broadcaster exceeded the number of VIPs that they may remove within a 10-second window. See Rate Limits for this endpoint above.',
        },
      },
      security: [{ twitch_auth: ['channel:manage:vips'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_id: Schema.String, broadcaster_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

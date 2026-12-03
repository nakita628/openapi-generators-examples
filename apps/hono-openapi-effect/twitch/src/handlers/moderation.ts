import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  CheckAutoModStatusBodySchema,
  CheckAutoModStatusResponseSchema,
  ManageHeldAutoModMessagesBodySchema,
  GetAutoModSettingsResponseSchema,
  UpdateAutoModSettingsBodySchema,
  UpdateAutoModSettingsResponseSchema,
  GetBannedUsersResponseSchema,
  BanUserBodySchema,
  BanUserResponseSchema,
  GetUnbanRequestsResponseSchema,
  ResolveUnbanRequestsResponseSchema,
  GetBlockedTermsResponseSchema,
  AddBlockedTermBodySchema,
  AddBlockedTermResponseSchema,
  GetModeratedChannelsResponseSchema,
  GetModeratorsResponseSchema,
  UpdateShieldModeStatusBodySchema,
  UpdateShieldModeStatusResponseSchema,
  GetShieldModeStatusResponseSchema,
  WarnChatUserBodySchema,
  WarnChatUserResponseSchema,
  AddSuspiciousStatusToChatUserBodySchema,
  AddSuspiciousStatusToChatUserResponseSchema,
  RemoveSuspiciousStatusFromChatUserResponseSchema,
} from '../components'

export const moderationHandler = new Hono()
  .post(
    '/moderation/enforcements/status',
    describeRoute({
      summary: 'Checks whether AutoMod would flag the specified message for review.',
      description:
        'Checks whether AutoMod would flag the specified message for review.\n\nAutoMod is a moderation tool that holds inappropriate or harassing chat messages for moderators to review. Moderators approve or deny the messages that AutoMod flags; only approved messages are released to chat. AutoMod detects misspellings and evasive language automatically. For information about AutoMod, see [How to Use AutoMod](https://help.twitch.tv/s/article/how-to-use-automod).\n\n**Rate Limits**: Rates are limited per channel based on the account type rather than per access token.\n\n| Account type | Limit per minute | Limit per hour |\n| - | - | - |\n| Normal | 5 | 50 |\n| Affiliate | 10 | 100 |\n| Partner | 30 | 300 |\n\n\nThe above limits are in addition to the standard [Twitch API rate limits](https://dev.twitch.tv/docs/api/guide#twitch-rate-limits). The rate limit headers in the response represent the Twitch rate limits and not the above limits.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderation:read** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderation:read** scope for the user represented by the `broadcaster_id` query parameter.',
      tags: ['Moderation'],
      externalDocs: {
        description: 'Check AutoMod Status',
        url: 'https://dev.twitch.tv/docs/api/reference#check-automod-status',
      },
      operationId: 'check-automod-status',
      responses: {
        '200': {
          description: 'Successfully checked the messages.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CheckAutoModStatusResponseSchema)),
              examples: {
                Example: {
                  description:
                    '_Request:_\n\n```bash\ncurl -X POST \'https://api.twitch.tv/helix/moderation/enforcements/status?broadcaster_id=12345\' \\\n-H \'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y\' \\\n-H \'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2\' \\\n-H \'Content-Type: application/json\' \\\n-d \'{\n  "data": [\n    {\n      "msg_id": "123",\n      "msg_text": "Hello World!"\n    },\n    {\n      "msg_id": "393",\n      "msg_text": "Boooooo!"\n    }\n  ]\n}\'\n```',
                  value: {
                    data: [
                      { msg_id: '123', is_permitted: true },
                      { msg_id: '393', is_permitted: false },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            '* The _broadcaster\\_id_ query parameter is required.\n* The `data` field is required and the list must contain one or more messages to check.\n* The `msg_id` field is required.\n* The `msg_text` field is required.',
        },
        '401': {
          description:
            '* The Authorization header is required and must contain a user access token.\n* The user access token must include the **moderation:read** scope.\n* The access token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
        '403': {
          description:
            '* The ID in _broadcaster\\_id_ must match the user ID in the user access token.',
        },
        '429': {
          description:
            "* The broadcaster exceeded the number of chat message checks that they may make. See the endpoint's rate limits.",
        },
      },
      security: [{ twitch_auth: ['moderation:read'] }],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CheckAutoModStatusBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/automod/message',
    describeRoute({
      summary: 'Allow or deny the message that AutoMod flagged for review.',
      description:
        'Allow or deny the message that AutoMod flagged for review. For information about AutoMod, see [How to Use AutoMod](https://help.twitch.tv/s/article/how-to-use-automod).\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:automod** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:manage:automod** scope for the user represented by the `user_id` query parameter.',
      tags: ['Moderation'],
      externalDocs: {
        description: 'Manage Held AutoMod Messages',
        url: 'https://dev.twitch.tv/docs/api/reference#manage-held-automod-messages',
      },
      operationId: 'manage-held-automod-messages',
      responses: {
        '204': {
          description:
            'Successfully approved or denied the message.\n\n__Examples__\n\n_Request:_\n\n```bash\ncurl -X POST \'https://api.twitch.tv/helix/moderation/automod/message\' \\\n-H \'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y\' \\\n-H \'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2\' \\\n-H \'Content-Type: application/json\' \\\n-d \'{\n  "user_id": "9327994",\n  "msg_id": "836013710",\n  "action": "ALLOW"\n}\'\n```',
        },
        '400': {
          description:
            '* The value in the `action` field is not valid.\n* The `user_id` field is required.\n* The `msg_id` field is required.\n* The `action` field is required.',
        },
        '401': {
          description:
            '* The ID in `user_id` must match the user ID in the user access token.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **moderator:manage:automod** scope.\n* The access token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
        '403': {
          description: "* The user in _user\\_id_ is not one of the broadcaster's moderators.",
        },
        '404': { description: '* The message specified in the `msg_id` field was not found.' },
      },
      security: [{ twitch_auth: ['moderator:manage:automod'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(ManageHeldAutoModMessagesBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/automod/settings',
    describeRoute({
      summary: 'Gets the broadcaster’s AutoMod settings.',
      description:
        'Gets the broadcaster’s AutoMod settings. The settings are used to automatically block inappropriate or harassing messages from appearing in the broadcaster’s chat room.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:read:automod\\_settings** or **moderator:manage:automod\\_settings** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:read:automod\\_settings** or **moderator:manage:automod\\_settings** scope for the user represented by the `moderator_id` query parameter.',
      tags: ['Moderation'],
      externalDocs: {
        description: 'Get AutoMod Settings',
        url: 'https://dev.twitch.tv/docs/api/reference#get-automod-settings',
      },
      operationId: 'get-automod-settings',
      responses: {
        '200': {
          description: 'Successfully retrieved the broadcaster’s AutoMod settings.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetAutoModSettingsResponseSchema)),
              examples: {
                Example: {
                  description:
                    "Shows what the response looks like if the broadcaster hasn’t enabled AutoMod (none of the settings are set).\n\n_Request:_\n\nGets the broadcaster’s AutoMod settings.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/moderation/automod/settings?broadcaster_id=1234&moderator_id=5678' \\\n-H 'Authorization: Bearer 4a4x78f5wqvkybms7mxfist3jmzul' \\\n-H 'Client-Id: t214nt8z1rdtbj69hyarjvh5mi6fh'\n```",
                  value: {
                    data: [
                      {
                        broadcaster_id: '1234',
                        moderator_id: '5678',
                        overall_level: null,
                        disability: 0,
                        aggression: 0,
                        sexuality_sex_or_gender: 0,
                        misogyny: 0,
                        bullying: 0,
                        swearing: 0,
                        race_ethnicity_or_religion: 0,
                        sex_based_terms: 0,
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
            '* The _broadcaster\\_id_ query parameter is required.\n* The _moderator\\_id_ query parameter is required.',
        },
        '401': {
          description:
            '* The ID in _moderator\\_id_ must match the user ID in the user access token.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **moderator:read:automod\\_settings** scope.\n* The access token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
        '403': {
          description: "* The user in _moderator\\_id_ is not one of the broadcaster's moderators.",
        },
      },
      security: [
        { twitch_auth: ['moderator:read:automod_settings', 'moderator:manage:automod_settings'] },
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
    '/moderation/automod/settings',
    describeRoute({
      summary: 'Updates the broadcaster’s AutoMod settings.',
      description:
        'Updates the broadcaster’s AutoMod settings. The settings are used to automatically block inappropriate or harassing messages from appearing in the broadcaster’s chat room.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:automod\\_settings** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:manage:automod\\_settings** scope for the user represented by the `moderator_id` query parameter.\n\n__Request Body:__\n\nBecause PUT is an overwrite operation, you must include all the fields that you want set after the operation completes. Typically, you’ll send a GET request, update the fields you want to change, and pass that object in the PUT request.\n\nYou may set either `overall_level` or the individual settings like `aggression`, but not both.\n\nSetting `overall_level` applies default values to the individual settings. However, setting `overall_level` to 4 does not necessarily mean that it applies 4 to all the individual settings. Instead, it applies a set of recommended defaults to the rest of the settings. For example, if you set `overall_level` to 2, Twitch provides some filtering on discrimination and sexual content, but more filtering on hostility (see the first example response).\n\nIf `overall_level` is currently set and you update `swearing` to 3, `overall_level` will be set to **null** and all settings other than `swearing` will be set to 0\\. The same is true if individual settings are set and you update `overall_level` to 3 — all the individual settings are updated to reflect the default level.\n\nNote that if you set all the individual settings to values that match what `overall_level` would have set them to, Twitch changes AutoMod to use the default AutoMod level instead of using the individual settings.\n\nValid values for all levels are from 0 (no filtering) through 4 (most aggressive filtering). These levels affect how aggressively AutoMod holds back messages for moderators to review before they appear in chat or are denied (not shown).',
      tags: ['Moderation'],
      externalDocs: {
        description: 'Update AutoMod Settings',
        url: 'https://dev.twitch.tv/docs/api/reference#update-automod-settings',
      },
      operationId: 'update-automod-settings',
      responses: {
        '200': {
          description: 'Successfully updated the broadcaster’s AutoMod settings.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateAutoModSettingsResponseSchema)),
              examples: {
                'Example 1': {
                  description:
                    "Notice in the response that not all settings are set to level 3.\n\n_Request:_\n\nThis example updates the `overall_level` setting to 3.\n\n```bash\ncurl -X PUT 'https://api.twitch.tv/helix/moderation/automod/settings?broadcaster_id=1234&moderator_id=5678' \\\n-H 'Authorization: Bearer 4a4x78f5wqvkybms7mxfist3jmzul' \\\n-H 'Client-Id: t214nt8z1rdtbj69hyarjvh5mi6fh'\n​​-H 'Content-Type: application/json' \\\n-d '{\"overall_level\":3}'\n```",
                  value: {
                    data: [
                      {
                        broadcaster_id: '1234',
                        moderator_id: '5678',
                        overall_level: 3,
                        disability: 3,
                        aggression: 3,
                        sexuality_sex_or_gender: 3,
                        misogyny: 3,
                        bullying: 2,
                        swearing: 0,
                        race_ethnicity_or_religion: 3,
                        sex_based_terms: 3,
                      },
                    ],
                  },
                },
                'Example 2': {
                  description:
                    "If `overall_level` is set to 3 and you try to change `swearing` to 2, all other settings are set to 0\\. If the goal was to change the `swearing` setting and leave all the others unchanged, the request must have included all the other settings as well.\n\n_Request:_\n\nThis example updates the `overall_level` setting to 3.\n\n```bash\ncurl -X PUT 'https://api.twitch.tv/helix/moderation/automod/settings?broadcaster_id=1234&moderator_id=5678' \\\n-H 'Authorization: Bearer 4a4x78f5wqvkybms7mxfist3jmzul' \\\n-H 'Client-Id: t214nt8z1rdtbj69hyarjvh5mi6fh'\n​​-H 'Content-Type: application/json' \\\n-d '{\"overall_level\":3}'\n```",
                  value: {
                    data: [
                      {
                        broadcaster_id: '1234',
                        moderator_id: '5678',
                        overall_level: null,
                        disability: 0,
                        aggression: 0,
                        sexuality_sex_or_gender: 0,
                        misogyny: 0,
                        bullying: 0,
                        swearing: 2,
                        race_ethnicity_or_religion: 0,
                        sex_based_terms: 0,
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
            "* The _broadcaster\\_id_ is required.\n* The _moderator\\_id_ is required.\n* The `overall_level` setting or one or more individual settings like `aggression` is required; the overall and individual settings are mutually exclusive, so don't set both.\n* The value of one or more AutoMod settings is not valid.",
        },
        '401': {
          description:
            '* The ID in _moderator\\_id_ must match the user ID in the user access token.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **moderator:manage:automod\\_settings** scope.\n* The access token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
        '403': {
          description: "* The user in _moderator\\_id_ is not one of the broadcaster's moderators.",
        },
      },
      security: [{ twitch_auth: ['moderator:manage:automod_settings'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcaster_id: Schema.String, moderator_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateAutoModSettingsBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/banned',
    describeRoute({
      summary: 'Gets all users that the broadcaster banned or put in a timeout.',
      description:
        'Gets all users that the broadcaster banned or put in a timeout.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderation:read** or **moderator:manage:banned\\_users** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderation:read** or **moderator:manage:banned\\_users** scope for the user represented by the `broadcaster_id` query parameter.',
      tags: ['Moderation'],
      externalDocs: {
        description: 'Get Banned Users',
        url: 'https://dev.twitch.tv/docs/api/reference#get-banned-users',
      },
      operationId: 'get-banned-users',
      responses: {
        '200': {
          description: 'Successfully retrieved the list of banned users.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetBannedUsersResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/moderation/banned?broadcaster_id=198704263' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        user_id: '423374343',
                        user_login: 'glowillig',
                        user_name: 'glowillig',
                        expires_at: '2022-03-15T02:00:28Z',
                        created_at: '2022-03-15T01:30:28Z',
                        reason: 'Does not like pineapple on pizza.',
                        moderator_id: '141981764',
                        moderator_login: 'twitchdev',
                        moderator_name: 'TwitchDev',
                      },
                      {
                        user_id: '424596340',
                        user_login: 'quotrok',
                        user_name: 'quotrok',
                        expires_at: '2022-08-07T02:07:55Z',
                        created_at: '2022-08-07T02:02:55Z',
                        reason: 'Inappropriate words.',
                        moderator_id: '141981764',
                        moderator_login: 'twitchdev',
                        moderator_name: 'TwitchDev',
                      },
                    ],
                    pagination: {
                      cursor:
                        'eyJiIjpudWxsLCJhIjp7IkN1cnNvciI6IjEwMDQ3MzA2NDo4NjQwNjU3MToxSVZCVDFKMnY5M1BTOXh3d1E0dUdXMkJOMFcifX0',
                    },
                  },
                },
              },
            },
          },
        },
        '400': { description: '* The _broadcaster\\_id_ query parameter is required.' },
        '401': {
          description:
            '* The ID in _broadcaster\\_id_ must match the user ID in the user access token.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **moderation:read** scope.\n* The access token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
      },
      security: [{ twitch_auth: ['moderation:read', 'moderator:manage:banned_users'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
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
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/bans',
    describeRoute({
      summary:
        'Bans a user from participating in a broadcaster’s chat room or puts them in a timeout.',
      description:
        'Bans a user from participating in the specified broadcaster’s chat room or puts them in a timeout.\n\nFor information about banning or putting users in a timeout, see [Ban a User](https://help.twitch.tv/s/article/how-to-manage-harassment-in-chat#TheBanFeature) and [Timeout a User](https://help.twitch.tv/s/article/how-to-manage-harassment-in-chat#TheTimeoutFeature).\n\nIf the user is currently in a timeout, you can call this endpoint to change the duration of the timeout or ban them altogether. If the user is currently banned, you cannot call this method to put them in a timeout instead.\n\nTo remove a ban or end a timeout, see [Unban user](https://dev.twitch.tv/docs/api/reference#unban-user).\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:banned\\_users** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:manage:banned\\_users** and **user:bot** scopes for the user represented by the `moderator_id` query parameter.',
      tags: ['Moderation'],
      externalDocs: {
        description: 'Ban User',
        url: 'https://dev.twitch.tv/docs/api/reference#ban-user',
      },
      operationId: 'ban-user',
      responses: {
        '200': {
          description: 'Successfully banned the user or placed them in a timeout.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BanUserResponseSchema)),
              examples: {
                'Example 1': {
                  description:
                    '_Request:_\n\nBans a user (it doesn’t include the `duration` field).\n\n```bash\ncurl -X POST \'https://api.twitch.tv/helix/moderation/bans?broadcaster_id=1234&moderator_id=5678\' \\\n-H \'Authorization: Bearer 4a4x78f5wqvkybms7mxfist3jmzul\' \\\n-H \'Client-Id: t214nt8z1rdtbj69hyarjvh5mi6fh\' \\\n-H \'Content-Type: application/json\' \\\n-d \'{"data": {"user_id":"9876","reason":"no reason"}}\'\n```',
                  value: {
                    data: [
                      {
                        broadcaster_id: '1234',
                        moderator_id: '5678',
                        user_id: '9876',
                        created_at: '2021-09-28T18:22:31Z',
                        end_time: null,
                      },
                    ],
                  },
                },
                'Example 2': {
                  description:
                    '_Request:_\n\nPuts a user in a 5-minute timeout.\n\n```bash\ncurl -X POST \'https://api.twitch.tv/helix/moderation/bans?broadcaster_id=1234&moderator_id=5678\' \\\n-H \'Authorization: Bearer 4a4x78f5wqvkybms7mxfist3jmzul\' \\\n-H \'Client-Id: t214nt8z1rdtbj69hyarjvh5mi6fh\' \\\n-H \'Content-Type: application/json\' \\\n-d \'{"data": {"user_id":"9876","duration":300,"reason":"no reason"}}\'\n```',
                  value: {
                    data: [
                      {
                        broadcaster_id: '1234',
                        moderator_id: '5678',
                        user_id: '9876',
                        created_at: '2021-09-28T19:27:31Z',
                        end_time: '2021-09-28T19:22:31Z',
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
            '* The _broadcaster\\_id_ query parameter is required.\n* The _moderator\\_id_ query parameter is required.\n* The `user_id` field is required.\n* The text in the `reason` field is too long.\n* The value in the `duration` field is not valid.\n* The user specified in the `user_id` field may not be banned.\n* The user specified in the `user_id` field may not be put in a timeout.\n* The user specified in the `user_id` field is already banned.',
          content: {
            'application/json': {
              examples: {
                Example: {
                  description:
                    '_Request:_\n\nShows what happens if you try to place a banned user in a timeout. You can ban a user that’s already in a timeout but you can’t move a banned user into a timeout. To do this, you’d have to remove the ban and then place them in a timeout.\n\nYou’ll get the same response if you try to ban a user who is already banned.\n\n```bash\ncurl -X POST \'https://api.twitch.tv/helix/moderation/bans?broadcaster_id=1234&moderator_id=5678\' \\\n-H \'Authorization: Bearer 4a4x78f5wqvkybms7mxfist3jmzul\' \\\n-H \'Client-Id: t214nt8z1rdtbj69hyarjvh5mi6fh\' \\\n-H \'Content-Type: application/json\' \\\n-d \'{"data": {"user_id":"9876","duration":300,"reason":"no reason"}}\'\n```',
                  value: { error: 'Bad Request', status: 400, message: 'user is already banned' },
                },
              },
            },
          },
        },
        '401': {
          description:
            '* The ID in _moderator\\_id_ must match the user ID in the access token.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **moderator:manage:banned\\_users** scope.\n* The access token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
        '403': {
          description: "* The user in _moderator\\_id_ is not one of the broadcaster's moderators.",
        },
        '409': {
          description:
            "* You may not update the user's ban state while someone else is updating the state. For example, someone else is currently banning the user or putting them in a timeout, moving the user from a timeout to a ban, or removing the user from a ban or timeout. Please retry your request.",
        },
        '429': {
          description:
            '* The app has exceeded the number of requests it may make per minute for this broadcaster.',
        },
      },
      security: [{ twitch_auth: ['moderator:manage:banned_users', 'user:bot'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcaster_id: Schema.String, moderator_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BanUserBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/moderation/bans',
    describeRoute({
      summary: 'Removes the ban or timeout that was placed on the specified user.',
      description:
        'Removes the ban or timeout that was placed on the specified user.\n\nTo ban a user, see [Ban user](https://dev.twitch.tv/docs/api/reference#ban-user).\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:banned\\_users** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:manage:banned\\_users** and **user:bot** scopes for the user represented by the `moderator_id` query parameter.',
      tags: ['Moderation'],
      externalDocs: {
        description: 'Unban User',
        url: 'https://dev.twitch.tv/docs/api/reference#unban-user',
      },
      operationId: 'unban-user',
      responses: {
        '204': {
          description:
            "Successfully removed the ban or timeout.\n\n__Examples__\n\n_Request:_\n\nRemoves a ban or timeout from a user.\n\n```bash\ncurl -X DELETE 'https://api.twitch.tv/helix/moderation/bans?broadcaster_id=1234&moderator_id=5678&user_id=5432' \\\n-H 'Authorization: Bearer 4a4x78f5wqvkybms7mxfist3jmzul' \\\n-H 'Client-Id: t214nt8z1rdtbj69hyarjvh5mi6fh'\n```",
        },
        '400': {
          description:
            '* The _broadcaster\\_id_ query parameter is required.\n* The _moderator\\_id_ query parameter is required.\n* The _user\\_id_ query parameter is required.\n* The user specified in the _user\\_id_ query parameter is not banned.',
          content: {
            'application/json': {
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nTries to remove a ban or timeout from a user that is not currently banned or in a timeout.\n\n```bash\ncurl -X DELETE 'https://api.twitch.tv/helix/moderation/bans?broadcaster_id=1234&moderator_id=5678&user_id=5432' \\\n-H 'Authorization: Bearer 4a4x78f5wqvkybms7mxfist3jmzul' \\\n-H 'Client-Id: t214nt8z1rdtbj69hyarjvh5mi6fh'\n```",
                  value: { error: 'Bad Request', status: 400, message: 'user is not banned' },
                },
              },
            },
          },
        },
        '401': {
          description:
            '* The ID in _moderator\\_id_ must match the user ID in the access token.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **moderator:manage:banned\\_users** scope.\n* The access token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
        '403': {
          description: "* The user in _moderator\\_id_ is not one of the broadcaster's moderators.",
        },
        '409': {
          description:
            "* You may not update the user's ban state while someone else is updating the state. For example, someone else is currently removing the ban or timeout, or they're moving the user from a timeout to a ban. Please retry your request.",
        },
        '429': {
          description:
            '* The app has exceeded the number of requests it may make per minute for this broadcaster.',
        },
      },
      security: [{ twitch_auth: ['moderator:manage:banned_users', 'user:bot'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          user_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/unban_requests',
    describeRoute({
      summary: 'Gets a list of unban requests for a broadcaster’s channel.',
      description:
        'Gets a list of unban requests for a broadcaster’s channel.\n\n__Authorization:__\n\n* Requires a user access token that includes the **moderator:read:unban\\_requests** or **moderator:manage:unban\\_requests** scope.\n* Query parameter `moderator_id` must match the `user_id` in the [user access token](https://dev.twitch.tv/docs/authentication/#user-access-tokens).',
      tags: ['Moderation'],
      externalDocs: {
        description: 'Get Unban Requests',
        url: 'https://dev.twitch.tv/docs/api/reference#get-unban-requests',
      },
      operationId: 'get-unban-requests',
      responses: {
        '200': {
          description: 'Successfully retrieved the list of unban requests.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetUnbanRequestsResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nGets information about the specified broadcaster.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/moderation/unban_requests?broadcaster_id=274637212&moderator_id=141981764&status=pending' \\\n​​​​​-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        id: '92af127c-7326-4483-a52b-b0da0be61c01',
                        broadcaster_name: 'torpedo09',
                        broadcaster_login: 'torpedo09',
                        broadcaster_id: '274637212',
                        moderator_id: '141981764',
                        moderator_login: 'twitchdev',
                        moderator_name: 'TwitchDev',
                        user_id: '424596340',
                        user_login: 'quotrok',
                        user_name: 'quotrok',
                        text: 'Please unban me from the channel?',
                        status: 'pending',
                        created_at: '2022-08-07T02:07:55Z',
                        resolved_at: null,
                        resolution_text: null,
                      },
                    ],
                    pagination: {
                      cursor:
                        'eyJiIjpudWxsLCJhIjp7IkN1cnNvciI6IjEwMDQ3MzA2NDo4NjQwNjU3MToxSVZCVDFKMnY5M1BTOXh3d1E0dUdXMkJOMFcifX0',
                    },
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            '* The _broadcaster\\_id_ query parameter is required.\n* The ID in the _broadcaster\\_id_ query parameter is not valid.\n* The _moderator\\_id_ query parameter is required.\n* The ID in the _moderator\\_id_ query parameter is not valid.\n* The pagination cursor is not valid.',
        },
        '401': {
          description:
            '* The ID in _moderator\\_id_ must match the user ID in the user access token.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **moderator:read:unban\\_requests** or **moderator:manage:unban\\_requests** scope.\n* The access token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
      },
      security: [
        { twitch_auth: ['moderator:read:unban_requests', 'moderator:manage:unban_requests'] },
      ],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          status: Schema.String,
          user_id: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/moderation/unban_requests',
    describeRoute({
      summary: 'Resolves an unban request by approving or denying it.',
      description:
        'Resolves an unban request by approving or denying it.\n\n__Authorization:__\n\n* Requires a user access token that includes the **moderator:manage:unban\\_requests** scope.\n* Query parameter `moderator_id` must match the `user_id` in the[user access token](https://dev.twitch.tv/docs/authentication/#user-access-tokens).',
      tags: ['Moderation'],
      externalDocs: {
        description: 'Resolve Unban Requests',
        url: 'https://dev.twitch.tv/docs/api/reference#resolve-unban-requests',
      },
      operationId: 'resolve-unban-requests',
      responses: {
        '200': {
          description: 'Successfully resolved the unban request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResolveUnbanRequestsResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nApproving an unban request.\n\n```bash\ncurl -X PATCH 'https://api.twitch.tv/helix/moderation/unban_requests?broadcaster_id=274637212&moderator_id=274637212&unban_request_id=92af127c-7326-4483-a52b-b0da0be61c01&status=approved' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'`\n```",
                  value: {
                    data: [
                      {
                        id: '92af127c-7326-4483-a52b-b0da0be61c01',
                        broadcaster_name: 'torpedo09',
                        broadcaster_login: 'torpedo09',
                        broadcaster_id: '274637212',
                        moderator_id: '141981764',
                        moderator_login: 'twitchdev',
                        moderator_name: 'TwitchDev',
                        user_id: '424596340',
                        user_login: 'quotrok',
                        user_name: 'quotrok',
                        text: 'Please unban me from the channel?',
                        status: 'approved',
                        created_at: '2022-08-07T02:07:55Z',
                        resolved_at: '2022-08-09T02:07:55Z',
                        resolution_text: '',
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
            '* The _broadcaster\\_id_ query parameter is required.\n* The ID in the _broadcaster\\_id_ query parameter is not valid.\n* The _moderator\\_id_ query parameter is required.\n* The ID in the _moderator\\_id_ query parameter is not valid.\n* The pagination cursor is not valid.\n* The broadcaster is not receiving unban requests\n* Invalid requested update',
        },
        '401': {
          description:
            '* The ID in _moderator\\_id_ must match the user ID in the user access token.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **moderator:manage:unban\\_requests** scope.\n* The access token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
        '404': { description: 'The unban request ID was not found.' },
      },
      security: [{ twitch_auth: ['moderator:manage:unban_requests'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          unban_request_id: Schema.String,
          status: Schema.String,
          resolution_text: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/blocked_terms',
    describeRoute({
      summary: 'Gets the broadcaster’s list of non-private, blocked words or phrases.',
      description:
        'Gets the broadcaster’s list of non-private, blocked words or phrases. These are the terms that the broadcaster or moderator added manually or that were denied by AutoMod.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:read:blocked\\_terms** or **moderator:manage:blocked\\_terms** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:read:blocked\\_terms** or **moderator:manage:blocked\\_terms** scope for the user represented by the `moderator_id` query parameter.',
      tags: ['Moderation'],
      externalDocs: {
        description: 'Get Blocked Terms',
        url: 'https://dev.twitch.tv/docs/api/reference#get-blocked-terms',
      },
      operationId: 'get-blocked-terms',
      responses: {
        '200': {
          description: 'Successfully retrieved the list of blocked terms.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetBlockedTermsResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nGets the last 10 blocked terms (see the _first_ query parameter) that were added.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/moderation/blocked_terms?broadcaster_id=1234&moderator_id=5678&first=10' \\\n-H 'Authorization: Bearer f4otqljtpbpg24v41v9gechs4yvwy' \\\n-H 'Client-Id: t214nt8z1rdtbj69hyarjvh5mi6fh'\n```",
                  value: {
                    data: [
                      {
                        broadcaster_id: '1234',
                        moderator_id: '5678',
                        id: '520e4d4e-0cda-49c7-821e-e5ef4f88c2f2',
                        text: 'A phrase I’m not fond of',
                        created_at: '2021-09-29T19:45:37Z',
                        updated_at: '2021-09-29T19:45:37Z',
                        expires_at: null,
                      },
                    ],
                    pagination: { cursor: 'eyJiIjpudWxsLCJhIjp7IkN1cnNvciI6I...' },
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            '* The _broadcaster\\_id_ query parameter is required.\n* The _moderator\\_id_ query parameter is required.',
        },
        '401': {
          description:
            '* The ID in _moderator\\_id_ must match the user ID in the user access token.\n* The Authorization header must contain a user access token.\n* The user access token must include the **moderator:read:blocked\\_terms** scope.\n* The access token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
        '403': {
          description: "* The user in _moderator\\_id_ is not one of the broadcaster's moderators.",
        },
      },
      security: [
        { twitch_auth: ['moderator:read:blocked_terms', 'moderator:manage:blocked_terms'] },
      ],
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
  .post(
    '/moderation/blocked_terms',
    describeRoute({
      summary: 'Adds a word or phrase to the broadcaster’s list of blocked terms.',
      description:
        'Adds a word or phrase to the broadcaster’s list of blocked terms. These are the terms that the broadcaster doesn’t want used in their chat room.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:blocked\\_terms** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:manage:blocked\\_terms** scope for the user represented by the `moderator_id` query parameter.',
      tags: ['Moderation'],
      externalDocs: {
        description: 'Add Blocked Term',
        url: 'https://dev.twitch.tv/docs/api/reference#add-blocked-term',
      },
      operationId: 'add-blocked-term',
      responses: {
        '200': {
          description: 'Successfully retrieved the list of blocked terms.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AddBlockedTermResponseSchema)),
              examples: {
                'Example 1': {
                  description:
                    "_Request:_\n\nAdds a blocked term. Adding the same term again will return the previously added term.\n\n```bash\ncurl -X POST 'https://api.twitch.tv/helix/moderation/blocked_terms?broadcaster_id=1234&moderator_id=5678' \\\n-H 'Authorization: Bearer 789nj68b49pwqs9nh2y2jrlgzju3f' \\\n-H 'Client-Id: t214nt8z1rdtbj69hyarjvh5mi6fh' \\\n-H 'Content-Type: application/json' \\\n-d '{\"text\":\"A phrase I’m not fond of\"}'\n```",
                  value: {
                    data: [
                      {
                        broadcaster_id: '713936733',
                        moderator_id: '713936733',
                        id: '3bb6e5d3-afb1-416c-ad4e-21af970ccfe7',
                        text: 'A phrase I’m not fond of',
                        created_at: '2021-09-29T15:36:45Z',
                        updated_at: '2021-09-29T15:36:45Z',
                        expires_at: null,
                      },
                    ],
                  },
                },
                'Example 2': {
                  description:
                    "_Request:_\n\nAdds a term that uses the wildcard character (\\*).\n\n```bash\ncurl -X POST 'https://api.twitch.tv/helix/moderation/blocked_terms?broadcaster_id=1234&moderator_id=5678' \\\n-H 'Authorization: Bearer 789nj68b49pwqs9nh2y2jrlgzju3f' \\\n-H 'Client-Id: t214nt8z1rdtbj69hyarjvh5mi6fh' \\\n-H 'Content-Type: application/json' \\\n-d '{\"text\":\"crac*\"}'\n```",
                  value: {
                    data: [
                      {
                        broadcaster_id: '1234',
                        moderator_id: '5678',
                        id: '520e4d4e-0cda-49c7-821e-e5ef4f88c2f2',
                        text: 'crac*',
                        created_at: '2021-09-29T19:45:37Z',
                        updated_at: '2021-09-29T19:45:37Z',
                        expires_at: null,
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
            '* The _broadcaster\\_id_ query parameter is required.\n* The _moderator\\_id_ query parameter is required.\n* The `text` field is required.\n* The length of the term in the `text` field is either too short or too long.',
        },
        '401': {
          description:
            '* The ID in _moderator\\_id_ must match the user ID in the user access token.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **moderator:manage:blocked\\_terms** scope.\n* The access token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
        '403': {
          description: "* The user in _moderator\\_id_ is not one of the broadcaster's moderators.",
        },
      },
      security: [{ twitch_auth: ['moderator:manage:blocked_terms'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcaster_id: Schema.String, moderator_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AddBlockedTermBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/moderation/blocked_terms',
    describeRoute({
      summary: 'Removes the word or phrase from the broadcaster’s list of blocked terms.',
      description:
        'Removes the word or phrase from the broadcaster’s list of blocked terms.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:blocked\\_terms** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:manage:blocked\\_terms** scope for the user represented by the `moderator_id` query parameter.',
      tags: ['Moderation'],
      externalDocs: {
        description: 'Remove Blocked Term',
        url: 'https://dev.twitch.tv/docs/api/reference#remove-blocked-term',
      },
      operationId: 'remove-blocked-term',
      responses: {
        '204': {
          description:
            "Successfully removed the blocked term. Also returned if the ID is not found.\n\n__Examples__\n\n_Request:_\n\nDeletes the specified blocked term.\n\n```bash\ncurl -X DELETE 'https://api.twitch.tv/helix/moderation/blocked_terms?broadcaster_id=1234&moderator_id=5678&id=c9fc79b8-0f63-4ef7-9d38-efd811e74ac2' \\ \n-H 'Authorization: Bearer f4otqljtpbpg24v41v9gechs4yvwy' \\\n-H 'Client-Id: t214nt8z1rdtbj69hyarjvh5mi6fh'\n```",
        },
        '400': {
          description:
            '* The _broadcaster\\_id_ query parameter is required.\n* The _moderator\\_id_ query parameter is required.\n* The _id_ query parameter is required.',
        },
        '401': {
          description:
            '* The ID in _moderator\\_id_ must match the user ID in the user access token.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **moderator:manage:blocked\\_terms** scope.\n* The access token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
        '403': {
          description: "* The user in _moderator\\_id_ is not one of the broadcaster's moderators.",
        },
      },
      security: [{ twitch_auth: ['moderator:manage:blocked_terms'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/moderation/chat',
    describeRoute({
      summary:
        'Removes a single chat message or all chat messages from the broadcaster’s chat room.',
      description:
        'Removes a single chat message or all chat messages from the broadcaster’s chat room.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:chat\\_messages** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:manage:chat\\_messages** scope for the user represented by the `moderator_id` query parameter.',
      tags: ['Moderation'],
      externalDocs: {
        description: 'Delete Chat Messages',
        url: 'https://dev.twitch.tv/docs/api/reference#delete-chat-messages',
      },
      operationId: 'delete-chat-messages',
      responses: {
        '204': {
          description:
            "Successfully removed the specified messages.\n\n__Examples__\n\n_Request:_\n\nRemoves all messages from the broadcaster’s chat room (doesn’t include the _message\\_id_ query parameter).\n\n```bash\ncurl -X DELETE 'https://api.twitch.tv/helix/moderation/chat?broadcaster_id=11111&moderator_id=44444' \\\n-H 'Authorization: Bearer f4otqljtpbpg24v41v9gechs4yvwy' \\\n-H 'Client-Id: t214nt8z1rdtbj69hyarjvh5mi6fh'\n```\n\nRemoves the specified message from the broadcaster’s chat room.\n\n```bash\ncurl -X DELETE 'https://api.twitch.tv/helix/moderation/chat?broadcaster_id=11111&moderator_id=44444&message_id=abc-123-def' \\ \n-H 'Authorization: Bearer f4otqljtpbpg24v41v9gechs4yvwy' \\\n-H 'Client-Id: t214nt8z1rdtbj69hyarjvh5mi6fh'\n```",
        },
        '400': {
          description:
            "* You may not delete another moderator's messages.\n* You may not delete the broadcaster's messages.",
        },
        '401': {
          description:
            '* The Authorization header is required and must contain a user access token.\n* The user access token is missing the **moderator:manage:chat\\_messages** scope.\n* The OAuth token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the OAuth token.',
        },
        '403': {
          description: "* The user in _moderator\\_id_ is not one of the broadcaster's moderators.",
        },
        '404': {
          description:
            '* The ID in _message\\_id_ was not found.\n* The specified message was created more than 6 hours ago.',
        },
      },
      security: [{ twitch_auth: ['moderator:manage:chat_messages'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          message_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/channels',
    describeRoute({
      summary: 'Gets a list of channels that the specified user has moderator privileges in.',
      description:
        'Gets a list of channels that the specified user has moderator privileges in.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:read:moderated\\_channels**. The user ID associated with the token must match the `user_id` in the query parameter.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **user:read:moderated\\_channels** scope for the user represented by the `user_id` query parameter.',
      tags: ['Moderation'],
      externalDocs: {
        description: 'Get Moderated Channels',
        url: 'https://dev.twitch.tv/docs/api/reference#get-moderated-channels',
      },
      operationId: 'get-moderated-channels',
      responses: {
        '200': {
          description: 'Successfully retrieved the list of moderated channels.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetModeratedChannelsResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/moderation/channels?user_id=931931' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        broadcaster_id: '12345',
                        broadcaster_login: 'grateful_broadcaster',
                        broadcaster_name: 'Grateful_Broadcaster',
                      },
                      {
                        broadcaster_id: '98765',
                        broadcaster_login: 'bashfulgamer',
                        broadcaster_name: 'BashfulGamer',
                      },
                    ],
                    pagination: {
                      cursor:
                        'eyJiIjpudWxsLCJhIjp7IkN1cnNvciI6IjEwMDQ3MzA2NDo4NjQwNjU3MToxSVZCVDFKMnY5M1BTOXh3d1E0dUdXMkJOMFcifX0',
                    },
                  },
                },
              },
            },
          },
        },
        '400': { description: '' },
        '401': { description: '' },
        '500': { description: '' },
      },
      security: [{ twitch_auth: ['user:read:moderated_channels'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          after: Schema.optionalKey(Schema.String),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/moderators',
    describeRoute({
      summary: 'Gets all users allowed to moderate the broadcaster’s chat room.',
      description:
        'Gets all users allowed to moderate the broadcaster’s chat room.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderation:read** scope. If your app also adds and removes moderators, you can use the **channel:manage:moderators** scope instead.',
      tags: ['Moderation'],
      externalDocs: {
        description: 'Get Moderators',
        url: 'https://dev.twitch.tv/docs/api/reference#get-moderators',
      },
      operationId: 'get-moderators',
      responses: {
        '200': {
          description: 'Successfully retrieved the list of moderators.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetModeratorsResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/moderation/moderators?broadcaster_id=198704263' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [{ user_id: '424596340', user_login: 'quotrok', user_name: 'quotrok' }],
                    pagination: {
                      cursor:
                        'eyJiIjpudWxsLCJhIjp7IkN1cnNvciI6IjEwMDQ3MzA2NDo4NjQwNjU3MToxSVZCVDFKMnY5M1BTOXh3d1E0dUdXMkJOMFcifX0',
                    },
                  },
                },
              },
            },
          },
        },
        '400': { description: '* The _broadcaster\\_id_ query parameter is required.' },
        '401': {
          description:
            '* The ID in _broadcaster\\_id_ must match the user ID found in the access token.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **moderation:read** scope.\n* The access token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
      },
      security: [{ twitch_auth: ['moderation:read', 'channel:manage:moderators'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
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
          first: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/moderators',
    describeRoute({
      summary: 'Adds a moderator to the broadcaster’s chat room.',
      description:
        'Adds a moderator to the broadcaster’s chat room.\n\n**Rate Limits**: The broadcaster may add a maximum of 10 moderators within a 10-second window.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:moderators** scope.',
      tags: ['Moderation'],
      externalDocs: {
        description: 'Add Channel Moderator',
        url: 'https://dev.twitch.tv/docs/api/reference#add-channel-moderator',
      },
      operationId: 'add-channel-moderator',
      responses: {
        '204': {
          description:
            "Successfully added the moderator.\n\n__Examples__\n\n_Request:_\n\n```bash\ncurl -X POST 'https://api.twitch.tv/helix/moderation/moderators?broadcaster_id=11111&user_id=44444' \\\n-H 'Authorization: Bearer kpvy3cjboyptmdkiacwr0c19hotn5s' \\\n-H 'Client-Id: hof5gwx0su6owfnys0nyan9c87zr6t'\n```",
        },
        '400': {
          description:
            "* The ID in _broadcaster\\_id_ was not found.\n* The ID in _user\\_id_ was not found.\n* The user in _user\\_id_ is already a moderator in the broadcaster's chat room.\n* The user in _user\\_id_ cannot become a moderator because they're banned from the channel.",
        },
        '401': {
          description:
            '* The Authorization header is required and must contain a user access token.\n* The user access token must include the **channel:manage:moderators** scope.\n* The access token is not valid.\n* The ID in the _broadcaster\\_id_ query parameter must match the user ID in the access token.\n* The client ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
        '422': {
          description:
            '* The user in _user\\_id_ is a VIP. To make them a moderator, you must first remove them as a VIP (see [Remove Channel VIP](https://dev.twitch.tv/docs/api/reference#remove-channel-vip)).',
        },
        '429': {
          description:
            "* The broadcaster has exceeded the number of requests allowed within a 10-second window. See this endpoint's rate limits.",
        },
      },
      security: [{ twitch_auth: ['channel:manage:moderators'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcaster_id: Schema.String, user_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/moderation/moderators',
    describeRoute({
      summary: 'Removes a moderator from the broadcaster’s chat room.',
      description:
        'Removes a moderator from the broadcaster’s chat room.\n\n**Rate Limits**: The broadcaster may remove a maximum of 10 moderators within a 10-second window.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:moderators** scope.',
      tags: ['Moderation'],
      externalDocs: {
        description: 'Remove Channel Moderator',
        url: 'https://dev.twitch.tv/docs/api/reference#remove-channel-moderator',
      },
      operationId: 'remove-channel-moderator',
      responses: {
        '204': {
          description:
            "Successfully removed the moderator.\n\n__Examples__\n\n_Request:_\n\n```bash\ncurl -X DELETE 'https://api.twitch.tv/helix/moderation/moderators?broadcaster_id=11111&user_id=44444' \\\n-H 'Authorization: Bearer kpvy3cjboyptmdkiacwr0c19hotn5s' \\\n-H 'Client-Id: hof5gwx0su6owfnys0nyan9c87zr6t'\n```",
        },
        '400': {
          description:
            "* The ID in _broadcaster\\_id_ was not found.\n* The ID in _user\\_id_ was not found.\n* The user in _user\\_id_ is not a moderator in the broadcaster's chat room.",
        },
        '401': {
          description:
            '* The Authorization header is required and must contain a user access token.\n* The user access token must include the **channel:manage:moderators** scope.\n* The access token is not valid.\n* The ID in the _broadcaster\\_id_ query parameter must match the user ID in the access token.\n* The client ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
        '429': {
          description:
            "* The broadcaster has exceeded the number of requests allowed within a 10-second window. See this endpoint's rate limits.",
        },
      },
      security: [{ twitch_auth: ['channel:manage:moderators'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcaster_id: Schema.String, user_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/shield_mode',
    describeRoute({
      summary: 'Gets the broadcaster’s Shield Mode activation status.',
      description:
        'Gets the broadcaster’s Shield Mode activation status.\n\nTo receive notification when the broadcaster activates and deactivates Shield Mode, subscribe to the [channel.shield\\_mode.begin](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#channelshield%5Fmodebegin) and [channel.shield\\_mode.end](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#channelshield%5Fmodeend) subscription types.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:read:shield\\_mode** or **moderator:manage:shield\\_mode** scope. The user ID associated with the token must match the `moderator_id` in the query parameter.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:read:shield\\_mode** or **moderator:manage:shield\\_mode** scope for the user represented by the `moderator_id` query parameter.',
      tags: ['Moderation'],
      externalDocs: {
        description: 'Get Shield Mode Status',
        url: 'https://dev.twitch.tv/docs/api/reference#get-shield-mode-status',
      },
      operationId: 'get-shield-mode-status',
      responses: {
        '200': {
          description: 'Successfully retrieved the broadcaster’s Shield Mode activation status.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetShieldModeStatusResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/moderation/shield_mode?broadcaster_id=12345&moderator_id=98765' \\\n-H 'Authorization: Bearer kpvy3cjboypmiacwr0c19hotn5s' \\\n-H 'Client-Id: hof5gwx0su6owfn0yan9c87zr6t'\n```",
                  value: {
                    data: [
                      {
                        is_active: true,
                        moderator_id: '98765',
                        moderator_name: 'SimplySimple',
                        moderator_login: 'simplysimple',
                        last_activated_at: '2022-07-26T17:16:03.123Z',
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
            '* The _broadcaster\\_id_ query parameter is required.\n* The ID in the _broadcaster\\_id_ query parameter is not valid.',
        },
        '401': {
          description:
            '* The ID in _moderator\\_id_ must match the user ID in the user access token.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **moderator:read:shield\\_mode** or **moderator:manage:shield\\_mode** scope.\n* The access token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
        '403': {
          description: "* The user in _moderator\\_id_ is not one of the broadcaster's moderators.",
        },
      },
      security: [{ twitch_auth: ['moderator:read:shield_mode', 'moderator:manage:shield_mode'] }],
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
    '/moderation/shield_mode',
    describeRoute({
      summary: 'Activates or deactivates the broadcaster’s Shield Mode.',
      description:
        'Activates or deactivates the broadcaster’s Shield Mode.\n\nTwitch’s Shield Mode feature is like a panic button that broadcasters can push to protect themselves from chat abuse coming from one or more accounts. When activated, Shield Mode applies the overrides that the broadcaster configured in the Twitch UX. If the broadcaster hasn’t configured Shield Mode, it applies default overrides.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:shield\\_mode** scope. The user ID associated with the token must match the `moderator_id` in the query parameter.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:manage:shield\\_mode** scope for the user represented by the `moderator_id` query parameter.',
      tags: ['Moderation'],
      externalDocs: {
        description: 'Update Shield Mode Status',
        url: 'https://dev.twitch.tv/docs/api/reference#update-shield-mode-status',
      },
      operationId: 'update-shield-mode-status',
      responses: {
        '200': {
          description: 'Successfully updated the broadcaster’s Shield Mode status.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateShieldModeStatusResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\n```bash\ncurl -X PUT 'https://api.twitch.tv/helix/moderation/shield_mode?broadcaster_id=12345&moderator_id=98765' \\\n-H 'Authorization: Bearer kpvy3cjboypmiacwr0c19hotn5s' \\\n-H 'Client-Id: hof5gwx0su6owfn0yan9c87zr6t' \\\n-H 'Content-Type: application/json' \\\n-d '{\"is_active\":false}'\n```",
                  value: {
                    data: [
                      {
                        is_active: false,
                        moderator_id: '98765',
                        moderator_name: 'SimplySimple',
                        moderator_login: 'simplysimple',
                        last_activated_at: '2022-07-26T17:16:03.123Z',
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
            '* The _broadcaster\\_id_ query parameter is required.\n* The ID in the _broadcaster\\_id_ query parameter is not valid.\n* The `is_active` field is required.\n* The value in the `is_active` field is not valid.',
        },
        '401': {
          description:
            '* The ID in _moderator\\_id_ must match the user ID in the user access token.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **moderator:manage:shield\\_mode** scope.\n* The access token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
        '403': {
          description: "* The user in _moderator\\_id_ is not one of the broadcaster's moderators.",
        },
      },
      security: [{ twitch_auth: ['moderator:manage:shield_mode'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcaster_id: Schema.String, moderator_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateShieldModeStatusBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/warnings',
    describeRoute({
      summary:
        'Warns a user in the specified broadcaster’s chat room, preventing them from chat interaction until the warning is acknowledged.',
      description:
        'Warns a user in the specified broadcaster’s chat room, preventing them from chat interaction until the warning is acknowledged. New warnings can be issued to a user when they already have a warning in the channel (new warning will replace old warning).\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:warnings** scope. The user ID associated with the token must match the `moderator_id` in the query parameter.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:manage:warnings** scope for the user represented by the `moderator_id` query parameter.',
      tags: ['Moderation'],
      externalDocs: {
        description: 'Warn Chat User',
        url: 'https://dev.twitch.tv/docs/api/reference#warn-chat-user',
      },
      operationId: 'warn-chat-user',
      responses: {
        '200': {
          description: 'Successfully warn a user.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WarnChatUserResponseSchema)),
              examples: {
                Example: {
                  description:
                    '_Request:_\n\n```bash\ncurl -X POST \'https://api.twitch.tv/helix/moderation/warnings?broadcaster_id=404040&moderator_id=404041\' \\\n-H \'Authorization: Bearer 4a4x78f5wqvkybms7mxfist3jmzul\' \\\n-H \'Client-Id: t214nt8z1rdtbj69hyarjvh5mi6fh\' \\\n-H \'Content-Type: application/json\' \\\n-d \'{"data": {"user_id":"9876","reason":"stop doing that!"}}\'\n```',
                  value: {
                    data: [
                      {
                        broadcaster_id: '404040',
                        user_id: '9876',
                        moderator_id: '404041',
                        reason: 'stop doing that!',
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
            '* The _broadcaster\\_id_ query parameter is required.\n* The _moderator\\_id_ query parameter is required.\n* The _user\\_id_ query parameter is required.\n* The _reason_ query parameter is required.\n* The text in the _reason_ field is too long.\n* The user specified in the _user\\_id_ may not be warned.',
        },
        '401': {
          description:
            '* The ID in _moderator\\_id_ must match the user ID in the user access token.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **moderator:manage:warnings** scope.\n* The access token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
        '403': {
          description: 'The user in _moderator\\_id_ is not one of the broadcaster’s moderators.',
        },
        '409': {
          description:
            'You may not update the user’s warning state while someone else is updating the state. For example, someone else is currently warning the user or the user is acknowledging an existing warning. Please retry your request.',
        },
        '429': {
          description:
            'The app has exceeded the number of requests it may make per minute for this broadcaster.',
        },
        '500': { description: 'Internal Server Error.' },
      },
      security: [{ twitch_auth: ['moderator:manage:warnings'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcaster_id: Schema.String, moderator_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(WarnChatUserBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/suspicious_users',
    describeRoute({
      summary: 'NEW Adds a suspicious user status to a chatter on the broadcaster’s channel.',
      description:
        'NEW Adds a suspicious user status to a chatter on the broadcaster’s channel.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:suspicious\\_users** scope.',
      tags: ['Moderation'],
      externalDocs: {
        description: 'Add Suspicious Status to Chat User',
        url: 'https://dev.twitch.tv/docs/api/reference#add-suspicious-status-to-chat-user',
      },
      operationId: 'add-suspicious-status-to-chat-user',
      responses: {
        '200': {
          description: 'Successfully applied a suspicious user status.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(AddSuspiciousStatusToChatUserResponseSchema),
              ),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nMark a user as RESTRICTED.\n\n```bash\ncurl -X POST 'https://api.twitch.tv/helix/moderation/suspicious_users?broadcaster_id=141981764&moderator_id=12826' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2' \\\n-H 'Content-Type: application/json' \\\n-d '{\n  \"user_id\": \"9876\",\n  \"status\": \"RESTRICTED\"\n}'\n```",
                  value: {
                    data: [
                      {
                        user_id: '9876',
                        broadcaster_id: '141981764',
                        moderator_id: '12826',
                        updated_at: '2025-12-01T23:08:18+00:00',
                        status: 'RESTRICTED',
                        types: ['MANUALLY_ADDED'],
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
            '* Validation errors: Missing required fields.\n* The ID in the broadcaster\\_id query parameter was not found.\n* The status specified was invalid. Must either be ACTIVE\\_MONITORING or RESTRICTED\n* The status update is not allowed for this user.',
        },
        '401': {
          description:
            '* The Authorization header is required and must specify user access token.\n* The user access token must include the **moderator:manage:suspicious\\_users** scope.\n* The OAuth token is not valid.\n* The ID in the Client-Id header must match the Client ID in the OAuth token.',
        },
        '403': {
          description:
            "* The user in the moderator\\_id query parameter is not one of the broadcaster's moderators.",
        },
      },
      security: [{ twitch_auth: ['moderator:manage:suspicious_users'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcaster_id: Schema.String, moderator_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AddSuspiciousStatusToChatUserBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/moderation/suspicious_users',
    describeRoute({
      summary: 'NEW Remove a suspicious user status from a chatter on broadcaster’s channel.',
      description:
        'NEW Remove a suspicious user status from a chatter on broadcaster’s channel.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:suspicious\\_users** scope.',
      tags: ['Moderation'],
      externalDocs: {
        description: 'Remove Suspicious Status From Chat User',
        url: 'https://dev.twitch.tv/docs/api/reference#remove-suspicious-status-from-chat-user',
      },
      operationId: 'remove-suspicious-status-from-chat-user',
      responses: {
        '200': {
          description: 'Successfully removed a suspicious user status.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(RemoveSuspiciousStatusFromChatUserResponseSchema),
              ),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nRemoves a suspicious user status from a user.\n\n```bash\ncurl -X DELETE 'https://api.twitch.tv/helix/moderation/suspicious_users?broadcaster_id=141981764&moderator_id=12826&user_id=9876' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        user_id: '9876',
                        broadcaster_id: '141981764',
                        moderator_id: '12826',
                        updated_at: '2025-12-01T23:08:18+00:00',
                        status: 'NO_TREATMENT',
                        types: ['MANUALLY_ADDED'],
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
            '* Validation errors: Missing required fields.\n* The ID in the broadcaster\\_id query parameter was not found.\n* The status update is not allowed for this user.',
        },
        '401': {
          description:
            '* The Authorization header is required and must specify user access token.\n* The user access token must include the **moderator:manage:suspicious\\_users** scope.\n* The OAuth token is not valid.\n* The ID in the Client-Id header must match the Client ID in the OAuth token.',
        },
        '403': {
          description:
            "* The user in the moderator\\_id query parameter is not one of the broadcaster's moderators.",
        },
      },
      security: [{ twitch_auth: ['moderator:manage:suspicious_users'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          user_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

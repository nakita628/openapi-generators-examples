import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  CreateCustomRewardsBodySchema,
  CreateCustomRewardsResponseSchema,
  GetCustomRewardResponseSchema,
  GetCustomRewardRedemptionResponseSchema,
  UpdateCustomRewardBodySchema,
  UpdateCustomRewardResponseSchema,
  UpdateRedemptionStatusBodySchema,
  UpdateRedemptionStatusResponseSchema,
} from '../components'

export const channelPointsHandler = new Hono()
  .get(
    '/channel_points/custom_rewards',
    describeRoute({
      summary: 'Gets a list of custom rewards that the specified broadcaster created.',
      description:
        'Gets a list of custom rewards that the specified broadcaster created.\n\n**NOTE**: A channel may offer a maximum of 50 rewards, which includes both enabled and disabled rewards.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:redemptions** or **channel:manage:redemptions** scope.',
      tags: ['Channel Points'],
      externalDocs: {
        description: 'Get Custom Reward',
        url: 'https://dev.twitch.tv/docs/api/reference#get-custom-reward',
      },
      operationId: 'get-custom-reward',
      responses: {
        '200': {
          description: 'Successfully retrieved the broadcaster’s list of custom rewards.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetCustomRewardResponseSchema)),
              examples: {
                'Example 1': {
                  description:
                    "_Request:_\n\nGets the broadcaster’s list of custom rewards.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/channel_points/custom_rewards?broadcaster_id=274637212'\n-H 'Client-Id: gx2pv4208cff0ig9ou7nk3riccffxt' \\\n-H 'Authorization: Bearer vjxv3i0l4zxru966wsnwji51tmpkj2'\n```",
                  value: {
                    data: [
                      {
                        broadcaster_name: 'torpedo09',
                        broadcaster_login: 'torpedo09',
                        broadcaster_id: '274637212',
                        id: '92af127c-7326-4483-a52b-b0da0be61c01',
                        image: null,
                        background_color: '#00E5CB',
                        is_enabled: true,
                        cost: 50000,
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
                          url_1x: 'https://static-cdn.jtvnw.net/custom-reward-images/default-1.png',
                          url_2x: 'https://static-cdn.jtvnw.net/custom-reward-images/default-2.png',
                          url_4x: 'https://static-cdn.jtvnw.net/custom-reward-images/default-4.png',
                        },
                        should_redemptions_skip_request_queue: false,
                        redemptions_redeemed_current_stream: null,
                        cooldown_expires_at: null,
                      },
                    ],
                  },
                },
                'Example 2': {
                  description:
                    "_Request:_\n\nGets the list of custom rewards that the calling Client ID can manage.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/channel_points/custom_rewards?broadcaster_id=274637212&only_manageable_rewards=true'\n-H 'Client-Id: gx2pv4208cff0ig9ou7nk3riccffxt' \\\n-H 'Authorization: Bearer vjxv3i0l4zxru966wsnwji51tmpkj2'​​​​​​​\n```",
                  value: {
                    data: [
                      {
                        broadcaster_name: 'torpedo09',
                        broadcaster_id: '274637212',
                        id: '92af127c-7326-4483-a52b-b0da0be61c01',
                        image: null,
                        background_color: '#00E5CB',
                        is_enabled: true,
                        cost: 50000,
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
                          url_1x: 'https://static-cdn.jtvnw.net/custom-reward-images/default-1.png',
                          url_2x: 'https://static-cdn.jtvnw.net/custom-reward-images/default-2.png',
                          url_4x: 'https://static-cdn.jtvnw.net/custom-reward-images/default-4.png',
                        },
                        should_redemptions_skip_request_queue: false,
                        redemptions_redeemed_current_stream: null,
                        cooldown_expires_at: null,
                      },
                    ],
                  },
                },
                'Example 3': {
                  description:
                    "_Request:_\n\nGets the specified custom reward.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/channel_points/custom_rewards?broadcaster_id=274637212&id=92af127c-7326-4483-a52b-b0da0be61c01'\n-H 'Client-Id: gx2pv4208cff0ig9ou7nk3riccffxt' \\\n-H 'Authorization: Bearer vjxv3i0l4zxru966wsnwji51tmpkj2'​​​​​​​​​​​​​​\n```",
                  value: {
                    data: [
                      {
                        broadcaster_name: 'torpedo09',
                        broadcaster_id: '274637212',
                        id: '92af127c-7326-4483-a52b-b0da0be61c01',
                        image: null,
                        background_color: '#00E5CB',
                        is_enabled: true,
                        cost: 50000,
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
                          url_1x: 'https://static-cdn.jtvnw.net/custom-reward-images/default-1.png',
                          url_2x: 'https://static-cdn.jtvnw.net/custom-reward-images/default-2.png',
                          url_4x: 'https://static-cdn.jtvnw.net/custom-reward-images/default-4.png',
                        },
                        should_redemptions_skip_request_queue: false,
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
            '* The Authorization header must specify a user access token.\n* The user access token must include the **channel:read:redemptions** scope.\n* The OAuth token is not valid.\n* The ID in the Client-Id header must match the Client ID in the OAuth token.',
        },
        '403': { description: '* The broadcaster is not a partner or affiliate.' },
        '404': {
          description:
            '* All of the custom rewards specified using the _id_ query parameter were not found.',
        },
        '500': {
          description:
            'An internal server error occurred. Please report this issue on [our issue tracker](https://github.com/twitchdev/issues/).',
        },
      },
      security: [{ twitch_auth: ['channel:read:redemptions', 'channel:manage:redemptions'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          id: Schema.optionalKey(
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
          only_manageable_rewards: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channel_points/custom_rewards',
    describeRoute({
      summary: 'Creates a Custom Reward in the broadcaster’s channel.',
      description:
        'Creates a Custom Reward in the broadcaster’s channel. The maximum number of custom rewards per channel is 50, which includes both enabled and disabled rewards.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:redemptions** scope.',
      tags: ['Channel Points'],
      externalDocs: {
        description: 'Create Custom Rewards',
        url: 'https://dev.twitch.tv/docs/api/reference#create-custom-rewards',
      },
      operationId: 'create-custom-rewards',
      responses: {
        '200': {
          description: 'Successfully created the custom reward.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateCustomRewardsResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nCreates a custom reward.\n\n```bash\ncurl -X POST 'https://api.twitch.tv/helix/channel_points/custom_rewards?broadcaster_id=274637212' \\\n-H 'client-id: gx2pv4208cff0ig9ou7nk3riccffxt' \\\n-H 'Authorization: Bearer vjxv3i0l4zxru966wsnwji51tmpkj2' \\\n-H 'Content-Type: application/json' \\\n-d '{\n  \"title\":\"game analysis 1v1\",\n  \"cost\":50000\n}'\n```",
                  value: {
                    data: [
                      {
                        broadcaster_name: 'torpedo09',
                        broadcaster_login: 'torpedo09',
                        broadcaster_id: '274637212',
                        id: 'afaa7e34-6b17-49f0-a19a-d1e76eaaf673',
                        image: null,
                        background_color: '#00E5CB',
                        is_enabled: true,
                        cost: 50000,
                        title: 'game analysis 1v1',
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
                          url_1x: 'https://static-cdn.jtvnw.net/custom-reward-images/default-1.png',
                          url_2x: 'https://static-cdn.jtvnw.net/custom-reward-images/default-2.png',
                          url_4x: 'https://static-cdn.jtvnw.net/custom-reward-images/default-4.png',
                        },
                        should_redemptions_skip_request_queue: false,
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
            "* The request exceeds the maximum number of rewards allowed per channel.\n* The _broadcaster\\_id_ query parameter is required.\n* The `title` field is required.\n* The `title` must contain a minimum of 1 character and a maximum of 45 characters.\n* The `title` must be unique amongst all of the broadcaster's custom rewards.\n* The `cost` field is required.\n* The `cost` field must contain a minimum of 1 point.\n* The `prompt` field is limited to a maximum of 200 characters.\n* If `is_max_per_stream_enabled` is **true**, the minimum value for `max_per_stream` is 1.\n* If `is_max_per_user_per_stream_enabled` is **true**, the minimum value for `max_per_user_per_stream` is 1.\n* If `is_global_cooldown_enabled` is **true**, the minimum value for `global_cooldown_seconds` is 1.",
        },
        '401': {
          description:
            '* The Authorization header is required and must specify a user access token.\n* The user access token is missing the **channel:manage:redemptions** scope.\n* The OAuth token is not valid.\n* The ID in the Client-Id header must match the Client ID in the OAuth token.',
        },
        '403': { description: '* The broadcaster is not a partner or affiliate.' },
        '500': {
          description:
            'An internal server error occurred. Please report this issue on [our issue tracker](https://github.com/twitchdev/issues/).',
        },
      },
      security: [{ twitch_auth: ['channel:manage:redemptions'] }],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateCustomRewardsBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channel_points/custom_rewards',
    describeRoute({
      summary: 'Deletes a custom reward that the broadcaster created.',
      description:
        'Deletes a custom reward that the broadcaster created.\n\nThe app used to create the reward is the only app that may delete it. If the reward’s redemption status is UNFULFILLED at the time the reward is deleted, its redemption status is marked as FULFILLED.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:redemptions** scope.',
      tags: ['Channel Points'],
      externalDocs: {
        description: 'Delete Custom Reward',
        url: 'https://dev.twitch.tv/docs/api/reference#delete-custom-reward',
      },
      operationId: 'delete-custom-reward',
      responses: {
        '204': {
          description:
            "Successfully deleted the custom reward.\n\n__Examples__\n\n_Request:_\n\nDeletes the specified custom reward.\n\n```bash\ncurl -X DELETE 'https://api.twitch.tv/helix/channel_points/custom_rewards?broadcaster_id=274637212&id=b045196d-9ce7-4a27-a9b9-279ed341ab28' \\\n-H 'Client-Id: gx2pv4208cff0ig9ou7nk3riccffxt' \\\n-H 'Authorization: Bearer vjxv3i0l4zxru966wsnwji51tmpkj2'\n```",
        },
        '400': {
          description:
            '* The _broadcaster\\_id_ query parameter is required.\n* The _id_ query parameter is required.',
        },
        '401': {
          description:
            '* The Authorization header is required and must specify a user access token.\n* The user access token must include the **channel:manage:redemptions** scope.\n* The OAuth token is not valid.\n* The ID in the Client-Id header must match the Client ID in the OAuth token.',
        },
        '403': {
          description:
            '* The ID in the Client-Id header must match the client ID used to create the custom reward.\n* The broadcaster is not a partner or affiliate.',
        },
        '404': {
          description: '* The custom reward specified in the _id_ query parameter was not found.',
        },
        '500': {
          description:
            'An internal server error occurred. Please report this issue on [our issue tracker](https://github.com/twitchdev/issues/).',
        },
      },
      security: [{ twitch_auth: ['channel:manage:redemptions'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcaster_id: Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/channel_points/custom_rewards',
    describeRoute({
      summary: 'Updates a custom reward.',
      description:
        'Updates a custom reward. The app used to create the reward is the only app that may update the reward.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:redemptions** scope.\n\n__Request Body:__\n\nThe body of the request should contain only the fields you’re updating.',
      tags: ['Channel Points'],
      externalDocs: {
        description: 'Update Custom Reward',
        url: 'https://dev.twitch.tv/docs/api/reference#update-custom-reward',
      },
      operationId: 'update-custom-reward',
      responses: {
        '200': {
          description: 'Successfully updated the custom reward.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateCustomRewardResponseSchema)),
              examples: {
                'Example 1': {
                  description:
                    "_Request:_\n\nDisables the specified custom reward.\n\n```bash\ncurl -X PATCH 'https://api.twitch.tv/helix/channel_points/custom_rewards?broadcaster_id=274637212&id=92af127c-7326-4483-a52b-b0da0be61c01' \\\n-H 'client-id: gx2pv4208cff0ig9ou7nk3riccffxt' \\\n-H 'Authorization: Bearer vjxv3i0l4zxru966wsnwji51tmpkj2' \\\n-H 'Content-Type: application/json' \\\n-d '{\n  \"is_enabled\": false\n }'\n```",
                  value: {
                    data: [
                      {
                        broadcaster_name: 'torpedo09',
                        broadcaster_login: 'torpedo09',
                        broadcaster_id: '274637212',
                        id: '92af127c-7326-4483-a52b-b0da0be61c01',
                        image: null,
                        background_color: '#00E5CB',
                        is_enabled: false,
                        cost: 30000,
                        title: 'game analysis 2v2',
                        prompt: '',
                        is_user_input_required: false,
                        max_per_stream_setting: { is_enabled: true, max_per_stream: 60 },
                        max_per_user_per_stream_setting: {
                          is_enabled: false,
                          max_per_user_per_stream: 0,
                        },
                        global_cooldown_setting: { is_enabled: false, global_cooldown_seconds: 0 },
                        is_paused: false,
                        is_in_stock: false,
                        default_image: {
                          url_1x: 'https://static-cdn.jtvnw.net/custom-reward-images/default-1.png',
                          url_2x: 'https://static-cdn.jtvnw.net/custom-reward-images/default-2.png',
                          url_4x: 'https://static-cdn.jtvnw.net/custom-reward-images/default-4.png',
                        },
                        should_redemptions_skip_request_queue: true,
                        redemptions_redeemed_current_stream: 60,
                        cooldown_expires_at: null,
                      },
                    ],
                  },
                },
                'Example 2': {
                  description:
                    "_Request:_\n\nUpdates the reward’s title.\n\n```bash\ncurl -X PATCH 'https://api.twitch.tv/helix/channel_points/custom_rewards?broadcaster_id=274637212&id=92af127c-7326-4483-a52b-b0da0be61c01' \\\n-H 'client-id: gx2pv4208cff0ig9ou7nk3riccffxt' \\\n-H 'Authorization: Bearer vjxv3i0l4zxru966wsnwji51tmpkj2' \\\n-H 'Content-Type: application/json' \\\n-d '{\n  \"title\": \"game analysis 2v2\"\n }'\n```",
                  value: {
                    data: [
                      {
                        broadcaster_name: 'torpedo09',
                        broadcaster_login: 'torpedo09',
                        broadcaster_id: '274637212',
                        id: '92af127c-7326-4483-a52b-b0da0be61c01',
                        image: null,
                        background_color: '',
                        is_enabled: false,
                        cost: 30000,
                        title: 'game analysis 2v2',
                        prompt: '',
                        is_user_input_required: false,
                        max_per_stream_setting: { is_enabled: true, max_per_stream: 60 },
                        max_per_user_per_stream_setting: {
                          is_enabled: false,
                          max_per_user_per_stream: 0,
                        },
                        global_cooldown_setting: { is_enabled: false, global_cooldown_seconds: 0 },
                        is_paused: false,
                        is_in_stock: true,
                        default_image: {
                          url_1x: 'https://static-cdn.jtvnw.net/custom-reward-images/default-1.png',
                          url_2x: 'https://static-cdn.jtvnw.net/custom-reward-images/default-2.png',
                          url_4x: 'https://static-cdn.jtvnw.net/custom-reward-images/default-4.png',
                        },
                        should_redemptions_skip_request_queue: true,
                        redemptions_redeemed_current_stream: 60,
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
            "ul>\n* The _broadcaster\\_id_ query parameter is required.\n* The _id_ query parameter is required.\n* The `title` must contain a minimum of 1 character and a maximum of 45 characters.\n* The `title` must be unique amongst all of the broadcaster's custom rewards.\n* The `cost` field must contain a minimum of 1 point.\n* The `prompt` field is limited to a maximum of 200 characters.\n* If `is_max_per_stream_enabled` is **true**, the minimum value for `max_per_stream` is 1.\n* If `is_max_per_user_per_stream_enabled` is **true**, the minimum value for `max_per_user_per_stream` is 1.\n* If `is_global_cooldown_enabled` is **true**, the minimum value for `global_cooldown_seconds` is 1 and the maximum is 604800.",
        },
        '401': {
          description:
            '* The Authorization header is required and must specify a user access token.\n* The user access token must include the **channel:manage:redemptions** scope.\n* The OAuth token is not valide.\n* The ID in the Client-Id header must match the Client ID in the OAuth token.',
        },
        '403': {
          description:
            '* The ID in the Client-Id header must match the client ID used to create the custom reward.\n* The broadcaster is not a partner or affiliate.',
        },
        '404': {
          description: '* The custom reward specified in the _id_ query parameter was not found.',
        },
        '500': {
          description:
            'An internal server error occurred. Please report this issue on [our issue tracker](https://github.com/twitchdev/issues/).',
        },
      },
      security: [{ twitch_auth: ['channel:manage:redemptions'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcaster_id: Schema.String, id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateCustomRewardBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channel_points/custom_rewards/redemptions',
    describeRoute({
      summary: 'Gets a list of redemptions for a custom reward.',
      description:
        'Gets a list of redemptions for the specified custom reward. The app used to create the reward is the only app that may get the redemptions.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:redemptions** or **channel:manage:redemptions** scope.',
      tags: ['Channel Points'],
      externalDocs: {
        description: 'Get Custom Reward Redemption',
        url: 'https://dev.twitch.tv/docs/api/reference#get-custom-reward-redemption',
      },
      operationId: 'get-custom-reward-redemption',
      responses: {
        '200': {
          description: 'Successfully retrieved the list of redeemed custom rewards.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetCustomRewardRedemptionResponseSchema)),
              examples: {
                'Example 1': {
                  description:
                    "_Request:_\n\nGets the list of redemptions that were canceled for the specified reward.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/channel_points/custom_rewards/redemptions?broadcaster_id=274637212&reward_id=92af127c-7326-4483-a52b-b0da0be61c01&status=CANCELED' \\\n-H 'Client-Id: gx2pv4208cff0ig9ou7nk3riccffxt' \\\n-H 'Authorization: Bearer vjxv3i0l4zxru966wsnwji51tmpkj2'\n```",
                  value: {
                    data: [
                      {
                        broadcaster_name: 'torpedo09',
                        broadcaster_login: 'torpedo09',
                        broadcaster_id: '274637212',
                        id: '17fa2df1-ad76-4804-bfa5-a40ef63efe63',
                        user_login: 'torpedo09',
                        user_id: '274637212',
                        user_name: 'torpedo09',
                        user_input: '',
                        status: 'CANCELED',
                        redeemed_at: '2020-07-01T18:37:32Z',
                        reward: {
                          id: '92af127c-7326-4483-a52b-b0da0be61c01',
                          title: 'game analysis',
                          prompt: '',
                          cost: 50000,
                        },
                      },
                    ],
                    pagination: {
                      cursor:
                        'eyJiIjpudWxsLCJhIjp7IkN1cnNvciI6Ik1UZG1ZVEprWmpFdFlXUTNOaTAwT0RBMExXSm1ZVFV0WVRRd1pXWTJNMlZtWlRZelgxOHlNREl3TFRBM0xUQXhWREU0T2pNM09qTXlMakl6TXpFeU56RTFOMW89In19',
                    },
                  },
                },
                'Example 2': {
                  description:
                    "_Request:_\n\nGets redemptions by ID.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/channel_points/custom_rewards/redemptions?broadcaster_id=274637212&reward_id=92af127c-7326-4483-a52b-b0da0be61c01&id=17fa2df1-ad76-4804-bfa5-a40ef63efe63' \\\n-H 'Client-Id: gx2pv4208cff0ig9ou7nk3riccffxt' \\\n-H 'Authorization: Bearer vjxv3i0l4zxru966wsnwji51tmpkj2'\n```",
                  value: {
                    data: [
                      {
                        broadcaster_name: 'torpedo09',
                        broadcaster_login: 'torpedo09',
                        broadcaster_id: '274637212',
                        id: '17fa2df1-ad76-4804-bfa5-a40ef63efe63',
                        user_id: '274637212',
                        user_name: 'torpedo09',
                        user_input: '',
                        status: 'CANCELED',
                        redeemed_at: '2020-07-01T18:37:32Z',
                        reward: {
                          id: '92af127c-7326-4483-a52b-b0da0be61c01',
                          title: 'game analysis',
                          prompt: '',
                          cost: 50000,
                        },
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
            "* The _broadcaster\\_id_ query parameter is required.\n* The _reward\\_id_ query parameter is required.\n* The _status_ query parameter is required if you didn't specify the _id_ query parameter.\n* The value in the _status_ query parameter is not valid.\n* The value in the _sort_ query parameter is not valid.",
        },
        '401': {
          description:
            '* The Authorization header is required and must specify a user access token.\n* The user access token must include the **channel:read:redemptions** scope.\n* The OAuth token is not valid.\n* The ID in the Client-Id header must match the Client ID in the OAuth token.',
        },
        '403': {
          description:
            '* The ID in the Client-Id header must match the client ID used to create the custom reward.\n* The broadcaster is not a partner or affiliate.',
        },
        '404': {
          description:
            '* All of the redemptions specified using the _id_ query parameter were not found.',
        },
        '500': { description: '' },
      },
      security: [{ twitch_auth: ['channel:read:redemptions', 'channel:manage:redemptions'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          reward_id: Schema.String,
          status: Schema.optionalKey(Schema.Literals(['CANCELED', 'FULFILLED', 'UNFULFILLED'])),
          id: Schema.optionalKey(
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
          sort: Schema.optionalKey(Schema.Literals(['OLDEST', 'NEWEST'])),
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
    '/channel_points/custom_rewards/redemptions',
    describeRoute({
      summary: 'Updates a redemption’s status.',
      description:
        'Updates a redemption’s status. You may update a redemption only if its status is UNFULFILLED. The app used to create the reward is the only app that may update the redemption.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:redemptions** scope.',
      tags: ['Channel Points'],
      externalDocs: {
        description: 'Update Redemption Status',
        url: 'https://dev.twitch.tv/docs/api/reference#update-redemption-status',
      },
      operationId: 'update-redemption-status',
      responses: {
        '200': {
          description: 'Successfully updated the redemption’s status.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateRedemptionStatusResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nUpdates a redemption’s status.\n\n```bash\ncurl -X PATCH 'https://api.twitch.tv/helix/channel_points/custom_rewards/redemptions?broadcaster_id=274637212&reward_id=92af127c-7326-4483-a52b-b0da0be61c01&id=17fa2df1-ad76-4804-bfa5-a40ef63efe63' \\\n-H 'Client-Id: gx2pv4208cff0ig9ou7nk3riccffxt' \\\n-H 'Authorization: Bearer vjxv3i0l4zxru966wsnwji51tmpkj2' \\\n-H 'Content-Type: application/json' \\\n-d '{\n  \"status\": \"CANCELED\"\n}'\n```",
                  value: {
                    data: [
                      {
                        broadcaster_name: 'torpedo09',
                        broadcaster_login: 'torpedo09',
                        broadcaster_id: '274637212',
                        id: '17fa2df1-ad76-4804-bfa5-a40ef63efe63',
                        user_id: '274637212',
                        user_name: 'torpedo09',
                        user_login: 'torpedo09',
                        user_input: '',
                        status: 'CANCELED',
                        redeemed_at: '2020-07-01T18:37:32Z',
                        reward: {
                          id: '92af127c-7326-4483-a52b-b0da0be61c01',
                          title: 'game analysis',
                          prompt: '',
                          cost: 50000,
                        },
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
            '* The _broadcaster\\_id_ query parameter is required.\n* The _reward\\_id_ query parameter is required.\n* The _id_ query parameter is required.\n* The value in the _status_ query parameter is not valid.',
        },
        '401': {
          description:
            '* The Authorization header is required and must specify a user access token.\n* The user access token must include the **channel:manage:redemptions** scope.\n* The OAuth token is not valid.\n* The ID in the Client-Id header must match the Client ID in the OAuth token.',
        },
        '403': {
          description:
            '* The ID in the Client-Id header must match the client ID used to create the custom reward.\n* The broadcaster is not a partner or affiliate.',
        },
        '404': {
          description:
            "* The custom reward specified in the _reward\\_id_ query parameter was not found.\n* The redemptions specified using the _id_ query parameter were not found or their statuses weren't marked as UNFULFILLED.",
        },
        '500': {
          description:
            'An internal server error occurred. Please report this issue on [our issue tracker](https://github.com/twitchdev/issues/).',
        },
      },
      security: [{ twitch_auth: ['channel:manage:redemptions'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          broadcaster_id: Schema.String,
          reward_id: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateRedemptionStatusBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )

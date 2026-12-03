import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TopicsPolicySchema, SubscriptionPropertySchema } from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    sValidator(
      'query',
      z.object({
        client_gravatar: z.stringbool().default(true).exactOptional(),
        include_custom_profile_fields: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    sValidator(
      'form',
      z.object({
        email: z
          .string()
          .meta({
            description: 'The email address of the new user.\n',
            examples: ['username@example.com'],
          }),
        password: z
          .string()
          .meta({ description: 'The password of the new user.\n', examples: ['abcd1234'] }),
        full_name: z
          .string()
          .meta({ description: 'The full name of the new user.\n', examples: ['New User'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/reactivate',
    sValidator(
      'param',
      z.object({
        user_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/status',
    sValidator(
      'param',
      z.object({
        user_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/status',
    sValidator(
      'param',
      z.object({
        user_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'form',
      z.object({
        status_text: z
          .string()
          .meta({
            description:
              "The text content of the status message. Sending the empty string\nwill clear the user's status.\n\n**Note**: The limit on the size of the message is 60 Unicode code points.\n",
            examples: ['on vacation'],
          })
          .exactOptional(),
        emoji_name: z
          .string()
          .meta({
            description:
              'The name for the emoji to associate with this status.\n\n**Changes**: New in Zulip 5.0 (feature level 86).\n',
            examples: ['car'],
          })
          .exactOptional(),
        emoji_code: z
          .string()
          .meta({
            description:
              'A unique identifier, defining the specific emoji codepoint requested,\nwithin the namespace of the `reaction_type`.\n\n**Changes**: New in Zulip 5.0 (feature level 86).\n',
            examples: ['1f697'],
          })
          .exactOptional(),
        reaction_type: z
          .string()
          .meta({
            description:
              'A string indicating the type of emoji. Each emoji `reaction_type`\nhas an independent namespace for values of `emoji_code`.\n\nMust be one of the following values:\n\n- `unicode_emoji` : In this namespace, `emoji_code` will be a\n  dash-separated hex encoding of the sequence of Unicode codepoints\n  that define this emoji in the Unicode specification.\n\n- `realm_emoji` : In this namespace, `emoji_code` will be the ID of\n  the uploaded [custom emoji](/help/custom-emoji).\n\n- `zulip_extra_emoji` : These are special emoji included with Zulip.\n  In this namespace, `emoji_code` will be the name of the emoji (e.g.\n  "zulip").\n\n**Changes**: New in Zulip 5.0 (feature level 86).\n',
            examples: ['unicode_emoji'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id_or_email/presence',
    sValidator('param', z.object({ user_id_or_email: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/me', (c) => { throw new Error('Not implemented') })
  .delete('/users/me', (c) => { throw new Error('Not implemented') })
  .post('/users/me/api_key/regenerate', (c) => { throw new Error('Not implemented') })
  .get('/users/me/alert_words', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/me/alert_words',
    sValidator(
      'form',
      z.object({
        alert_words: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              "An array of strings to be added to the user's set of configured\nalert words. Strings already present in the user's set of alert words\nalready are ignored.\n\nAlert words are case insensitive.\n",
            examples: [['foo', 'bar']],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/me/alert_words',
    sValidator(
      'form',
      z.object({
        alert_words: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              "An array of strings to be removed from the user's set of configured\nalert words. Strings that are not in the user's set of alert words\nare ignored.\n",
            examples: [['foo']],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/me/presence',
    sValidator(
      'form',
      z.object({
        last_update_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              "The identifier that specifies what presence data the client already\nhas received, which allows the server to only return more recent\nuser presence data.\n\nThis should be set to `-1` during initialization of the client in\norder to fetch all user presence data, unless the client is obtaining\ninitial user presence metadata from the\n[`POST /register`](/api/register-queue) endpoint.\n\nIn subsequent queries to this endpoint, this value should be set to the\nmost recent value of `presence_last_update_id` returned by the server\nin this endpoint's response, which implements incremental fetching\nof user presence data.\n\nWhen this parameter is passed, the user presence data in the response\nwill always be in the modern format.\n\n**Changes**: New in Zulip 9.0 (feature level 263). Previously, the\nserver sent user presence data for all users who had been active in the\nlast two weeks unconditionally.\n",
            examples: [5],
          })
          .exactOptional(),
        history_limit_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'Limits how far back in time to fetch user presence data. If not specified,\ndefaults to 14 days. A value of N means that the oldest presence data\nfetched will be from at most N days ago.\n\nNote that this is only useful during the initial user presence data fetch,\nas subsequent fetches should use the `last_update_id` parameter, which\nwill act as the limit on how much presence data is returned. `history_limit_days`\nis ignored if `last_update_id` is passed with a value greater than `0`,\nindicating that the client already has some presence data.\n\n**Changes**: New in Zulip 10.0 (feature level 288).\n',
            examples: [365],
          })
          .exactOptional(),
        new_user_input: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Whether the user has interacted with the client (e.g. moved the mouse,\nused the keyboard, etc.) since the previous presence request from this\nclient.\n\nThe server uses data from this parameter to implement certain [usage\nstatistics](/help/analytics).\n\nUser interface clients that might run in the background, without the\nuser ever interacting with them, should be careful to only pass `true`\nif the user has actually interacted with the client in order to avoid\ncorrupting usage statistics graphs.\n',
            examples: [false],
          })
          .exactOptional(),
        ping_only: z
          .stringbool()
          .default(false)
          .meta({
            description:
              "Whether the client is sending a ping-only request, meaning it only\nwants to update the user's presence `status` on the server.\n\nOtherwise, also requests the server return user presence data for all\nusers in the organization, which is further specified by the\n[`last_update_id`](#parameter-last_update_id) parameter.\n",
            examples: [false],
          })
          .exactOptional(),
        slim_presence: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Legacy parameter for configuring the format (modern or legacy) in\nwhich the server will return user presence data for the organization.\n\nModern clients should use\n[`last_update_id`](#parameter-last_update_id), which guarantees that\nuser presence data will be returned in the modern format, and\nshould not pass this parameter as `true` unless interacting with an\nolder server.\n\nLegacy clients that do not yet support `last_update_id` may use the\nvalue of `true` to request the modern format for user presence data.\n\n**Note**: The legacy format for user presence data will be removed\nentirely in a future release.\n\n**Changes**: **Deprecated** in Zulip 9.0 (feature level 263). Using\nthe modern `last_update_id` parameter is the recommended way to\nrequest the modern format for user presence data.\n\nNew in Zulip 3.0 (no feature level as it was an unstable API at that\npoint).\n',
            examples: [false],
            deprecated: true,
          })
          .exactOptional(),
        status: z
          .enum(['idle', 'active'])
          .meta({
            description:
              'The status of the user on this client.\n\nClients should report the user as `"active"` on this device if the client\nknows that the user is presently using the device (and thus would\npotentially see a notification immediately), even if the user\nhas not directly interacted with the Zulip client.\n\nOtherwise, it should report the user as `"idle"`.\n\nSee the related [`new_user_input`](#parameter-new_user_input) parameter\nfor how a client should report whether the user is actively using the\nZulip client.\n',
            examples: ['active'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/me/profile_data',
    sValidator(
      'form',
      z.strictObject({
        data: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .meta({
            description:
              'An array of custom profile field IDs to remove any data set for\nthe user.\n',
            examples: [[1]],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/me/profile_data',
    sValidator(
      'form',
      z.strictObject({
        data: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.strictObject({
                id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({ description: 'The ID of the custom profile field to update.\n' }),
                value: z
                  .union([
                    z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'A string value that matches the [type of the custom profile\nfield](/help/custom-profile-fields#profile-field-types), e.g., if the\nprofile field type is a link then the string must be a URL.\n',
                      }),
                    z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          ),
                        ),
                      )
                      .meta({
                        description:
                          'An array of integer user IDs, which is for the **Users** type of\n[custom profile field](/help/custom-profile-fields#profile-field-types).\n',
                      }),
                  ])
                  .meta({
                    description:
                      'The new value for the user of the specified custom profile field.\n\nIf null, then any value already set for the specified custom\nprofile field will be removed.\n',
                  }),
              }),
            ),
          )
          .meta({
            description:
              'An array of objects describing updates to the custom profile\nfield data for the user.\n',
            examples: [
              [
                { id: 4, value: '0' },
                { id: 5, value: '1909-04-05' },
              ],
            ],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/me/status',
    sValidator(
      'form',
      z.object({
        status_text: z
          .string()
          .meta({
            description:
              "The text content of the status message. Sending the empty string\nwill clear the user's status.\n\n**Note**: The limit on the size of the message is 60 Unicode code points.\n",
            examples: ['on vacation'],
          })
          .exactOptional(),
        away: z
          .stringbool()
          .meta({
            description:
              'Whether the user should be marked as "away".\n\n**Changes**: Deprecated in Zulip 6.0 (feature level 148);\nstarting with that feature level, `away` is a legacy way to\naccess the user\'s `presence_enabled` setting, with\n`away = !presence_enabled`. To be removed in a future release.\n',
            examples: [true],
            deprecated: true,
          })
          .exactOptional(),
        emoji_name: z
          .string()
          .meta({
            description:
              'The name for the emoji to associate with this status.\n\n**Changes**: New in Zulip 5.0 (feature level 86).\n',
            examples: ['car'],
          })
          .exactOptional(),
        emoji_code: z
          .string()
          .meta({
            description:
              'A unique identifier, defining the specific emoji codepoint requested,\nwithin the namespace of the `reaction_type`.\n\n**Changes**: New in Zulip 5.0 (feature level 86).\n',
            examples: ['1f697'],
          })
          .exactOptional(),
        reaction_type: z
          .string()
          .meta({
            description:
              'A string indicating the type of emoji. Each emoji `reaction_type`\nhas an independent namespace for values of `emoji_code`.\n\nMust be one of the following values:\n\n- `unicode_emoji` : In this namespace, `emoji_code` will be a\n  dash-separated hex encoding of the sequence of Unicode codepoints\n  that define this emoji in the Unicode specification.\n\n- `realm_emoji` : In this namespace, `emoji_code` will be the ID of\n  the uploaded [custom emoji](/help/custom-emoji).\n\n- `zulip_extra_emoji` : These are special emoji included with Zulip.\n  In this namespace, `emoji_code` will be the name of the emoji (e.g.\n  "zulip").\n\n**Changes**: New in Zulip 5.0 (feature level 86).\n',
            examples: ['unicode_emoji'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me/:stream_id/topics',
    sValidator(
      'param',
      z.object({
        stream_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({ allow_empty_topic_name: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me/subscriptions',
    sValidator(
      'query',
      z.object({
        include_subscribers: z.enum(['true', 'false', 'partial']).default('false').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/me/subscriptions',
    sValidator(
      'form',
      z.object({
        subscriptions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .strictObject({
                  name: z
                    .string()
                    .meta({
                      description:
                        'The name of the channel.\n\nClients should use the `max_stream_name_length` returned by the\n[`POST /register`](/api/register-queue) endpoint to determine\nthe maximum channel name length.\n',
                    }),
                  description: z
                    .string()
                    .meta({
                      description:
                        'The [description](/help/change-the-channel-description)\nto use for a new channel being created, in text/markdown format.\n\nSee the help center article on [message\nformatting](/help/format-your-message-using-markdown)\nfor details on Zulip-flavored Markdown.\n\nClients should use the `max_stream_description_length` returned\nby the [`POST /register`](/api/register-queue) endpoint to\ndetermine the maximum channel description length.\n',
                    })
                    .exactOptional(),
                  color: z
                    .string()
                    .meta({
                      description:
                        "The hex value of the user's display color for the channel.\nThe server will return an error if the value is not a valid\nhex color code.\n\nThis color is only applied to subscriptions that are newly\ncreated by this request. Users who are already subscribed to\nthe channel, or who were subscribed to it in the past, keep\ntheir existing display color. If this key is omitted, the\nserver assigns each new subscriber a display color, preferring\none that they are not already using for another channel.\n\nSome clients compute a placeholder color when displaying the\ncurrent user's unsubscribed channels so that they don't all\nshow up in a list with the same color. If a client does this,\nthen it should pass the placeholder color here so that the\nchannel's color doesn't change when the current user is\nsubscribed.\n",
                    })
                    .exactOptional(),
                })
                .meta({
                  examples: [
                    {
                      'no-description': { value: { name: 'Verona' } },
                      'with-description': {
                        value: { name: 'Verona', description: 'Italian city' },
                      },
                      'with-color': { value: { name: 'Verona', color: '#e79ab5' } },
                    },
                  ],
                }),
            ),
          )
          .meta({
            description:
              'An array of objects containing information about the\nchannels that users will be subscribed to.\n\nFor each channel, there must be a key `name` and value\nspecifying the name of the channel. If a channel with that\nname does not exist, then a new channel is created.\n',
            examples: [[{ name: 'Verona', description: 'Italian city' }]],
          }),
        principals: z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
              ),
            ),
          ])
          .meta({
            description:
              'A list of user IDs (preferred) or Zulip API email\naddresses of the users to be subscribed to or unsubscribed\nfrom the channels specified in the `subscriptions` parameter.\n\nIf not provided, then the requesting user/bot will be\nsubscribed/unsubscribed from the specified channels.\n\n**Changes**: Before Zulip 3.0 (feature level 9), only the\nZulip API email address string format was supported.\n',
            examples: [[11]],
          })
          .exactOptional(),
        authorization_errors_fatal: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'A boolean specifying whether authorization errors (such as when the\nrequesting user is not authorized to access a private channel) should be\nconsidered fatal or not. When `true`, an authorization error is reported\nas such. When set to `false`, the response will be a 200 and any channels\nwhere the request encountered an authorization error will be listed\nin the `unauthorized` key.\n',
            examples: [false],
          })
          .exactOptional(),
        announce: z
          .stringbool()
          .default(false)
          .meta({
            description:
              "If one of the channels specified did not exist previously and is thus created\nby this call, this determines whether [notification bot](/help/configure-automated-notices)\nwill send an announcement about the new channel's creation.\n",
            examples: [true],
          })
          .exactOptional(),
        invite_only: z
          .stringbool()
          .default(false)
          .meta({
            description:
              "As described above, this endpoint will create a new channel if passed\na channel name that doesn't already exist. This parameters and the ones\nthat follow are used to request an initial configuration of a created\nchannel; they are ignored for channels that already exist.\n\nThis parameter determines whether any newly created channels will be\nprivate channels.\n",
            examples: [true],
          })
          .exactOptional(),
        is_web_public: z
          .stringbool()
          .default(false)
          .meta({
            description:
              "This parameter determines whether any newly created channels will be\nweb-public channels.\n\nNote that creating web-public channels requires the\n`WEB_PUBLIC_STREAMS_ENABLED` [server setting][server-settings]\nto be enabled on the Zulip server in question, the organization\nto have enabled the `enable_spectator_access` realm setting, and\nthe current use to have permission under the organization's\n`can_create_web_public_channel_group` realm setting.\n\n[server-settings]: https://zulip.readthedocs.io/en/stable/production/settings.html\n\n**Changes**: New in Zulip 5.0 (feature level 98).\n",
            examples: [true],
          })
          .exactOptional(),
        is_default_stream: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'This parameter determines whether any newly created channels will be\nadded as [default channels][default-channels] for new users joining\nthe organization.\n\n[default-channels]: /help/set-default-channels-for-new-users\n\n**Changes**: New in Zulip 8.0 (feature level 200). Previously, default channel status\ncould only be changed using the [dedicated API endpoint](/api/add-default-stream).\n',
            examples: [true],
          })
          .exactOptional(),
        history_public_to_subscribers: z
          .stringbool()
          .meta({
            description:
              "Whether the channel's message history should be available to\nnewly subscribed members, or users can only access messages\nthey actually received while subscribed to the channel.\n\nCorresponds to the shared history option for\n[private channels](/help/channel-permissions#private-channels).\n",
            examples: [false],
          })
          .exactOptional(),
        message_retention_days: z
          .union([
            z.string(),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ])
          .meta({
            description:
              'Number of days that messages sent to this channel will be stored\nbefore being automatically deleted by the [message retention\npolicy](/help/message-retention-policy). Two special string format\nvalues are supported:\n\n- `"realm_default"`: Return to the organization-level setting.\n- `"unlimited"`: Retain messages forever.\n\n**Changes**: Prior to Zulip 5.0 (feature level 91), retaining\nmessages forever was encoded using `"forever"` instead of\n`"unlimited"`.\n\nNew in Zulip 3.0 (feature level 17).\n',
            examples: ['20'],
          })
          .exactOptional(),
        default_push_notifications: z
          .stringbool()
          .meta({
            description:
              "Whether mobile push notifications will be enabled by default when a\nuser first subscribes to this channel, potentially overriding the\nuser's [default mobile notification\nsetting](/help/channel-notifications#configure-default-notifications-for-all-channels)\nfor channel messages.\n\nBecause this default is applied only the first time a user\nsubscribes, unsubscribing and resubscribing a user does not reset\ntheir preference to this channel default.\n\nOnly organization administrators can set or modify this value.\n\n**Changes**: New in Zulip 13.0 (feature level 507).\n",
            examples: [true],
          })
          .exactOptional(),
        topics_policy: TopicsPolicySchema.exactOptional(),
        can_add_subscribers_group: z
          .intersection(
            z.union([
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({
                  description:
                    'The ID of the [user group](/help/user-groups) with this permission.\n',
                }),
              z
                .strictObject({
                  direct_members: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                    })
                    .exactOptional(),
                  direct_subgroups: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'An object with these fields:\n' }),
            ]),
            z
              .any()
              .meta({
                description:
                  'A [group-setting value][setting-values] defining the set of users\nwho have permission to add subscribers to this channel.\n\nUsers who can administer the channel or have similar realm-level\npermissions can add subscribers to a public channel regardless\nof the value of this setting.\n\nUsers in this group need not be subscribed to a private channel to\nadd subscribers to it.\n\nNote that a user must [have content access](/help/channel-permissions)\nto a channel and permission to administer the channel in order to\nmodify this setting.\n\n**Changes**: New in Zulip 10.0 (feature level 342). Previously, there was no\nchannel-level setting for this permission.\n\n[setting-values]: /api/group-setting-values\n',
              }),
          )
          .exactOptional(),
        can_remove_subscribers_group: z
          .intersection(
            z.union([
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({
                  description:
                    'The ID of the [user group](/help/user-groups) with this permission.\n',
                }),
              z
                .strictObject({
                  direct_members: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                    })
                    .exactOptional(),
                  direct_subgroups: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'An object with these fields:\n' }),
            ]),
            z
              .any()
              .meta({
                description:
                  'A [group-setting value][setting-values] defining the set of users\nwho have permission to remove subscribers from this channel.\n\nOrganization administrators can unsubscribe others from a channel as though\nthey were in this group without being explicitly listed here.\n\nNote that a user must have metadata access to a channel and permission\nto administer the channel in order to modify this setting.\n\n**Changes**: Prior to Zulip 10.0 (feature level 349), channel administrators\ncould not unsubscribe other users if they were not an organization\nadministrator or part of `can_remove_subscribers_group`. Realm administrators\nwere not allowed to unsubscribe other users from a private channel if they\nwere not subscribed to that channel.\n\nPrior to Zulip 10.0 (feature level 320), this value was always the integer\nID of a system group.\n\nBefore Zulip 8.0 (feature level 197), the `can_remove_subscribers_group`\nsetting was named `can_remove_subscribers_group_id`.\n\nNew in Zulip 6.0 (feature level 142).\n\n[setting-values]: /api/group-setting-values\n',
              }),
          )
          .exactOptional(),
        can_administer_channel_group: z
          .intersection(
            z.union([
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({
                  description:
                    'The ID of the [user group](/help/user-groups) with this permission.\n',
                }),
              z
                .strictObject({
                  direct_members: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                    })
                    .exactOptional(),
                  direct_subgroups: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'An object with these fields:\n' }),
            ]),
            z
              .any()
              .meta({
                description:
                  'A [group-setting value][setting-values] defining the set of users\nwho have permission to administer this channel.\n\nOrganization administrators can administer every channel as though they were\nin this group without being explicitly listed here.\n\nNote that a user must have metadata access to a channel and permission\nto administer the channel in order to modify this setting.\n\n**Changes**: Prior to Zulip 10.0 (feature level 349) a user needed to\n[have content access](/help/channel-permissions) to a channel in\norder to modify it. The exception to this rule was that organization\nadministrators can edit channel names and descriptions without\nhaving full access to the channel.\n\nNew in Zulip 10.0 (feature level 325). Prior to this\nchange, the permission to administer channels was limited to realm\nadministrators.\n\n[setting-values]: /api/group-setting-values\n',
              }),
          )
          .exactOptional(),
        can_delete_any_message_group: z
          .intersection(
            z.union([
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({
                  description:
                    'The ID of the [user group](/help/user-groups) with this permission.\n',
                }),
              z
                .strictObject({
                  direct_members: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                    })
                    .exactOptional(),
                  direct_subgroups: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'An object with these fields:\n' }),
            ]),
            z
              .any()
              .meta({
                description:
                  'A [group-setting value][setting-values] defining the set of users\nwho have permission to delete any message in the channel.\n\nNote that a user must [have content access](/help/channel-permissions) to a\nchannel in order to delete any message in the channel.\n\nUsers present in the organization-level `can_delete_any_message_group`\nsetting can always delete any message in the channel if they\n[have content access](/help/channel-permissions) to that channel.\n\n**Changes**: New in Zulip 11.0 (feature level 407). Prior to this\nchange, only the users in `can_delete_any_message_group` were able\ndelete any message in the organization.\n\n[setting-values]: /api/group-setting-values\n',
              }),
          )
          .exactOptional(),
        can_delete_own_message_group: z
          .intersection(
            z.union([
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({
                  description:
                    'The ID of the [user group](/help/user-groups) with this permission.\n',
                }),
              z
                .strictObject({
                  direct_members: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                    })
                    .exactOptional(),
                  direct_subgroups: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'An object with these fields:\n' }),
            ]),
            z
              .any()
              .meta({
                description:
                  'A [group-setting value][setting-values] defining the set of users\nwho have permission to delete the messages that they have sent in the channel.\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n\nNote that a user must [have content access](/help/channel-permissions) to a\nchannel in order to delete their own message in the channel.\n\nUsers with permission to delete any message in the channel\nand users present in the organization-level `can_delete_own_message_group` setting\ncan always delete their own messages in the channel if they\n[have content access](/help/channel-permissions) to that channel.\n\n**Changes**: New in Zulip 11.0 (feature level 407). Prior to this\nchange, only the users in the organization-level `can_delete_any_message_group`\nand `can_delete_own_message_group` settings were able delete their own messages in\nthe organization.\n\n[setting-values]: /api/group-setting-values\n',
              }),
          )
          .exactOptional(),
        can_move_messages_out_of_channel_group: z
          .intersection(
            z.union([
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({
                  description:
                    'The ID of the [user group](/help/user-groups) with this permission.\n',
                }),
              z
                .strictObject({
                  direct_members: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                    })
                    .exactOptional(),
                  direct_subgroups: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'An object with these fields:\n' }),
            ]),
            z
              .any()
              .meta({
                description:
                  'A [group-setting value][setting-values] defining the set of users\nwho have permission to move messages out of this channel.\n\nNote that a user must [have content access](/help/channel-permissions) to a\nchannel in order to move messages out of the channel.\n\nChannel administrators and users present in the organization-level\n`can_move_messages_between_channels_group` setting can always move messages\nout of the channel if they [have content access](/help/channel-permissions) to\nthe channel.\n\n**Changes**: New in Zulip 11.0 (feature level 396). Prior to this\nchange, only the users in `can_move_messages_between_channels_group` were able\nmove messages between channels.\n\n[setting-values]: /api/group-setting-values\n',
              }),
          )
          .exactOptional(),
        can_move_messages_within_channel_group: z
          .intersection(
            z.union([
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({
                  description:
                    'The ID of the [user group](/help/user-groups) with this permission.\n',
                }),
              z
                .strictObject({
                  direct_members: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                    })
                    .exactOptional(),
                  direct_subgroups: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'An object with these fields:\n' }),
            ]),
            z
              .any()
              .meta({
                description:
                  'A [group-setting value][setting-values] defining the set of users\nwho have permission to move messages within this channel.\n\nNote that a user must [have content access](/help/channel-permissions) to a\nchannel in order to move messages within the channel.\n\nChannel administrators and users present in the organization-level\n`can_move_messages_between_topics_group` setting can always move messages\nwithin the channel if they [have content access](/help/channel-permissions) to\nthe channel.\n\n**Changes**: New in Zulip 11.0 (feature level 396). Prior to this\nchange, only the users in `can_move_messages_between_topics_group` were able\nmove messages between topics of a channel.\n\n[setting-values]: /api/group-setting-values\n',
              }),
          )
          .exactOptional(),
        can_send_message_group: z
          .intersection(
            z.union([
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({
                  description:
                    'The ID of the [user group](/help/user-groups) with this permission.\n',
                }),
              z
                .strictObject({
                  direct_members: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                    })
                    .exactOptional(),
                  direct_subgroups: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'An object with these fields:\n' }),
            ]),
            z
              .any()
              .meta({
                description:
                  'A [group-setting value][setting-values] defining the set of users\nwho have permission to post in this channel.\n\nNote that a user must have metadata access to a channel and permission\nto administer the channel in order to modify this setting.\n\nNote that using this permission to send a message to a new topic requires\nalso having permission to create new topics in the channel.\n\n**Changes**: New in Zulip 10.0 (feature level 333). Previously\n`stream_post_policy` field used to control the permission to\npost in the channel.\n\n[setting-values]: /api/group-setting-values\n',
              }),
          )
          .exactOptional(),
        can_subscribe_group: z
          .intersection(
            z.union([
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({
                  description:
                    'The ID of the [user group](/help/user-groups) with this permission.\n',
                }),
              z
                .strictObject({
                  direct_members: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                    })
                    .exactOptional(),
                  direct_subgroups: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'An object with these fields:\n' }),
            ]),
            z
              .any()
              .meta({
                description:
                  'A [group-setting value][setting-values] defining the set of users\nwho have permission to subscribe themselves to this channel.\n\nEveryone, excluding guests, can subscribe to any public channel\nirrespective of this setting.\n\nUsers in this group can subscribe to a private channel as well.\n\nNote that a user must [have content access](/help/channel-permissions)\nto a channel and permission to administer the channel in order to\nmodify this setting.\n\n**Changes**: New in Zulip 10.0 (feature level 357).\n\n[setting-values]: /api/group-setting-values\n',
              }),
          )
          .exactOptional(),
        can_resolve_topics_group: z
          .intersection(
            z.union([
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({
                  description:
                    'The ID of the [user group](/help/user-groups) with this permission.\n',
                }),
              z
                .strictObject({
                  direct_members: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                    })
                    .exactOptional(),
                  direct_subgroups: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'An object with these fields:\n' }),
            ]),
            z
              .any()
              .meta({
                description:
                  'A [group-setting value][setting-values] defining the set of users\nwho have permission to resolve topics in the channel.\n\nUsers who have similar realm-level permissions can resolve topics\nin a channel regardless of the value of this setting.\n\n**Changes**: New in Zulip 11.0 (feature level 402).\n\n[setting-values]: /api/group-setting-values\n',
              }),
          )
          .exactOptional(),
        can_create_topic_group: z
          .intersection(
            z.union([
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({
                  description:
                    'The ID of the [user group](/help/user-groups) with this permission.\n',
                }),
              z
                .strictObject({
                  direct_members: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                    })
                    .exactOptional(),
                  direct_subgroups: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'An object with these fields:\n' }),
            ]),
            z
              .any()
              .meta({
                description:
                  'A [group-setting value][setting-values] defining the set of users\nwho have permission to create a new topic in this channel.\n\nNote that using this permission requires also having permission to\nsend messages in the channel.\n\nNote that this must be the `role:everyone` [system group][system-groups]\nfor [private channels with protected history][private-channels].\n\n**Changes**: New in Zulip 12.0 (feature level 441). Previously,\nif you could send messages in a channel, you could create topics in\nthe channel.\n\n[setting-values]: /api/group-setting-values\n[private-channels]: /help/channel-permissions/#private-channels\n[system-groups]: /api/group-setting-values#system-groups\n',
              }),
          )
          .exactOptional(),
        folder_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'This parameter adds the newly created channel to the specified\n[channel folder](/help/channel-folders).\n\n**Changes**: New in Zulip 11.0 (feature level 389).\n',
            examples: [1],
          })
          .exactOptional(),
        send_new_subscription_messages: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'Whether any other users newly subscribed via this request should be\nsent a direct message, from Notification Bot, notifying them about their\nnew subscription.\n\nNo direct messages are sent for any channels that are created as part of\nthis request, regardless of the value of this parameter.\n\nThe server will never send direct messages when the total number of users\nwho were subscribed to channels in this request was more than the value\nof `max_bulk_subscription_messages`, which is available in the [`POST\n/register`](/api/register-queue) response.\n\n**Changes**: Before Zulip 11.0 (feature level 397), new subscribers\nwere always sent a Notification Bot direct message, which was unduly\nexpensive when bulk-subscribing thousands of users to a channel.\n',
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/me/subscriptions',
    sValidator(
      'form',
      z.object({
        subscriptions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'A list of channel names to unsubscribe from. This parameter is called\n`streams` in our Python API.\n',
            examples: [['Verona', 'Denmark']],
          }),
        principals: z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
              ),
            ),
          ])
          .meta({
            description:
              'A list of user IDs (preferred) or Zulip API email\naddresses of the users to be subscribed to or unsubscribed\nfrom the channels specified in the `subscriptions` parameter.\n\nIf not provided, then the requesting user/bot will be\nsubscribed/unsubscribed from the specified channels.\n\n**Changes**: Before Zulip 3.0 (feature level 9), only the\nZulip API email address string format was supported.\n',
            examples: [[11]],
          })
          .exactOptional(),
        send_messages_to_removed_subscribers: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'Whether other users unsubscribed via this request should be sent a\ndirect message, from Notification Bot, notifying them that they\nwere unsubscribed and by whom.\n\nThe server will never send direct messages when the total number of\nusers who were unsubscribed from channels in this request was more\nthan the value of `max_bulk_subscription_messages`, which is\navailable in the [`POST /register`](/api/register-queue) response.\n\n**Changes**: New in Zulip 13.0 (feature level 515).\n',
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/me/subscriptions/muted_topics',
    sValidator(
      'form',
      z.object({
        stream_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'The ID of the channel to access.\n\nClients must provide either `stream` or `stream_id` as a parameter\nto this endpoint, but not both.\n\n**Changes**: New in Zulip 2.0.0.\n',
            examples: [43],
          })
          .exactOptional(),
        stream: z
          .string()
          .meta({
            description:
              'The name of the channel to access.\n\nClients must provide either `stream` or `stream_id` as a parameter\nto this endpoint, but not both. Clients should use `stream_id`\ninstead of the `stream` parameter when possible.\n',
            examples: ['Denmark'],
          })
          .exactOptional(),
        topic: z
          .string()
          .meta({
            description:
              'The topic to (un)mute. Note that the request will succeed regardless of\nwhether any messages have been sent to the specified topic.\n\nClients should use the `max_topic_length` returned by the\n[`POST /register`](/api/register-queue) endpoint to determine\nthe maximum topic length.\n',
            examples: ['dinner'],
          }),
        op: z
          .enum(['add', 'remove'])
          .meta({
            description: 'Whether to mute (`add`) or unmute (`remove`) the provided topic.\n',
            examples: ['add'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/me/muted_users/:muted_user_id',
    sValidator(
      'param',
      z.object({
        muted_user_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/me/muted_users/:muted_user_id',
    sValidator(
      'param',
      z.object({
        muted_user_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/me/apns_device_token',
    sValidator(
      'form',
      z.object({
        token: z
          .string()
          .meta({ description: 'The token provided by the device.\n', examples: ['c0ffee'] }),
        appid: z
          .string()
          .meta({
            description:
              'The ID of the Zulip app that is making the request.\n\n**Changes**: In Zulip 8.0 (feature level 223), this parameter was made\nrequired. Previously, if it was unspecified, the server would use a default\nvalue (based on the `ZULIP_IOS_APP_ID` server setting, which\ndefaulted to `"org.zulip.Zulip"`).\n',
            examples: ['org.zulip.Zulip'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/me/apns_device_token',
    sValidator(
      'form',
      z.object({
        token: z
          .string()
          .meta({ description: 'The token provided by the device.\n', examples: ['c0ffee'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/me/android_gcm_reg_id',
    sValidator(
      'form',
      z.object({
        token: z
          .string()
          .meta({
            description: 'The token provided by the device.\n',
            examples: ['android-token'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/me/android_gcm_reg_id',
    sValidator(
      'form',
      z.object({
        token: z
          .string()
          .meta({
            description: 'The token provided by the device.\n',
            examples: ['android-token'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/subscriptions/:stream_id',
    sValidator(
      'param',
      z.object({
        user_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        stream_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/channels',
    sValidator(
      'param',
      z.object({
        user_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/me/avatar',
    sValidator(
      'form',
      z.strictObject({ file: z.file().meta({ examples: ['zerver/tests/images/img.png'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/users/me/avatar', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/me/subscriptions/properties',
    sValidator(
      'form',
      z.object({
        subscription_data: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .strictObject({
                  stream_id: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({ description: 'The unique ID of a channel.\n' }),
                  property: SubscriptionPropertySchema,
                  value: z
                    .union([
                      z
                        .stringbool()
                        .meta({
                          description: 'The new boolean value for the specified property.\n',
                        }),
                      z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        )
                        .meta({
                          description: 'The new integer value for the specified property.\n',
                        }),
                      z
                        .string()
                        .meta({
                          description:
                            "The hex value of the user's display color for the channel.\n",
                        }),
                    ])
                    .meta({
                      description:
                        'The new value of the property being modified.\n\nIf the property is `"color"`, then `value` is a string\nrepresenting the hex value of the user\'s display\ncolor for the channel. If the property is\n`"web_left_sidebar_topics_order"`, then `value` is an integer.\nFor all other above properties, `value` is a boolean.\n\n**Changes**: Integer values are new in Zulip 14.0 (feature level 525).\n',
                      examples: ['true'],
                    }),
                })
                .meta({ examples: [{ stream_id: 2, property: 'is_muted', value: true }] }),
            ),
          )
          .meta({
            description:
              'A list of objects that describe the changes that should be applied in\neach subscription. Each object represents a subscription, and must have\na `stream_id` key that identifies the channel, as well as the `property`\nbeing modified and its new `value`.\n',
            examples: [
              [
                { stream_id: 1, property: 'pin_to_top', value: true },
                { stream_id: 3, property: 'color', value: '#f00f00' },
              ],
            ],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/me/subscriptions/:stream_id',
    sValidator(
      'param',
      z.object({
        stream_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'form',
      z.object({
        property: SubscriptionPropertySchema,
        value: z
          .union([
            z
              .stringbool()
              .meta({ description: 'The new boolean value for the specified property.\n' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({ description: 'The new integer value for the specified property.\n' }),
            z
              .string()
              .meta({
                description: "The hex value of the user's display color for the channel.\n",
              }),
          ])
          .meta({
            description:
              'The new value of the property being modified.\n\nIf the property is `"color"`, then `value` is a string\nrepresenting the hex value of the user\'s display\ncolor for the channel. If the property is\n`"web_left_sidebar_topics_order"`, then `value` is an integer.\nFor all other above properties, `value` is a boolean.\n\n**Changes**: Integer values are new in Zulip 14.0 (feature level 525).\n',
            examples: ['true'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:email',
    sValidator('param', z.object({ email: z.string() })),
    sValidator(
      'query',
      z.object({
        client_gravatar: z.stringbool().default(true).exactOptional(),
        include_custom_profile_fields: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:email',
    sValidator('param', z.object({ email: z.string() })),
    sValidator(
      'form',
      z.object({
        full_name: z
          .string()
          .meta({
            description:
              "The user's full name.\n\n**Changes**: Removed unnecessary JSON-encoding of this parameter in\nZulip 5.0 (feature level 106).\n",
            examples: ['NewName'],
          })
          .exactOptional(),
        role: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'New [role](/api/roles-and-permissions) for the user. Roles are encoded as:\n\n- Organization owner: 100\n- Organization administrator: 200\n- Organization moderator: 300\n- Member: 400\n- Guest: 600\n\nOnly organization owners can add or remove the owner role.\n\nThe owner role cannot be removed from the only organization owner.\n\n**Changes**: New in Zulip 3.0 (feature level 8), replacing the previous\npair of `is_admin` and `is_guest` boolean parameters. Organization moderator\nrole added in Zulip 4.0 (feature level 60).\n',
            examples: [400],
          })
          .exactOptional(),
        profile_data: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.strictObject({
                id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({ description: 'The ID of the custom profile field to update.\n' }),
                value: z
                  .union([
                    z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'A string value that matches the [type of the custom profile\nfield](/help/custom-profile-fields#profile-field-types), e.g., if the\nprofile field type is a link then the string must be a URL.\n',
                      }),
                    z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          ),
                        ),
                      )
                      .meta({
                        description:
                          'An array of integer user IDs, which is for the **Users** type of\n[custom profile field](/help/custom-profile-fields#profile-field-types).\n',
                      }),
                  ])
                  .meta({
                    description:
                      'The new value for the user of the specified custom profile field.\n\nIf null, then any value already set for the specified custom\nprofile field will be removed.\n',
                  }),
              }),
            ),
          )
          .meta({
            description:
              'An array of objects describing updates to the [custom profile\nfield](/help/custom-profile-fields) data for the user.\n',
            examples: [
              [
                { id: 4, value: '0' },
                { id: 5, value: '1909-04-05' },
              ],
            ],
          })
          .exactOptional(),
        new_email: z
          .string()
          .meta({
            description:
              'New email address for the user. Requires the user making the request\nto be an organization owner and additionally have the `.can_change_user_emails`\nspecial permission.\n\n**Changes**: New in Zulip 10.0 (feature level 285).\n',
            examples: ['username@example.com'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id',
    sValidator(
      'param',
      z.object({
        user_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        client_gravatar: z.stringbool().default(true).exactOptional(),
        include_custom_profile_fields: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id',
    sValidator(
      'param',
      z.object({
        user_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'form',
      z.object({
        deactivation_notification_comment: z
          .string()
          .meta({
            description:
              'If not `null`, requests that the deactivated user receive\na notification email about their account deactivation.\n\nIf not `""`, encodes custom text written by the administrator\nto be included in the notification email.\n\n**Changes**: New in Zulip 5.0 (feature level 135).\n',
            examples: ['Farewell!\n'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:user_id',
    sValidator(
      'param',
      z.object({
        user_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'form',
      z.object({
        full_name: z
          .string()
          .meta({
            description:
              "The user's full name.\n\n**Changes**: Removed unnecessary JSON-encoding of this parameter in\nZulip 5.0 (feature level 106).\n",
            examples: ['NewName'],
          })
          .exactOptional(),
        role: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'New [role](/api/roles-and-permissions) for the user. Roles are encoded as:\n\n- Organization owner: 100\n- Organization administrator: 200\n- Organization moderator: 300\n- Member: 400\n- Guest: 600\n\nOnly organization owners can add or remove the owner role.\n\nThe owner role cannot be removed from the only organization owner.\n\n**Changes**: New in Zulip 3.0 (feature level 8), replacing the previous\npair of `is_admin` and `is_guest` boolean parameters. Organization moderator\nrole added in Zulip 4.0 (feature level 60).\n',
            examples: [400],
          })
          .exactOptional(),
        profile_data: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.strictObject({
                id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({ description: 'The ID of the custom profile field to update.\n' }),
                value: z
                  .union([
                    z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'A string value that matches the [type of the custom profile\nfield](/help/custom-profile-fields#profile-field-types), e.g., if the\nprofile field type is a link then the string must be a URL.\n',
                      }),
                    z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          ),
                        ),
                      )
                      .meta({
                        description:
                          'An array of integer user IDs, which is for the **Users** type of\n[custom profile field](/help/custom-profile-fields#profile-field-types).\n',
                      }),
                  ])
                  .meta({
                    description:
                      'The new value for the user of the specified custom profile field.\n\nIf null, then any value already set for the specified custom\nprofile field will be removed.\n',
                  }),
              }),
            ),
          )
          .meta({
            description:
              'An array of objects describing updates to the [custom profile\nfield](/help/custom-profile-fields) data for the user.\n',
            examples: [
              [
                { id: 4, value: '0' },
                { id: 5, value: '1909-04-05' },
              ],
            ],
          })
          .exactOptional(),
        new_email: z
          .string()
          .meta({
            description:
              'New email address for the user. Requires the user making the request\nto be an organization owner and additionally have the `.can_change_user_emails`\nspecial permission.\n\n**Changes**: New in Zulip 10.0 (feature level 285).\n',
            examples: ['username@example.com'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

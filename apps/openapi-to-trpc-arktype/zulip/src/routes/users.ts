import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IgnoredParametersSuccessSchema,
  JsonSuccessBaseSchema,
  JsonSuccessSchema,
  LegacyPresenceFormatSchema,
  ModernPresenceFormatSchema,
  ProfileDataSchema,
  SubscriptionSchema,
  UserSchema,
  UserStatusSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(type({ 'client_gravatar?': 'boolean', 'include_custom_profile_fields?': 'boolean' }))
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'members?': type(UserSchema)
            .array()
            .describe(
              'A list of `user` objects, each containing details about a user in the\norganization.\n',
            ),
          '+': 'reject',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'user_id?': type('number.integer').describe(
            'The ID assigned to the newly created user.\n\n**Changes**: New in Zulip 4.0 (feature level 30).\n',
          ),
          '+': 'reject',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdReactivate: t.procedure
    .input(type({ user_id: 'number.integer' }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdStatus: t.procedure
    .input(type({ user_id: 'number.integer' }))
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'status?': type(
            type('unknown').describe(
              "The status set by the user. Note that, if the user doesn't have a status\ncurrently set, then the returned dictionary will be empty as none of the\nkeys listed below will be present.\n",
            ),
          ).and(UserStatusSchema),
          '+': 'reject',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdStatus: t.procedure
    .input(type({ user_id: 'number.integer' }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdOrEmailPresence: t.procedure
    .input(type({ user_id_or_email: 'string' }))
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'server_timestamp?': type('number').describe(
            'The time when the server fetched the `presence` data\nincluded in the response. Matches the similar field\nin other presence responses.\n\n**Changes**: New in Zulip 12.0 (feature level 497).\n',
          ),
          'presence?': type({
            'active_timestamp?': type('number.integer').describe(
              'The UNIX timestamp of the last time a client connected\nto Zulip reported that the user was actually present.\n',
            ),
            'idle_timestamp?': type('number.integer').describe(
              'The UNIX timestamp of the last time the user had a\nclient connected to Zulip, including idle clients.\n',
            ),
            website: type({
              'status?': type("'idle' | 'active'").describe(
                'The status of the user. Will be either `"idle"` or\n`"active"`.\n',
              ),
              'timestamp?': type('number.integer').describe(
                "The UNIX timestamp of when the user's presence data\nwas last updated.\n",
              ),
              '+': 'reject',
            }).describe(
              'Presence details for the user in the legacy format.\nStarting with Zulip 7.0 (feature level 178), the\n`website` and `aggregated` dictionaries always contain\nidentical data, since the server no longer stores which\nclient submitted presence updates.\n',
            ),
            aggregated: type({
              'status?': type("'idle' | 'active' | 'offline'").describe(
                'The status of the user. Will be either `"idle"`,\n`"active"`, or `"offline"`.\n',
              ),
              'timestamp?': type('number.integer').describe(
                "The UNIX timestamp of when the user's presence data\nwas last updated.\n",
              ),
              '+': 'reject',
            }).describe(
              'Presence details for the user in the legacy format.\nUnlike `website`, the `status` will be `"offline"` if\nthe most recent presence update is older than the\nserver\'s offline threshold.\n',
            ),
            '+': 'reject',
          }).describe(
            'An object containing the presence details for the user.\n\nThe object contains both the modern format fields\n(`active_timestamp` and `idle_timestamp`) and the legacy\nformat fields (`website` and `aggregated` dictionaries,\nwhich contain a timestamp and a status string). New\nintegrations should use the modern fields; the legacy\nfields are retained for backwards compatibility.\n\n**Changes**: In Zulip 12.0 (feature level 497),\nthe `website` and `aggregated` legacy dictionaries were\nrestored alongside the modern fields, for backwards\ncompatibility with integrations written against earlier\nversions of the API.\n\nIn Zulip 12.0 (feature level 487), the `active_timestamp`\nand `idle_timestamp` fields were added to this object, and\nthe `website` and `aggregated` dictionaries were\ntemporarily removed.\n',
          ),
          '+': 'reject',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMe: t.procedure
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'avatar_url?': type('string').describe(
            "URL for the requesting user's avatar.\n\n**Changes**: New in Zulip 2.1.0.\n",
          ),
          'avatar_version?': type('number.integer').describe(
            "Version for the requesting user's avatar. Used for cache-busting requests\nfor the user's avatar. Clients generally shouldn't need to use this;\nmost avatar URLs sent by Zulip will already end with `?v={avatar_version}`.\n\n**Changes**: New in Zulip 3.0 (feature level 10).\n",
          ),
          'email?': type('string').describe('Zulip API email of the requesting user.\n'),
          'full_name?': type('string').describe('Full name of the requesting user.\n'),
          'is_admin?': type('boolean').describe(
            'A boolean indicating if the requesting user is an admin.\n',
          ),
          'is_owner?': type('boolean').describe(
            'A boolean indicating if the requesting user is\nan organization owner.\n\n**Changes**: New in Zulip 3.0 (feature level 8).\n',
          ),
          'role?': type('100 | 200 | 300 | 400 | 600').describe(
            '[Organization-level role](/api/roles-and-permissions) of\nthe requesting user.\nPossible values are:\n\n- 100 = Organization owner\n- 200 = Organization administrator\n- 300 = Organization moderator\n- 400 = Member\n- 600 = Guest\n\n**Changes**: New in Zulip 4.0 (feature level 59).\n',
          ),
          'is_guest?': type('boolean').describe(
            'A boolean indicating if the requesting user is a guest.\n\n**Changes**: New in Zulip 3.0 (feature level 10).\n',
          ),
          'is_bot?': type('boolean').describe(
            'A boolean indicating if the requesting user is a bot.\n',
          ),
          'is_active?': type('boolean').describe(
            'A boolean specifying whether the requesting user account\nhas been deactivated.\n\n**Changes**: New in Zulip 3.0 (feature level 10).\n',
          ),
          'timezone?': type('string').describe(
            "The IANA identifier of the requesting user's [profile time zone](/help/change-your-timezone),\nwhich is used primarily to display the user's local time to other users.\n\n**Changes**: New in Zulip 3.0 (feature level 10).\n",
          ),
          'date_joined?': type('string').describe(
            'The time when the user joined. For users imported from other\napplications and users created via the API, this is set to the\naccount creation time until the user logs in for the first time,\nafter which it is updated to that login time.\n\nFor imported users, clients can use the `is_imported_stub` flag\nto determine how to display this field: when `is_imported_stub`\nis `true`, the user has not yet logged in and this value is the\naccount creation time during import; when `is_imported_stub` is\n`false`, this value reflects when the user first logged in.\n\n**Changes**: Starting with Zulip 12.0 (feature level 475),\nthis field is updated when an imported stub user or a user created\nvia the API logs in for the first time.\n\nNew in Zulip 3.0 (feature level 10).\n',
          ),
          'max_message_id?': type('number.integer').describe(
            'The integer ID of the last message received by the requesting\nuser\'s account.\n\n**Deprecated**. We plan to remove this in favor of recommending\nusing `GET /messages` with `"anchor": "newest"`.\n',
          ),
          'user_id?': type('number.integer').describe("The user's ID.\n"),
          'delivery_email?': type('string').describe(
            "The requesting user's real email address.\n\n**Changes**: Prior to Zulip 7.0 (feature level 163), this field was\npresent only when `email_address_visibility` was restricted and the\nrequesting user had permission to access realm users' emails. As of\nthis feature level, this field is always present.\n",
          ),
          'is_imported_stub?': type('boolean').describe(
            "Indicates whether this user object is a stub account imported from\nanother chat system. Stub accounts are used to represent the senders\nfor imported messages. Stub accounts can be converted to regular Zulip\naccounts when the user starts using Zulip, preserving that imported\nuser's message history.\n\n**Changes**: New in Zulip 12.0 (feature level 433).\n",
          ),
          'profile_data?': ProfileDataSchema,
          '+': 'reject',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersMe: t.procedure.output(JsonSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersMeApiKeyRegenerate: t.procedure
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          api_key: type('string').describe('The new API key for the user.'),
          '+': 'reject',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMeAlertWords: t.procedure
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'alert_words?': type('string[]').describe(
            'An array of strings, where each string is an alert word (or phrase)\nconfigured by the user.\n',
          ),
          '+': 'reject',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMeAlertWords: t.procedure
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'alert_words?': type('string[]').describe(
            'An array of strings, where each string is an alert word (or phrase)\nconfigured by the user.\n',
          ),
          '+': 'reject',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersMeAlertWords: t.procedure
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'alert_words?': type('string[]').describe(
            'An array of strings, where each string is an alert word (or phrase)\nconfigured by the user.\n',
          ),
          '+': 'reject',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMePresence: t.procedure
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          result: 'unknown',
          msg: 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'presence_last_update_id?': type('number.integer').describe(
            'The identifier for the latest user presence data returned in\nthe `presences` data of the response.\n\nIf a value was passed for `last_update_id`, then this is\nguaranteed to be equal to or greater than that value. If it\nis the same value, then that indicates to the client that\nthere were no updates to previously received user presence\ndata.\n\nThe client should then pass this value as the `last_update_id`\nparameter when it next queries this endpoint, in order to only\nreceive new user presence data and avoid redundantly fetching\nalready known information.\n\nThis will be `-1` if no value was passed for\n[`last_update_id`](#parameter-last_update_id) and no user\npresence data was returned by the server. This can happen, for\nexample, if an organization has disabled presence.\n\n**Changes**: New in Zulip 9.0 (feature level 263).\n',
          ),
          'server_timestamp?': type('number').describe(
            'Only present if `ping_only` is `false`.\n\nThe time when the server fetched the `presences` data included\nin the response.\n',
          ),
          'presences?': type({
            '[string]': type(ModernPresenceFormatSchema)
              .or(
                type({ '[string]': LegacyPresenceFormatSchema }).describe(
                  '`{user_email}`: Presence data (legacy format) for the user with\nthe specified Zulip API email.\n',
                ),
              )
              .describe(
                'Will be one of these two formats (modern or legacy) for user\npresence data:\n',
              ),
          }).describe(
            'Only present if `ping_only` is `false`.\n\nA dictionary where each entry describes the presence details\nof a user in the Zulip organization. Entries can be in either\nthe modern presence format or the legacy presence format.\n\nThese entries will be the modern presence format when the\n`last_updated_id` parameter is passed, or when the deprecated\n`slim_presence` parameter is `true`.\n\nIf the deprecated `slim_presence` parameter is `false` and the\n`last_updated_id` parameter is omitted, the entries will be in\nthe legacy presence API format.\n\n**Note**: The legacy presence format should only be used when\ninteracting with old servers. It will be removed as soon as\ndoing so is practical.\n',
          ),
          '+': 'reject',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersMeProfileData: t.procedure.output(JsonSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsersMeProfileData: t.procedure.output(JsonSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersMeStatus: t.procedure.output(JsonSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersMeStreamIdTopics: t.procedure
    .input(type({ stream_id: 'number.integer', 'allow_empty_topic_name?': 'boolean' }))
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'topics?': type(
            type({
              'max_id?': type('number.integer').describe(
                'The message ID of the last message sent to this topic.\n',
              ),
              'name?': type('string').describe('The name of the topic.\n'),
              '+': 'reject',
            }),
          )
            .array()
            .describe(
              'An array of objects with information about user-accessible\ntopics in the specified channel, sorted by recency (i.e.,\nthe topic with the most recent message is ordered first).\n',
            ),
          '+': 'reject',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMeSubscriptions: t.procedure
    .input(type({ 'include_subscribers?': "'true' | 'false' | 'partial'" }))
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          subscriptions: type(SubscriptionSchema)
            .array()
            .describe(
              'A list of dictionaries where each dictionary contains\ninformation about one of the subscribed channels.\n\n**Changes**: Removed `email_address` field from the dictionary\nin Zulip 8.0 (feature level 226).\n\nRemoved `role` field from the dictionary\nin Zulip 6.0 (feature level 133).\n',
            ),
          '+': 'reject',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMeSubscriptions: t.procedure
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'subscribed?': type({
            '[string]': type('string[]').describe(
              '`{id}`: List of the names of the channels that were subscribed\nto as a result of the query.\n',
            ),
          }).describe(
            'A dictionary where the key is the ID of the user and the value\nis a list of the names of the channels that user was subscribed\nto as a result of the request.\n\n**Changes**: Before Zulip 10.0 (feature level 289), the user\nkeys were Zulip API email addresses, not user ID.\n',
          ),
          'already_subscribed?': type({
            '[string]': type('string[]').describe(
              '`{id}`: List of the names of the channels that the user is\nalready subscribed to.\n',
            ),
          }).describe(
            'A dictionary where the key is the ID of the user and the value\nis a list of the names of the channels that where the user was\nnot added as a subscriber in this request, because they were\nalready a subscriber.\n\n**Changes**: Before Zulip 10.0 (feature level 289), the user\nkeys were Zulip API email addresses, not user IDs.\n',
          ),
          'unauthorized?': type('string[]').describe(
            'A list of names of channels that the requesting user/bot was not\nauthorized to subscribe to. Only present if `"authorization_errors_fatal": false`.\n',
          ),
          'new_subscription_messages_sent?': type('boolean').describe(
            'Only present if the parameter `send_new_subscription_messages`\nin the request was `true`.\n\nWhether Notification Bot DMs in fact sent to the added\nsubscribers as requested by the `send_new_subscription_messages`\nparameter. Clients may find this value useful to communicate\nwith users about the effect of this request.\n\n**Changes**: New in Zulip 11.0 (feature level 397).\n',
          ),
          '+': 'reject',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersMeSubscriptions: t.procedure
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'not_removed?': type('string[]').describe(
            "A list of the names of channels that the user is already unsubscribed\nfrom, and hence doesn't need to be unsubscribed.\n",
          ),
          'removed?': type('string[]').describe(
            'A list of the names of channels which were unsubscribed from as a result\nof the query.\n',
          ),
          'messages_sent_to_removed_subscribers?': type('boolean').describe(
            'Only present if the parameter `send_messages_to_removed_subscribers`\nin the request was `true`.\n\nWhether Notification Bot DMs were in fact sent to the removed\nsubscribers as requested by the\n`send_messages_to_removed_subscribers` parameter. Clients may\nfind this value useful to communicate with users about the\neffect of this request.\n\n**Changes**: New in Zulip 13.0 (feature level 515).\n',
          ),
          '+': 'reject',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersMeSubscriptionsMutedTopics: t.procedure.output(JsonSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersMeMutedUsersMutedUserId: t.procedure
    .input(type({ muted_user_id: 'number.integer' }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersMeMutedUsersMutedUserId: t.procedure
    .input(type({ muted_user_id: 'number.integer' }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMeApnsDeviceToken: t.procedure.output(JsonSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUsersMeApnsDeviceToken: t.procedure.output(JsonSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersMeAndroidGcmRegId: t.procedure.output(JsonSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUsersMeAndroidGcmRegId: t.procedure.output(JsonSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersUserIdSubscriptionsStreamId: t.procedure
    .input(type({ user_id: 'number.integer', stream_id: 'number.integer' }))
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'is_subscribed?': type('boolean').describe(
            'Whether the user is subscribed to the channel.\n',
          ),
          '+': 'reject',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdChannels: t.procedure
    .input(type({ user_id: 'number.integer' }))
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'subscribed_channel_ids?': type('number.integer[]').describe(
            "IDs of the channels that the target user is subscribed to\n(limited by the acting user's permissions to view subscribers).\n",
          ),
          '+': 'reject',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMeAvatar: t.procedure
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'avatar_url?': type('string').describe(
            "The URL of the current user's new profile picture.\n",
          ),
          '+': 'reject',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersMeAvatar: t.procedure
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'avatar_url?': type('string').describe(
            "The URL of the current user's profile picture, which\nnow uses the organization's default style for profile\npictures. Its format depends on whether that style is\nthe default abstract design or Gravatar.\n",
          ),
          '+': 'reject',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMeSubscriptionsProperties: t.procedure
    .output(IgnoredParametersSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersMeSubscriptionsStreamId: t.procedure
    .input(type({ stream_id: 'number.integer' }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersEmail: t.procedure
    .input(
      type({
        email: 'string',
        'client_gravatar?': 'boolean',
        'include_custom_profile_fields?': 'boolean',
      }),
    )
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'user?': UserSchema,
          '+': 'reject',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersEmail: t.procedure
    .input(type({ email: 'string' }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserId: t.procedure
    .input(
      type({
        user_id: 'number.integer',
        'client_gravatar?': 'boolean',
        'include_custom_profile_fields?': 'boolean',
      }),
    )
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'user?': UserSchema,
          '+': 'reject',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserId: t.procedure
    .input(type({ user_id: 'number.integer' }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserId: t.procedure
    .input(type({ user_id: 'number.integer' }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

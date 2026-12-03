import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  SubscriptionSchema,
  ModernPresenceFormatSchema,
  LegacyPresenceFormatSchema,
  UserStatusSchema,
  UserSchema,
  ProfileDataSchema,
  JsonSuccessBaseSchema,
  CodedErrorSchema,
  CodedErrorBaseSchema,
  InvalidChannelErrorSchema,
  NonExistingChannelNameErrorSchema,
  TopicsPolicySchema,
  SubscriptionPropertySchema,
  SimpleSuccessResponse,
  SuccessIgnoredParametersResponse,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    describeRoute({
      operationId: 'get-users',
      summary: 'Get users',
      tags: ['users'],
      description:
        'Retrieve details on users in the organization.\n\nBy default, returns all accessible users in the organization.\nThe `user_ids` query parameter can be used to limit the\nresults to a specific set of user IDs.\n\nOptionally includes values of [custom profile fields](/help/custom-profile-fields).\n\nYou can also [fetch details on a single user](/api/get-user).\n\n**Changes**: In Zulip 12.0 (feature level 437), fixed a bug\ndating to feature level 232, which caused guest users to\nreceive fake backwards-compatibility users in the format\nintended for clients using `POST /register` without the\n`user_list_incomplete` client capability.\n\nThis endpoint did not support unauthenticated\naccess in organizations using the [public access\noption](/help/public-access-option) prior to Zulip 11.0\n(feature level 387).\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'client_gravatar?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_custom_profile_fields?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    describeRoute({
      operationId: 'create-user',
      summary: 'Create a user',
      tags: ['users'],
      description:
        'Create a new user account via the API.\n\n!!! warn ""\n\n    **Note**: On Zulip Cloud, this feature is available only for\n    organizations on a [Zulip Cloud Standard](https://zulip.com/plans/)\n    or [Zulip Cloud Plus](https://zulip.com/plans/) plan. Administrators\n    can request the required `can_create_users` permission for a bot or\n    user by contacting [Zulip Cloud support][support] with an\n    explanation for why it is needed. Self-hosted installations can\n    toggle `can_create_users` on an account using the `manage.py\n    change_user_role` [management command][management-commands].\n\n**Changes**: Before Zulip 4.0 (feature level 36), this endpoint was\navailable to all organization administrators.\n\n[support]: /help/contact-support\n[management-commands]: https://zulip.readthedocs.io/en/latest/production/management-commands.html\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                type(CodedErrorSchema).and(
                  type('unknown').describe(
                    'A typical JSON response for when another user with the same\nemail address already exists in the realm:\n',
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      type({
        email: type('string').describe('The email address of the new user.\n'),
        password: type('string').describe('The password of the new user.\n'),
        full_name: type('string').describe('The full name of the new user.\n'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/reactivate',
    describeRoute({
      operationId: 'reactivate-user',
      summary: 'Reactivate a user',
      tags: ['users'],
      description:
        "[Reactivates a\nuser](https://zulip.com/help/deactivate-or-reactivate-a-user)\ngiven their user ID.\n\nIf the user is a bot whose owner is deactivated, the acting user\nbecomes the bot's owner, and the bot's API key is regenerated.\n\n**Changes**: Starting with Zulip 13.0 (feature level 516),\nthe bot's API key is regenerated when reactivating a bot changes\nits owner. This change was also backported to the Zulip 12.x\nseries, at feature level 501.\n",
      responses: { '200': SimpleSuccessResponse },
    }),
    validator(
      'param',
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/status',
    describeRoute({
      operationId: 'get-user-status',
      summary: "Get a user's status",
      tags: ['users'],
      description:
        'Get the [status](/help/status-and-availability) currently set by a\nuser in the organization.\n\n**Changes**: New in Zulip 9.0 (feature level 262). Previously,\nuser statuses could only be fetched via the [`POST\n/register`](/api/register-queue) endpoint.\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
        '400': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                type(CodedErrorSchema).and(
                  type('unknown').describe(
                    'An example JSON error response when the user does not exist:\n',
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/status',
    describeRoute({
      operationId: 'update-status-for-user',
      summary: 'Update user status',
      tags: ['users'],
      description:
        'Administrator endpoint for changing the [status](/help/status-and-availability) of\nanother user.\n\n**Changes**: Prior to Zulip 12.0 (feature level 473), only\nbots could not access this API endpoint, regardless of the\nrole of the bot.\n\nNew in Zulip 11.0 (feature level 407).\n',
      responses: {
        '200': SimpleSuccessResponse,
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(CodedErrorSchema).and(
                              type('unknown').describe(
                                "An example JSON error response user making request does not have permission to update other user's status.:\n",
                              ),
                            ),
                          ).or(
                            type(CodedErrorSchema).and(
                              type('unknown').describe(
                                'An example JSON error response when no changes were requested:\n',
                              ),
                            ),
                          ),
                        ).or(
                          type(CodedErrorSchema).and(
                            type('unknown').describe(
                              'An example JSON error response when the\n`status_text` message exceeds the limit of\n60 characters:\n',
                            ),
                          ),
                        ),
                      ).or(
                        type(CodedErrorSchema).and(
                          type('unknown').describe(
                            'An example JSON error response when `emoji_name` is not specified\nbut `emoji_code` or `reaction_type` is specified:\n',
                          ),
                        ),
                      ),
                    ).or(
                      type(CodedErrorSchema).and(
                        type('unknown').describe(
                          'An example JSON error response when the emoji name does not exist:\n',
                        ),
                      ),
                    ),
                  ).or(
                    type(CodedErrorSchema).and(
                      type('unknown').describe(
                        'An example JSON error response when the emoji name is invalid:\n',
                      ),
                    ),
                  ),
                ).or(
                  type(CodedErrorSchema).and(
                    type('unknown').describe(
                      'An example JSON error response when the custom emoji is invalid:\n',
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'form',
      type({
        'status_text?': type('string').describe(
          "The text content of the status message. Sending the empty string\nwill clear the user's status.\n\n**Note**: The limit on the size of the message is 60 Unicode code points.\n",
        ),
        'emoji_name?': type('string').describe(
          'The name for the emoji to associate with this status.\n\n**Changes**: New in Zulip 5.0 (feature level 86).\n',
        ),
        'emoji_code?': type('string').describe(
          'A unique identifier, defining the specific emoji codepoint requested,\nwithin the namespace of the `reaction_type`.\n\n**Changes**: New in Zulip 5.0 (feature level 86).\n',
        ),
        'reaction_type?': type('string').describe(
          'A string indicating the type of emoji. Each emoji `reaction_type`\nhas an independent namespace for values of `emoji_code`.\n\nMust be one of the following values:\n\n- `unicode_emoji` : In this namespace, `emoji_code` will be a\n  dash-separated hex encoding of the sequence of Unicode codepoints\n  that define this emoji in the Unicode specification.\n\n- `realm_emoji` : In this namespace, `emoji_code` will be the ID of\n  the uploaded [custom emoji](/help/custom-emoji).\n\n- `zulip_extra_emoji` : These are special emoji included with Zulip.\n  In this namespace, `emoji_code` will be the name of the emoji (e.g.\n  "zulip").\n\n**Changes**: New in Zulip 5.0 (feature level 86).\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id_or_email/presence',
    describeRoute({
      operationId: 'get-user-presence',
      summary: "Get a user's presence",
      tags: ['users'],
      description:
        "Get the presence status for a specific user.\n\nThis endpoint is most useful for embedding data about a user's\npresence status in other sites (e.g. an employee directory). Full\nZulip clients like mobile/desktop apps will want to use the [main\npresence endpoint](/api/get-presence), which returns data for all\nactive users in the organization, instead.\n",
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ user_id_or_email: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me',
    describeRoute({
      operationId: 'get-own-user',
      summary: 'Get own user',
      tags: ['users'],
      description:
        'Get basic data about the user/bot that requests this endpoint.\n\n**Changes**: Removed `is_billing_admin` field in Zulip 10.0 (feature level 363), as it was\nreplaced by the `can_manage_billing_group` realm setting.\n',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/me',
    describeRoute({
      operationId: 'deactivate-own-user',
      summary: 'Deactivate own user',
      tags: ['users'],
      description:
        "Deactivates the current user's account. See also the administrative endpoint for\n[deactivating another user](/api/deactivate-user).\n\nThis endpoint is primarily useful to Zulip clients providing a user settings UI.\n",
      responses: {
        '200': SimpleSuccessResponse,
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                type(CodedErrorBaseSchema).and(
                  type({
                    'result?': 'unknown',
                    'msg?': 'unknown',
                    'code?': 'unknown',
                    entity: type('string').describe(
                      'An internationalized string that notes if the current user is the only\norganization owner or the only user in the organization.\n',
                    ),
                    is_last_owner: type('boolean').describe(
                      'Whether the current user is the only organization owner (meaning there\nare other active users in the organization) or the only active user in the\norganization.\n',
                    ),
                    '+': 'reject',
                  }).describe(
                    'If the current user is the only organization owner or only user in the\norganization, their account cannot be deactivated and an error response\nwill be returned. The `is_last_owner` field in the error response\nindicates whether the user is the only owner (`true`) or the only user\n(`false`). The `entity` field in the error response is a internationalized\nstring that notes if the current user is the only organization owner or\nthe only user.\n\nAn example JSON error response when the current user is the only\norganization owner in the organization:\n',
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/me/api_key/regenerate',
    describeRoute({
      operationId: 'regenerate-api-key',
      summary: 'Regenerate your API key',
      tags: ['users'],
      description:
        "!!! warn \"\"\n\n     **Note**: Users should treat their Zulip API key as\n     [carefully as they would their password](/help/protect-your-account).\n\nGenerate a new API key for the user making the request.\n\nChanging a user's API key will immediately log them out of Zulip\non devices registered for [mobile push notifications][mobile-push].\n\n**Changes**: Before Zulip 12.0 (feature level 492),\nregenerating a user's API key didn't remove all of the user's\n[E2EE push device registrations](/api/register-push-device),\nso E2EE push notifications could still be sent.\n\n[mobile-push]: https://zulip.readthedocs.io/en/latest/production/mobile-push-notifications.html\n",
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                type(JsonSuccessBaseSchema).and(
                  type({
                    'result?': 'unknown',
                    'msg?': 'unknown',
                    'ignored_parameters_unsupported?': 'unknown',
                    api_key: type('string').describe('The new API key for the user.'),
                    '+': 'reject',
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me/alert_words',
    describeRoute({
      operationId: 'get-alert-words',
      summary: 'Get all alert words',
      tags: ['users'],
      description:
        "Get all of the user's configured [alert words][alert-words].\n\n[alert-words]: /help/dm-mention-alert-notifications#alert-words\n",
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/me/alert_words',
    describeRoute({
      operationId: 'add-alert-words',
      summary: 'Add alert words',
      tags: ['users'],
      description:
        "Add words (or phrases) to the user's set of configured [alert words][alert-words].\n\n[alert-words]: /help/dm-mention-alert-notifications#alert-words\n",
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                type(CodedErrorSchema).and(
                  type('unknown').describe(
                    'An example JSON response for when a supplied alert word (or phrase)\nexceeds the character limit:\n',
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      type({
        alert_words: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe(
            "An array of strings to be added to the user's set of configured\nalert words. Strings already present in the user's set of alert words\nalready are ignored.\n\nAlert words are case insensitive.\n",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/me/alert_words',
    describeRoute({
      operationId: 'remove-alert-words',
      summary: 'Remove alert words',
      tags: ['users'],
      description:
        "Remove words (or phrases) from the user's set of configured [alert words][alert-words].\n\nAlert words are case insensitive.\n\n[alert-words]: /help/dm-mention-alert-notifications#alert-words\n",
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      type({
        alert_words: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe(
            "An array of strings to be removed from the user's set of configured\nalert words. Strings that are not in the user's set of alert words\nare ignored.\n",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/me/presence',
    describeRoute({
      operationId: 'update-presence',
      summary: 'Update your presence',
      tags: ['users'],
      description:
        'Update the current user\'s [presence][availability] and fetch presence data\nof other users in the organization.\n\nThis endpoint is meant to be used by clients for both:\n\n- Reporting the current user\'s presence status (`"active"` or `"idle"`)\n  to the server.\n\n- Obtaining the presence data of all other users in the organization via\n  regular polling.\n\nAccurate user presence is one of the most expensive parts of any\nchat application (in terms of bandwidth and other resources). Therefore,\nit is important that clients implementing Zulip\'s user presence system\nuse the modern [`last_update_id`](#parameter-last_update_id) protocol to\nminimize fetching duplicate user presence data.\n\nClient apps implementing presence are recommended to also consume [`presence`\nevents](/api/get-events#presence)), in order to learn about newly online users\nimmediately.\n\nThe Zulip server is responsible for implementing [invisible mode][invisible],\nwhich disables sharing a user\'s presence data. Nonetheless, clients\nshould check the `presence_enabled` field in user objects in order to\ndisplay the current user as online or offline based on whether they are\nsharing their presence information.\n\n**Changes**: As of Zulip 8.0 (feature level 228), if the\n`CAN_ACCESS_ALL_USERS_GROUP_LIMITS_PRESENCE` server-level setting is\n`true`, then user presence data in the response is [limited to users\nthe current user can see/access][limit-visibility].\n\n[limit-visibility]: /help/guest-users#configure-whether-guests-can-see-all-other-users\n[invisible]: /help/status-and-availability#invisible-mode\n[availability]: /help/status-and-availability#availability\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
              examples: {
                'modern-presence-format-example': {
                  description: 'Modern presence format:\n',
                  value: {
                    msg: '',
                    presences: {
                      '10': { idle_timestamp: 1656958530, active_timestamp: 1656958520 },
                    },
                    result: 'success',
                    server_timestamp: 1656958539.6287155,
                    presence_last_update_id: 1000,
                  },
                },
                'legacy-presence-format-example': {
                  description: 'Legacy presence format:\n',
                  value: {
                    msg: '',
                    presences: {
                      'user@example.com': {
                        aggregated: { client: 'website', status: 'idle', timestamp: 1594825445 },
                        website: {
                          client: 'website',
                          status: 'idle',
                          timestamp: 1594825445,
                          pushable: false,
                        },
                      },
                    },
                    result: 'success',
                    server_timestamp: 1656958539.6287155,
                    presence_last_update_id: 1000,
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'form',
      type({
        'last_update_id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            "The identifier that specifies what presence data the client already\nhas received, which allows the server to only return more recent\nuser presence data.\n\nThis should be set to `-1` during initialization of the client in\norder to fetch all user presence data, unless the client is obtaining\ninitial user presence metadata from the\n[`POST /register`](/api/register-queue) endpoint.\n\nIn subsequent queries to this endpoint, this value should be set to the\nmost recent value of `presence_last_update_id` returned by the server\nin this endpoint's response, which implements incremental fetching\nof user presence data.\n\nWhen this parameter is passed, the user presence data in the response\nwill always be in the modern format.\n\n**Changes**: New in Zulip 9.0 (feature level 263). Previously, the\nserver sent user presence data for all users who had been active in the\nlast two weeks unconditionally.\n",
          ),
        'history_limit_days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Limits how far back in time to fetch user presence data. If not specified,\ndefaults to 14 days. A value of N means that the oldest presence data\nfetched will be from at most N days ago.\n\nNote that this is only useful during the initial user presence data fetch,\nas subsequent fetches should use the `last_update_id` parameter, which\nwill act as the limit on how much presence data is returned. `history_limit_days`\nis ignored if `last_update_id` is passed with a value greater than `0`,\nindicating that the client already has some presence data.\n\n**Changes**: New in Zulip 10.0 (feature level 288).\n',
          ),
        'new_user_input?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Whether the user has interacted with the client (e.g. moved the mouse,\nused the keyboard, etc.) since the previous presence request from this\nclient.\n\nThe server uses data from this parameter to implement certain [usage\nstatistics](/help/analytics).\n\nUser interface clients that might run in the background, without the\nuser ever interacting with them, should be careful to only pass `true`\nif the user has actually interacted with the client in order to avoid\ncorrupting usage statistics graphs.\n',
          ),
        'ping_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "Whether the client is sending a ping-only request, meaning it only\nwants to update the user's presence `status` on the server.\n\nOtherwise, also requests the server return user presence data for all\nusers in the organization, which is further specified by the\n[`last_update_id`](#parameter-last_update_id) parameter.\n",
          ),
        'slim_presence?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Legacy parameter for configuring the format (modern or legacy) in\nwhich the server will return user presence data for the organization.\n\nModern clients should use\n[`last_update_id`](#parameter-last_update_id), which guarantees that\nuser presence data will be returned in the modern format, and\nshould not pass this parameter as `true` unless interacting with an\nolder server.\n\nLegacy clients that do not yet support `last_update_id` may use the\nvalue of `true` to request the modern format for user presence data.\n\n**Note**: The legacy format for user presence data will be removed\nentirely in a future release.\n\n**Changes**: **Deprecated** in Zulip 9.0 (feature level 263). Using\nthe modern `last_update_id` parameter is the recommended way to\nrequest the modern format for user presence data.\n\nNew in Zulip 3.0 (no feature level as it was an unstable API at that\npoint).\n',
          ),
        status: type("'idle' | 'active'").describe(
          'The status of the user on this client.\n\nClients should report the user as `"active"` on this device if the client\nknows that the user is presently using the device (and thus would\npotentially see a notification immediately), even if the user\nhas not directly interacted with the Zulip client.\n\nOtherwise, it should report the user as `"idle"`.\n\nSee the related [`new_user_input`](#parameter-new_user_input) parameter\nfor how a client should report whether the user is actively using the\nZulip client.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/me/profile_data',
    describeRoute({
      operationId: 'remove-profile-data',
      summary: 'Remove your profile data',
      tags: ['users'],
      description:
        "Remove the current user's [profile data](/help/edit-your-profile) for\none or more of the [custom profile fields](/help/custom-profile-fields)\nconfigured in the organization.\n",
      responses: {
        '200': SimpleSuccessResponse,
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(CodedErrorSchema).and(
                    type('unknown').describe(
                      'An example JSON error response when editing custom profile fields\nis restricted in the organization:\n',
                    ),
                  ),
                ).or(
                  type(CodedErrorSchema).and(
                    type('unknown').describe(
                      'An example JSON error response when a custom profile field\nID does not exist:\n',
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      type({
        data: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).array(),
          )
          .describe('An array of custom profile field IDs to remove any data set for\nthe user.\n'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/me/profile_data',
    describeRoute({
      operationId: 'update-profile-data',
      summary: 'Update your profile data',
      tags: ['users'],
      description:
        "Update the current user's [profile data](/help/edit-your-profile) for\none or more of the [custom profile fields](/help/custom-profile-fields)\nconfigured in the organization.\n",
      responses: {
        '200': SimpleSuccessResponse,
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(CodedErrorSchema).and(
                    type('unknown').describe(
                      'An example JSON error response when editing custom profile fields\nis restricted in the organization:\n',
                    ),
                  ),
                ).or(
                  type(CodedErrorSchema).and(
                    type('unknown').describe(
                      'An example JSON error response when a custom profile field\nID does not exist:\n',
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      type({
        data: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                id: type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .describe('The ID of the custom profile field to update.\n'),
                value: type('unknown')
                  .pipe((data, ctx) => {
                    for (const branch of [
                      type('string | null').describe(
                        'A string value that matches the [type of the custom profile\nfield](/help/custom-profile-fields#profile-field-types), e.g., if the\nprofile field type is a link then the string must be a URL.\n',
                      ),
                      type('unknown')
                        .pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(
                            type('string').pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                ? Number(data)
                                : Number.NaN
                              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                            }),
                          ).array(),
                        )
                        .describe(
                          'An array of integer user IDs, which is for the **Users** type of\n[custom profile field](/help/custom-profile-fields#profile-field-types).\n',
                        ),
                    ]) {
                      const out = branch(data)
                      if (!(out instanceof type.errors)) return out
                    }
                    return ctx.error('one of the members')
                  })
                  .describe(
                    'The new value for the user of the specified custom profile field.\n\nIf null, then any value already set for the specified custom\nprofile field will be removed.\n',
                  ),
                '+': 'reject',
              }),
            ).array(),
          )
          .describe(
            'An array of objects describing updates to the custom profile\nfield data for the user.\n',
          ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/me/status',
    describeRoute({
      operationId: 'update-status',
      summary: 'Update your status',
      tags: ['users'],
      description:
        "Change your [status](/help/status-and-availability).\n\nA request to this endpoint will only change the parameters passed.\nFor example, passing just `status_text` requests a change in the status\ntext, but will leave the status emoji unchanged.\n\nClients that wish to set the user's status to a specific value should\npass all supported parameters.\n\n**Changes**: In Zulip 5.0 (feature level 86), added support for\n`emoji_name`, `emoji_code`, and `reaction_type` parameters.\n",
      responses: {
        '200': SimpleSuccessResponse,
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(CodedErrorSchema).and(
                            type('unknown').describe(
                              'An example JSON error response when no changes were requested:\n',
                            ),
                          ),
                        ).or(
                          type(CodedErrorSchema).and(
                            type('unknown').describe(
                              'An example JSON error response when the\n`status_text` message exceeds the limit of\n60 characters:\n',
                            ),
                          ),
                        ),
                      ).or(
                        type(CodedErrorSchema).and(
                          type('unknown').describe(
                            'An example JSON error response when `emoji_name` is not specified\nbut `emoji_code` or `reaction_type` is specified:\n',
                          ),
                        ),
                      ),
                    ).or(
                      type(CodedErrorSchema).and(
                        type('unknown').describe(
                          'An example JSON error response when the emoji name does not exist:\n',
                        ),
                      ),
                    ),
                  ).or(
                    type(CodedErrorSchema).and(
                      type('unknown').describe(
                        'An example JSON error response when the emoji name is invalid:\n',
                      ),
                    ),
                  ),
                ).or(
                  type(CodedErrorSchema).and(
                    type('unknown').describe(
                      'An example JSON error response when the custom emoji is invalid:\n',
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      type({
        'status_text?': type('string').describe(
          "The text content of the status message. Sending the empty string\nwill clear the user's status.\n\n**Note**: The limit on the size of the message is 60 Unicode code points.\n",
        ),
        'away?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Whether the user should be marked as "away".\n\n**Changes**: Deprecated in Zulip 6.0 (feature level 148);\nstarting with that feature level, `away` is a legacy way to\naccess the user\'s `presence_enabled` setting, with\n`away = !presence_enabled`. To be removed in a future release.\n',
          ),
        'emoji_name?': type('string').describe(
          'The name for the emoji to associate with this status.\n\n**Changes**: New in Zulip 5.0 (feature level 86).\n',
        ),
        'emoji_code?': type('string').describe(
          'A unique identifier, defining the specific emoji codepoint requested,\nwithin the namespace of the `reaction_type`.\n\n**Changes**: New in Zulip 5.0 (feature level 86).\n',
        ),
        'reaction_type?': type('string').describe(
          'A string indicating the type of emoji. Each emoji `reaction_type`\nhas an independent namespace for values of `emoji_code`.\n\nMust be one of the following values:\n\n- `unicode_emoji` : In this namespace, `emoji_code` will be a\n  dash-separated hex encoding of the sequence of Unicode codepoints\n  that define this emoji in the Unicode specification.\n\n- `realm_emoji` : In this namespace, `emoji_code` will be the ID of\n  the uploaded [custom emoji](/help/custom-emoji).\n\n- `zulip_extra_emoji` : These are special emoji included with Zulip.\n  In this namespace, `emoji_code` will be the name of the emoji (e.g.\n  "zulip").\n\n**Changes**: New in Zulip 5.0 (feature level 86).\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me/:stream_id/topics',
    describeRoute({
      operationId: 'get-stream-topics',
      summary: 'Get topics in a channel',
      tags: ['channels'],
      description:
        "Get all topics the user has access to in a specific channel.\n\nNote that for [private channels with\nprotected history](/help/channel-permissions#private-channels),\nthe user will only have access to topics of messages sent after they\n[subscribed to](/api/subscribe) the channel. Similarly, a user's\n[bot](/help/bots-overview#bot-type) will only have access to messages\nsent after the bot was subscribed to the channel, instead of when the\nuser subscribed.\n\n**Changes**: Before Zulip 12.0 (feature level 480), this\nendpoint was not supported for archived channels.\n",
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                type(InvalidChannelErrorSchema).and(
                  type('unknown').describe(
                    "An example JSON response for when the user is attempting to fetch the topics\nof a non-existing channel (or also a private channel they don't have access to):\n",
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        stream_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'allow_empty_topic_name?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me/subscriptions',
    describeRoute({
      operationId: 'get-subscriptions',
      summary: 'Get subscribed channels',
      tags: ['channels'],
      description: 'Get all channels that the user is subscribed to.\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
      },
    }),
    validator('query', type({ 'include_subscribers?': "'true' | 'false' | 'partial'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/me/subscriptions',
    describeRoute({
      operationId: 'subscribe',
      summary: 'Subscribe to a channel',
      tags: ['channels'],
      description:
        'Subscribe one or more users to one or more channels.\n\nIf any of the specified channels do not exist, they are automatically\ncreated. The initial [channel settings](/api/update-stream) will be determined\nby the optional parameters, like `invite_only`, detailed below.\n\nNote that the ability to subscribe oneself and/or other users\nto a specified channel depends on the [channel\'s permissions\nsettings](/help/channel-permissions).\n\n**Changes**: Before Zulip 10.0 (feature level 362),\nsubscriptions in archived channels could not be modified.\n\nBefore Zulip 10.0 (feature level 357), the\n`can_subscribe_group` permission, which allows members of the\ngroup to subscribe themselves to the channel, did not exist.\n\nBefore Zulip 10.0 (feature level 349), a user cannot subscribe\nother users to a private channel without being subscribed\nto that channel themselves. Now, If a user is part of\n`can_add_subscribers_group`, they can subscribe themselves or other\nusers to a private channel without being subscribed to that channel.\n\nRemoved `stream_post_policy` and `is_announcement_only`\nparameters in Zulip 10.0 (feature level 333), as permission to post\nin the channel is now controlled by `can_send_message_group`.\n\nBefore Zulip 8.0 (feature level 208), if a user specified by the\n[`principals`][principals-param] parameter was a deactivated user,\nor did not exist, then an HTTP status code of 403 was returned with\n`code: "UNAUTHORIZED_PRINCIPAL"` in the error response. As of this\nfeature level, an HTTP status code of 400 is returned with\n`code: "BAD_REQUEST"` in the error response for these cases.\n\n[principals-param]: /api/subscribe#parameter-principals\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                type(CodedErrorSchema).and(
                  type('unknown').describe(
                    'An example JSON response for when the requesting user does not have\naccess to a private channel and `"authorization_errors_fatal": true`:\n',
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      type({
        subscriptions: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                name: type('string').describe(
                  'The name of the channel.\n\nClients should use the `max_stream_name_length` returned by the\n[`POST /register`](/api/register-queue) endpoint to determine\nthe maximum channel name length.\n',
                ),
                'description?': type('string').describe(
                  'The [description](/help/change-the-channel-description)\nto use for a new channel being created, in text/markdown format.\n\nSee the help center article on [message\nformatting](/help/format-your-message-using-markdown)\nfor details on Zulip-flavored Markdown.\n\nClients should use the `max_stream_description_length` returned\nby the [`POST /register`](/api/register-queue) endpoint to\ndetermine the maximum channel description length.\n',
                ),
                'color?': type('string').describe(
                  "The hex value of the user's display color for the channel.\nThe server will return an error if the value is not a valid\nhex color code.\n\nThis color is only applied to subscriptions that are newly\ncreated by this request. Users who are already subscribed to\nthe channel, or who were subscribed to it in the past, keep\ntheir existing display color. If this key is omitted, the\nserver assigns each new subscriber a display color, preferring\none that they are not already using for another channel.\n\nSome clients compute a placeholder color when displaying the\ncurrent user's unsubscribed channels so that they don't all\nshow up in a list with the same color. If a client does this,\nthen it should pass the placeholder color here so that the\nchannel's color doesn't change when the current user is\nsubscribed.\n",
                ),
                '+': 'reject',
              }),
            ).array(),
          )
          .describe(
            'An array of objects containing information about the\nchannels that users will be subscribed to.\n\nFor each channel, there must be a key `name` and value\nspecifying the name of the channel. If a channel with that\nname does not exist, then a new channel is created.\n',
          ),
        'principals?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A list of user IDs (preferred) or Zulip API email\naddresses of the users to be subscribed to or unsubscribed\nfrom the channels specified in the `subscriptions` parameter.\n\nIf not provided, then the requesting user/bot will be\nsubscribed/unsubscribed from the specified channels.\n\n**Changes**: Before Zulip 3.0 (feature level 9), only the\nZulip API email address string format was supported.\n',
          ),
        'authorization_errors_fatal?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'A boolean specifying whether authorization errors (such as when the\nrequesting user is not authorized to access a private channel) should be\nconsidered fatal or not. When `true`, an authorization error is reported\nas such. When set to `false`, the response will be a 200 and any channels\nwhere the request encountered an authorization error will be listed\nin the `unauthorized` key.\n',
          ),
        'announce?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "If one of the channels specified did not exist previously and is thus created\nby this call, this determines whether [notification bot](/help/configure-automated-notices)\nwill send an announcement about the new channel's creation.\n",
          ),
        'invite_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "As described above, this endpoint will create a new channel if passed\na channel name that doesn't already exist. This parameters and the ones\nthat follow are used to request an initial configuration of a created\nchannel; they are ignored for channels that already exist.\n\nThis parameter determines whether any newly created channels will be\nprivate channels.\n",
          ),
        'is_web_public?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "This parameter determines whether any newly created channels will be\nweb-public channels.\n\nNote that creating web-public channels requires the\n`WEB_PUBLIC_STREAMS_ENABLED` [server setting][server-settings]\nto be enabled on the Zulip server in question, the organization\nto have enabled the `enable_spectator_access` realm setting, and\nthe current use to have permission under the organization's\n`can_create_web_public_channel_group` realm setting.\n\n[server-settings]: https://zulip.readthedocs.io/en/stable/production/settings.html\n\n**Changes**: New in Zulip 5.0 (feature level 98).\n",
          ),
        'is_default_stream?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'This parameter determines whether any newly created channels will be\nadded as [default channels][default-channels] for new users joining\nthe organization.\n\n[default-channels]: /help/set-default-channels-for-new-users\n\n**Changes**: New in Zulip 8.0 (feature level 200). Previously, default channel status\ncould only be changed using the [dedicated API endpoint](/api/add-default-stream).\n',
          ),
        'history_public_to_subscribers?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "Whether the channel's message history should be available to\nnewly subscribed members, or users can only access messages\nthey actually received while subscribed to the channel.\n\nCorresponds to the shared history option for\n[private channels](/help/channel-permissions#private-channels).\n",
          ),
        'message_retention_days?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'Number of days that messages sent to this channel will be stored\nbefore being automatically deleted by the [message retention\npolicy](/help/message-retention-policy). Two special string format\nvalues are supported:\n\n- `"realm_default"`: Return to the organization-level setting.\n- `"unlimited"`: Retain messages forever.\n\n**Changes**: Prior to Zulip 5.0 (feature level 91), retaining\nmessages forever was encoded using `"forever"` instead of\n`"unlimited"`.\n\nNew in Zulip 3.0 (feature level 17).\n',
          ),
        'default_push_notifications?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "Whether mobile push notifications will be enabled by default when a\nuser first subscribes to this channel, potentially overriding the\nuser's [default mobile notification\nsetting](/help/channel-notifications#configure-default-notifications-for-all-channels)\nfor channel messages.\n\nBecause this default is applied only the first time a user\nsubscribes, unsubscribing and resubscribing a user does not reset\ntheir preference to this channel default.\n\nOnly organization administrators can set or modify this value.\n\n**Changes**: New in Zulip 13.0 (feature level 507).\n",
          ),
        'topics_policy?': TopicsPolicySchema,
        'can_add_subscribers_group?': type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('The ID of the [user group](/help/user-groups) with this permission.\n'),
              type({
                'direct_members?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).array(),
                  )
                  .describe(
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                  ),
                'direct_subgroups?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).array(),
                  )
                  .describe(
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                  ),
                '+': 'reject',
              }).describe('An object with these fields:\n'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).and(
          type('unknown').describe(
            'A [group-setting value][setting-values] defining the set of users\nwho have permission to add subscribers to this channel.\n\nUsers who can administer the channel or have similar realm-level\npermissions can add subscribers to a public channel regardless\nof the value of this setting.\n\nUsers in this group need not be subscribed to a private channel to\nadd subscribers to it.\n\nNote that a user must [have content access](/help/channel-permissions)\nto a channel and permission to administer the channel in order to\nmodify this setting.\n\n**Changes**: New in Zulip 10.0 (feature level 342). Previously, there was no\nchannel-level setting for this permission.\n\n[setting-values]: /api/group-setting-values\n',
          ),
        ),
        'can_remove_subscribers_group?': type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('The ID of the [user group](/help/user-groups) with this permission.\n'),
              type({
                'direct_members?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).array(),
                  )
                  .describe(
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                  ),
                'direct_subgroups?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).array(),
                  )
                  .describe(
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                  ),
                '+': 'reject',
              }).describe('An object with these fields:\n'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).and(
          type('unknown').describe(
            'A [group-setting value][setting-values] defining the set of users\nwho have permission to remove subscribers from this channel.\n\nOrganization administrators can unsubscribe others from a channel as though\nthey were in this group without being explicitly listed here.\n\nNote that a user must have metadata access to a channel and permission\nto administer the channel in order to modify this setting.\n\n**Changes**: Prior to Zulip 10.0 (feature level 349), channel administrators\ncould not unsubscribe other users if they were not an organization\nadministrator or part of `can_remove_subscribers_group`. Realm administrators\nwere not allowed to unsubscribe other users from a private channel if they\nwere not subscribed to that channel.\n\nPrior to Zulip 10.0 (feature level 320), this value was always the integer\nID of a system group.\n\nBefore Zulip 8.0 (feature level 197), the `can_remove_subscribers_group`\nsetting was named `can_remove_subscribers_group_id`.\n\nNew in Zulip 6.0 (feature level 142).\n\n[setting-values]: /api/group-setting-values\n',
          ),
        ),
        'can_administer_channel_group?': type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('The ID of the [user group](/help/user-groups) with this permission.\n'),
              type({
                'direct_members?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).array(),
                  )
                  .describe(
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                  ),
                'direct_subgroups?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).array(),
                  )
                  .describe(
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                  ),
                '+': 'reject',
              }).describe('An object with these fields:\n'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).and(
          type('unknown').describe(
            'A [group-setting value][setting-values] defining the set of users\nwho have permission to administer this channel.\n\nOrganization administrators can administer every channel as though they were\nin this group without being explicitly listed here.\n\nNote that a user must have metadata access to a channel and permission\nto administer the channel in order to modify this setting.\n\n**Changes**: Prior to Zulip 10.0 (feature level 349) a user needed to\n[have content access](/help/channel-permissions) to a channel in\norder to modify it. The exception to this rule was that organization\nadministrators can edit channel names and descriptions without\nhaving full access to the channel.\n\nNew in Zulip 10.0 (feature level 325). Prior to this\nchange, the permission to administer channels was limited to realm\nadministrators.\n\n[setting-values]: /api/group-setting-values\n',
          ),
        ),
        'can_delete_any_message_group?': type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('The ID of the [user group](/help/user-groups) with this permission.\n'),
              type({
                'direct_members?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).array(),
                  )
                  .describe(
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                  ),
                'direct_subgroups?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).array(),
                  )
                  .describe(
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                  ),
                '+': 'reject',
              }).describe('An object with these fields:\n'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).and(
          type('unknown').describe(
            'A [group-setting value][setting-values] defining the set of users\nwho have permission to delete any message in the channel.\n\nNote that a user must [have content access](/help/channel-permissions) to a\nchannel in order to delete any message in the channel.\n\nUsers present in the organization-level `can_delete_any_message_group`\nsetting can always delete any message in the channel if they\n[have content access](/help/channel-permissions) to that channel.\n\n**Changes**: New in Zulip 11.0 (feature level 407). Prior to this\nchange, only the users in `can_delete_any_message_group` were able\ndelete any message in the organization.\n\n[setting-values]: /api/group-setting-values\n',
          ),
        ),
        'can_delete_own_message_group?': type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('The ID of the [user group](/help/user-groups) with this permission.\n'),
              type({
                'direct_members?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).array(),
                  )
                  .describe(
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                  ),
                'direct_subgroups?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).array(),
                  )
                  .describe(
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                  ),
                '+': 'reject',
              }).describe('An object with these fields:\n'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).and(
          type('unknown').describe(
            'A [group-setting value][setting-values] defining the set of users\nwho have permission to delete the messages that they have sent in the channel.\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n\nNote that a user must [have content access](/help/channel-permissions) to a\nchannel in order to delete their own message in the channel.\n\nUsers with permission to delete any message in the channel\nand users present in the organization-level `can_delete_own_message_group` setting\ncan always delete their own messages in the channel if they\n[have content access](/help/channel-permissions) to that channel.\n\n**Changes**: New in Zulip 11.0 (feature level 407). Prior to this\nchange, only the users in the organization-level `can_delete_any_message_group`\nand `can_delete_own_message_group` settings were able delete their own messages in\nthe organization.\n\n[setting-values]: /api/group-setting-values\n',
          ),
        ),
        'can_move_messages_out_of_channel_group?': type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('The ID of the [user group](/help/user-groups) with this permission.\n'),
              type({
                'direct_members?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).array(),
                  )
                  .describe(
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                  ),
                'direct_subgroups?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).array(),
                  )
                  .describe(
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                  ),
                '+': 'reject',
              }).describe('An object with these fields:\n'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).and(
          type('unknown').describe(
            'A [group-setting value][setting-values] defining the set of users\nwho have permission to move messages out of this channel.\n\nNote that a user must [have content access](/help/channel-permissions) to a\nchannel in order to move messages out of the channel.\n\nChannel administrators and users present in the organization-level\n`can_move_messages_between_channels_group` setting can always move messages\nout of the channel if they [have content access](/help/channel-permissions) to\nthe channel.\n\n**Changes**: New in Zulip 11.0 (feature level 396). Prior to this\nchange, only the users in `can_move_messages_between_channels_group` were able\nmove messages between channels.\n\n[setting-values]: /api/group-setting-values\n',
          ),
        ),
        'can_move_messages_within_channel_group?': type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('The ID of the [user group](/help/user-groups) with this permission.\n'),
              type({
                'direct_members?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).array(),
                  )
                  .describe(
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                  ),
                'direct_subgroups?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).array(),
                  )
                  .describe(
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                  ),
                '+': 'reject',
              }).describe('An object with these fields:\n'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).and(
          type('unknown').describe(
            'A [group-setting value][setting-values] defining the set of users\nwho have permission to move messages within this channel.\n\nNote that a user must [have content access](/help/channel-permissions) to a\nchannel in order to move messages within the channel.\n\nChannel administrators and users present in the organization-level\n`can_move_messages_between_topics_group` setting can always move messages\nwithin the channel if they [have content access](/help/channel-permissions) to\nthe channel.\n\n**Changes**: New in Zulip 11.0 (feature level 396). Prior to this\nchange, only the users in `can_move_messages_between_topics_group` were able\nmove messages between topics of a channel.\n\n[setting-values]: /api/group-setting-values\n',
          ),
        ),
        'can_send_message_group?': type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('The ID of the [user group](/help/user-groups) with this permission.\n'),
              type({
                'direct_members?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).array(),
                  )
                  .describe(
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                  ),
                'direct_subgroups?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).array(),
                  )
                  .describe(
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                  ),
                '+': 'reject',
              }).describe('An object with these fields:\n'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).and(
          type('unknown').describe(
            'A [group-setting value][setting-values] defining the set of users\nwho have permission to post in this channel.\n\nNote that a user must have metadata access to a channel and permission\nto administer the channel in order to modify this setting.\n\nNote that using this permission to send a message to a new topic requires\nalso having permission to create new topics in the channel.\n\n**Changes**: New in Zulip 10.0 (feature level 333). Previously\n`stream_post_policy` field used to control the permission to\npost in the channel.\n\n[setting-values]: /api/group-setting-values\n',
          ),
        ),
        'can_subscribe_group?': type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('The ID of the [user group](/help/user-groups) with this permission.\n'),
              type({
                'direct_members?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).array(),
                  )
                  .describe(
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                  ),
                'direct_subgroups?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).array(),
                  )
                  .describe(
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                  ),
                '+': 'reject',
              }).describe('An object with these fields:\n'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).and(
          type('unknown').describe(
            'A [group-setting value][setting-values] defining the set of users\nwho have permission to subscribe themselves to this channel.\n\nEveryone, excluding guests, can subscribe to any public channel\nirrespective of this setting.\n\nUsers in this group can subscribe to a private channel as well.\n\nNote that a user must [have content access](/help/channel-permissions)\nto a channel and permission to administer the channel in order to\nmodify this setting.\n\n**Changes**: New in Zulip 10.0 (feature level 357).\n\n[setting-values]: /api/group-setting-values\n',
          ),
        ),
        'can_resolve_topics_group?': type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('The ID of the [user group](/help/user-groups) with this permission.\n'),
              type({
                'direct_members?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).array(),
                  )
                  .describe(
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                  ),
                'direct_subgroups?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).array(),
                  )
                  .describe(
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                  ),
                '+': 'reject',
              }).describe('An object with these fields:\n'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).and(
          type('unknown').describe(
            'A [group-setting value][setting-values] defining the set of users\nwho have permission to resolve topics in the channel.\n\nUsers who have similar realm-level permissions can resolve topics\nin a channel regardless of the value of this setting.\n\n**Changes**: New in Zulip 11.0 (feature level 402).\n\n[setting-values]: /api/group-setting-values\n',
          ),
        ),
        'can_create_topic_group?': type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('The ID of the [user group](/help/user-groups) with this permission.\n'),
              type({
                'direct_members?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).array(),
                  )
                  .describe(
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                  ),
                'direct_subgroups?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).array(),
                  )
                  .describe(
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                  ),
                '+': 'reject',
              }).describe('An object with these fields:\n'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).and(
          type('unknown').describe(
            'A [group-setting value][setting-values] defining the set of users\nwho have permission to create a new topic in this channel.\n\nNote that using this permission requires also having permission to\nsend messages in the channel.\n\nNote that this must be the `role:everyone` [system group][system-groups]\nfor [private channels with protected history][private-channels].\n\n**Changes**: New in Zulip 12.0 (feature level 441). Previously,\nif you could send messages in a channel, you could create topics in\nthe channel.\n\n[setting-values]: /api/group-setting-values\n[private-channels]: /help/channel-permissions/#private-channels\n[system-groups]: /api/group-setting-values#system-groups\n',
          ),
        ),
        'folder_id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'This parameter adds the newly created channel to the specified\n[channel folder](/help/channel-folders).\n\n**Changes**: New in Zulip 11.0 (feature level 389).\n',
          ),
        'send_new_subscription_messages?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Whether any other users newly subscribed via this request should be\nsent a direct message, from Notification Bot, notifying them about their\nnew subscription.\n\nNo direct messages are sent for any channels that are created as part of\nthis request, regardless of the value of this parameter.\n\nThe server will never send direct messages when the total number of users\nwho were subscribed to channels in this request was more than the value\nof `max_bulk_subscription_messages`, which is available in the [`POST\n/register`](/api/register-queue) response.\n\n**Changes**: Before Zulip 11.0 (feature level 397), new subscribers\nwere always sent a Notification Bot direct message, which was unduly\nexpensive when bulk-subscribing thousands of users to a channel.\n',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/me/subscriptions',
    describeRoute({
      operationId: 'unsubscribe',
      summary: 'Unsubscribe from a channel',
      tags: ['channels'],
      description:
        'Unsubscribe yourself or other users from one or more channels.\n\nIn addition to managing the current user\'s subscriptions, this\nendpoint can be used to remove other users from channels. This\nis possible in 3 situations:\n\n- Organization administrators can remove any user from any\n  channel.\n- Users can remove a bot that they own from any channel that\n  the user [can access](/help/channel-permissions).\n- Users can unsubscribe any user from a channel if they [have\n  access](/help/channel-permissions) to the channel and are a\n  member of the [user group](/api/get-user-groups) specified\n  by the [`can_remove_subscribers_group`][can-remove-parameter]\n  for the channel.\n\nWhen other users are removed from a channel, they may receive\na direct message notifying them that they were unsubscribed by\nthe current user; see\n[`send_messages_to_removed_subscribers`][send-notifications-param]\nbelow.\n\n**Changes**: Prior to Zulip 13.0 (feature level 515), the\nserver never sent direct messages to users who were unsubscribed\nfrom one or more channels by the current user.\n\nBefore Zulip 10.0 (feature level 362), subscriptions in archived\nchannels could not be modified.\n\nBefore Zulip 8.0 (feature level 208), if a user specified by\nthe [`principals`][principals-param] parameter was a\ndeactivated user, or did not exist, then an HTTP status code\nof 403 was returned with `code: "UNAUTHORIZED_PRINCIPAL"` in\nthe error response. As of this feature level, an HTTP status\ncode of 400 is returned with `code: "BAD_REQUEST"` in the\nerror response for these cases.\n\nBefore Zulip 8.0 (feature level 197),\nthe `can_remove_subscribers_group` setting\nwas named `can_remove_subscribers_group_id`.\n\nBefore Zulip 7.0 (feature level 161), the\n`can_remove_subscribers_group_id` for all channels was always\nthe system group for organization administrators.\n\nBefore Zulip 6.0 (feature level 145), users had no special\nprivileges for managing bots that they own.\n\n[principals-param]: /api/unsubscribe#parameter-principals\n[can-remove-parameter]: /api/subscribe#parameter-can_remove_subscribers_group\n[send-notifications-param]: /api/unsubscribe#parameter-send_messages_to_removed_subscribers\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                type(NonExistingChannelNameErrorSchema).and(
                  type('unknown').describe(
                    'A typical failed JSON response for when the target channel does not exist:\n',
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      type({
        subscriptions: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe(
            'A list of channel names to unsubscribe from. This parameter is called\n`streams` in our Python API.\n',
          ),
        'principals?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A list of user IDs (preferred) or Zulip API email\naddresses of the users to be subscribed to or unsubscribed\nfrom the channels specified in the `subscriptions` parameter.\n\nIf not provided, then the requesting user/bot will be\nsubscribed/unsubscribed from the specified channels.\n\n**Changes**: Before Zulip 3.0 (feature level 9), only the\nZulip API email address string format was supported.\n',
          ),
        'send_messages_to_removed_subscribers?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Whether other users unsubscribed via this request should be sent a\ndirect message, from Notification Bot, notifying them that they\nwere unsubscribed and by whom.\n\nThe server will never send direct messages when the total number of\nusers who were unsubscribed from channels in this request was more\nthan the value of `max_bulk_subscription_messages`, which is\navailable in the [`POST /register`](/api/register-queue) response.\n\n**Changes**: New in Zulip 13.0 (feature level 515).\n',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/me/subscriptions/muted_topics',
    describeRoute({
      deprecated: true,
      operationId: 'mute-topic',
      summary: 'Topic muting',
      tags: ['channels'],
      description:
        '[Mute or unmute a topic](/help/mute-a-topic) within a channel that\nthe current user is subscribed to.\n\n**Changes**: Deprecated in Zulip 7.0 (feature level 170). Clients connecting\nto newer servers should use the [POST /user_topics](/api/update-user-topic)\nendpoint, as this endpoint may be removed in a future release.\n\nBefore Zulip 7.0 (feature level 169), this endpoint\nreturned an error if asked to mute a topic that was already muted\nor asked to unmute a topic that had not previously been muted.\n',
      responses: { '200': SimpleSuccessResponse },
    }),
    validator(
      'form',
      type({
        'stream_id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'The ID of the channel to access.\n\nClients must provide either `stream` or `stream_id` as a parameter\nto this endpoint, but not both.\n\n**Changes**: New in Zulip 2.0.0.\n',
          ),
        'stream?': type('string').describe(
          'The name of the channel to access.\n\nClients must provide either `stream` or `stream_id` as a parameter\nto this endpoint, but not both. Clients should use `stream_id`\ninstead of the `stream` parameter when possible.\n',
        ),
        topic: type('string').describe(
          'The topic to (un)mute. Note that the request will succeed regardless of\nwhether any messages have been sent to the specified topic.\n\nClients should use the `max_topic_length` returned by the\n[`POST /register`](/api/register-queue) endpoint to determine\nthe maximum topic length.\n',
        ),
        op: type("'add' | 'remove'").describe(
          'Whether to mute (`add`) or unmute (`remove`) the provided topic.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/me/muted_users/:muted_user_id',
    describeRoute({
      operationId: 'mute-user',
      summary: 'Mute a user',
      tags: ['users'],
      description:
        '[Mute a user](/help/mute-a-user) from the perspective of the requesting\nuser. Messages sent by muted users will be automatically marked as read\nand hidden for the user who muted them.\n\nMuted users should be implemented by clients as follows:\n\n- The server will immediately mark all messages sent by the muted\n  user as read. This will automatically clear any existing mobile\n  push notifications related to the muted user.\n- The server will mark any new messages sent by the muted user as read\n  for the requesting user\'s account, which prevents all email and mobile\n  push notifications.\n- Clients should exclude muted users from presence lists or other UI\n  for viewing or composing one-on-one direct messages. One-on-one direct\n  messages sent by muted users should be hidden everywhere in the Zulip UI.\n- Channel messages and group direct messages sent by the muted\n  user should avoid displaying the content and name/avatar,\n  but should display that N messages by a muted user were\n  hidden (so that it is possible to interpret the messages by\n  other users who are talking with the muted user).\n- Group direct message conversations including the muted user\n  should display muted users as "Muted user", rather than\n  showing their name, in lists of such conversations, along with using\n  a blank grey avatar where avatars are displayed.\n- Administrative/settings UI elements for showing "All users that exist\n  on this channel or realm", e.g. for organization\n  administration or showing channel subscribers, should display\n  the user\'s name as normal.\n\n**Changes**: New in Zulip 4.0 (feature level 48).\n',
      responses: {
        '200': SimpleSuccessResponse,
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(
                    type(CodedErrorSchema).and(
                      type('unknown').describe(
                        "An example JSON response for when the user ID is the current\nuser's ID:\n",
                      ),
                    ),
                  ).or(
                    type(CodedErrorSchema).and(
                      type('unknown').describe(
                        'An example JSON response for when the user is nonexistent or inaccessible:\n',
                      ),
                    ),
                  ),
                ).or(
                  type(CodedErrorSchema).and(
                    type('unknown').describe(
                      'An example JSON response for when the user is already muted:\n',
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        muted_user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/me/muted_users/:muted_user_id',
    describeRoute({
      operationId: 'unmute-user',
      summary: 'Unmute a user',
      tags: ['users'],
      description:
        '[Unmute a user](/help/mute-a-user#see-your-list-of-muted-users)\nfrom the perspective of the requesting user.\n\n**Changes**: New in Zulip 4.0 (feature level 48).\n',
      responses: {
        '200': SimpleSuccessResponse,
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(CodedErrorSchema).and(
                    type('unknown').describe(
                      'An example JSON response for when the user is nonexistent or inaccessible:\n',
                    ),
                  ),
                ).or(
                  type(CodedErrorSchema).and(
                    type('unknown').describe(
                      'An example JSON response for when the user is not previously muted:\n',
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        muted_user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/me/apns_device_token',
    describeRoute({
      deprecated: true,
      operationId: 'add-apns-token',
      summary: 'Add an APNs device token',
      tags: ['users'],
      description:
        'This endpoint adds an APNs device token to register for iOS push notifications.\n\n**Changes**: Deprecated in Zulip 11.0 (feature level 406). Clients connecting\nto newer servers and with E2EE push notifications support should use the\n[Register E2EE push device](/api/register-push-device) endpoint, as this\nendpoint will be removed in a future release.\n',
      responses: {
        '200': SimpleSuccessResponse,
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(CodedErrorSchema).and(
                    type('unknown').describe(
                      "A typical failed JSON response for when the token's length is invalid\nor it is empty:\n",
                    ),
                  ),
                ).or(
                  type(CodedErrorSchema).and(
                    type('unknown').describe(
                      'A typical failed JSON response for when the APNs token is invalid:\n',
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      type({
        token: type('string').describe('The token provided by the device.\n'),
        appid: type('string').describe(
          'The ID of the Zulip app that is making the request.\n\n**Changes**: In Zulip 8.0 (feature level 223), this parameter was made\nrequired. Previously, if it was unspecified, the server would use a default\nvalue (based on the `ZULIP_IOS_APP_ID` server setting, which\ndefaulted to `"org.zulip.Zulip"`).\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/me/apns_device_token',
    describeRoute({
      deprecated: true,
      operationId: 'remove-apns-token',
      summary: 'Remove an APNs device token',
      tags: ['users'],
      description:
        'This endpoint removes an APNs device token for iOS push notifications.\n\n**Changes**: Deprecated in Zulip 11.0 (feature level 406) and will be\nremoved in a future release. Clients connecting to newer servers and\nwith E2EE push notifications support should delete the account record\nin their local accounts table that corresponds to the `push_account_id`\nsupplied when registering via the [Register E2EE push device](/api/register-push-device)\nendpoint, to stop displaying notifications for that registration.\n',
      responses: {
        '200': SimpleSuccessResponse,
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(CodedErrorSchema).and(
                    type('unknown').describe(
                      "A typical failed JSON response for when the token's length is invalid\nor it is empty:\n",
                    ),
                  ),
                ).or(
                  type(CodedErrorSchema).and(
                    type('unknown').describe(
                      'A typical failed JSON response for when the token does not exist:\n',
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      type({ token: type('string').describe('The token provided by the device.\n') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/me/android_gcm_reg_id',
    describeRoute({
      deprecated: true,
      operationId: 'add-fcm-token',
      summary: 'Add an FCM registration token',
      tags: ['users'],
      description:
        'This endpoint adds an FCM registration token for push notifications.\n\n**Changes**: Deprecated in Zulip 11.0 (feature level 406). Clients connecting\nto newer servers and with E2EE push notifications support should use the\n[Register E2EE push device](/api/register-push-device) endpoint, as this\nendpoint will be removed in a future release.\n',
      responses: {
        '200': SimpleSuccessResponse,
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                type(CodedErrorSchema).and(
                  type('unknown').describe(
                    "A typical failed JSON response for when the token's length is invalid\nor is empty:\n",
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      type({ token: type('string').describe('The token provided by the device.\n') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/me/android_gcm_reg_id',
    describeRoute({
      deprecated: true,
      operationId: 'remove-fcm-token',
      summary: 'Remove an FCM registration token',
      tags: ['users'],
      description:
        'This endpoint removes an FCM registration token for push notifications.\n\n**Changes**: Deprecated in Zulip 11.0 (feature level 406) and will be\nremoved in a future release. Clients connecting to newer servers and\nwith E2EE push notifications support should delete the account record\nin their local accounts table that corresponds to the `push_account_id`\nsupplied when registering via the [Register E2EE push device](/api/register-push-device)\nendpoint, to stop displaying notifications for that registration.\n',
      responses: {
        '200': SimpleSuccessResponse,
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(CodedErrorSchema).and(
                    type('unknown').describe(
                      "A typical failed JSON response for when the token's length is invalid\nor is empty:\n",
                    ),
                  ),
                ).or(
                  type(CodedErrorSchema).and(
                    type('unknown').describe(
                      'A typical failed JSON response for when the token does not exist:\n',
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      type({ token: type('string').describe('The token provided by the device.\n') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/subscriptions/:stream_id',
    describeRoute({
      operationId: 'get-subscription-status',
      summary: 'Get subscription status',
      tags: ['channels'],
      description:
        'Check whether a user is subscribed to a channel.\n\n**Changes**: Prior to Zulip 12.0 (feature level 458), this endpoint\ndid not support querying subscriptions of bot users.\n\nNew in Zulip 3.0 (feature level 12).\n',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        stream_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/channels',
    describeRoute({
      operationId: 'get-user-channels',
      summary: "Get a user's subscribed channels",
      tags: ['channels'],
      description:
        'Gets the list of channels that the target user is subscribed to.\n\nThe [channel security model](/help/channel-permissions) means only those\nsubscribed channels to which the acting user has metadata access are\nreturned.\n\nFor organization administrators, this is guaranteed to be all channels\nthe target user is subscribed to, since organization administrators\nimplicitly have metadata access to all channels.\n\n**Changes**: Prior to Zulip 12.0 (feature level 458), target users that\nwere bots resulted in a permissions error.\n\nNew in Zulip 12.0 (feature level 440).\n',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/me/avatar',
    describeRoute({
      operationId: 'upload-avatar',
      summary: 'Upload your profile picture',
      tags: ['users'],
      description:
        'Upload a new [profile picture](/help/change-your-profile-picture)\nfor the current user.\n\nThe maximum allowed file size is available in the `max_avatar_file_size_mib`\nfield in the [`POST /register`](/api/register-queue) response.\n\nIn organizations that\n[restrict profile picture changes](/help/restrict-profile-picture-changes),\nonly administrators can use this endpoint.\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(
                    type(
                      type(CodedErrorSchema).and(
                        type('unknown').describe(
                          'An example JSON response for when the request did not include\nexactly one file:\n',
                        ),
                      ),
                    ).or(
                      type(CodedErrorSchema).and(
                        type('unknown').describe(
                          'An example JSON response for when the uploaded file exceeds the\nmaximum allowed size:\n',
                        ),
                      ),
                    ),
                  ).or(
                    type(CodedErrorSchema).and(
                      type('unknown').describe(
                        'An example JSON response for when the uploaded file\nis not a supported image format:\n',
                      ),
                    ),
                  ),
                ).or(
                  type(CodedErrorSchema).and(
                    type('unknown').describe(
                      'An example JSON response for when a non-administrator attempts\nto change their profile picture in an organization that has\ndisabled profile picture changes:\n',
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('form', type({ file: 'File', '+': 'reject' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/me/avatar',
    describeRoute({
      operationId: 'delete-avatar',
      summary: 'Delete your profile picture',
      tags: ['users'],
      description:
        "Delete the current user's uploaded [profile picture](/help/change-your-profile-picture),\nreverting to the organization's\n[default style for profile pictures](/help/configure-default-profile-pictures).\n\nThis endpoint is idempotent: if the current user has not uploaded a\ncustom profile picture, the request succeeds without making any\nchanges.\n\nIn organizations that\n[restrict profile picture changes](/help/restrict-profile-picture-changes),\nonly administrators can use this endpoint.\n\n**Changes**: Prior to Zulip 12.0 (feature level 443), this endpoint\nwas not idempotent; calling it when the current user had not\nuploaded a custom profile picture would still increment their\navatar version and send a redundant user update event to\nclients.\n",
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                type(CodedErrorSchema).and(
                  type('unknown').describe(
                    'An example JSON response for when a non-administrator attempts\nto change their profile picture in an organization that has\ndisabled profile picture changes:\n',
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/me/subscriptions/properties',
    describeRoute({
      operationId: 'update-subscription-settings',
      summary: 'Bulk update subscription settings',
      tags: ['channels'],
      description:
        "Update the current user's personal settings for channels they are\nsubscribed to. These settings include [color](/help/change-the-color-of-a-channel),\n[muting](/help/mute-a-channel), [pinning](/help/pin-a-channel)\nand [per-channel notification settings](/help/channel-notifications).\n\nThere is a single channel alternative to this bulk endpoint:\n[`POST /users/me/subscriptions/{stream_id}`](/api/update-subscription-property).\n\n**Changes**: Prior to Zulip 5.0 (feature level 111), the response object\nincluded the `subscription_data` in the request. The endpoint now returns\nthe more ergonomic [`ignored_parameters_unsupported`][ignored-parameters]\narray instead.\n\n[ignored-parameters]: /api/rest-error-handling#ignored-parameters\n",
      responses: { '200': SuccessIgnoredParametersResponse },
    }),
    validator(
      'form',
      type({
        subscription_data: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                stream_id: type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .describe('The unique ID of a channel.\n'),
                property: SubscriptionPropertySchema,
                value: type('unknown')
                  .pipe((data, ctx) => {
                    for (const branch of [
                      type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                        .describe('The new boolean value for the specified property.\n'),
                      type('string')
                        .pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        })
                        .describe('The new integer value for the specified property.\n'),
                      type('string').describe(
                        "The hex value of the user's display color for the channel.\n",
                      ),
                    ]) {
                      const out = branch(data)
                      if (!(out instanceof type.errors)) return out
                    }
                    return ctx.error('one of the members')
                  })
                  .describe(
                    'The new value of the property being modified.\n\nIf the property is `"color"`, then `value` is a string\nrepresenting the hex value of the user\'s display\ncolor for the channel. If the property is\n`"web_left_sidebar_topics_order"`, then `value` is an integer.\nFor all other above properties, `value` is a boolean.\n\n**Changes**: Integer values are new in Zulip 14.0 (feature level 525).\n',
                  ),
                '+': 'reject',
              }),
            ).array(),
          )
          .describe(
            'A list of objects that describe the changes that should be applied in\neach subscription. Each object represents a subscription, and must have\na `stream_id` key that identifies the channel, as well as the `property`\nbeing modified and its new `value`.\n',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/me/subscriptions/:stream_id',
    describeRoute({
      operationId: 'update-subscription-property',
      summary: 'Update a subscription setting',
      tags: ['channels'],
      description:
        "Update the current user's personal settings for a specific channel they\nare subscribed to. These settings include [color](/help/change-the-color-of-a-channel),\n[muting](/help/mute-a-channel), [pinning](/help/pin-a-channel)\nand [per-channel notification settings](/help/channel-notifications).\n\nThis is a single channel alternative to the bulk endpoint:\n[`POST /users/me/subscriptions/properties`](/api/update-subscription-settings).\n",
      responses: { '200': SimpleSuccessResponse },
    }),
    validator(
      'param',
      type({
        stream_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'form',
      type({
        property: SubscriptionPropertySchema,
        value: type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('The new boolean value for the specified property.\n'),
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('The new integer value for the specified property.\n'),
              type('string').describe(
                "The hex value of the user's display color for the channel.\n",
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'The new value of the property being modified.\n\nIf the property is `"color"`, then `value` is a string\nrepresenting the hex value of the user\'s display\ncolor for the channel. If the property is\n`"web_left_sidebar_topics_order"`, then `value` is an integer.\nFor all other above properties, `value` is a boolean.\n\n**Changes**: Integer values are new in Zulip 14.0 (feature level 525).\n',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:email',
    describeRoute({
      operationId: 'get-user-by-email',
      summary: 'Get a user by email',
      tags: ['users'],
      description:
        "Fetch details for a single user in the organization given a Zulip\nAPI email address.\n\nYou can also fetch details on [all users in the organization](/api/get-users)\nor [by user ID](/api/get-user).\n\nFetching by user ID is generally recommended when possible,\nas a user might [change their email address](/help/change-your-email-address)\nor change their [email address visibility](/help/configure-email-visibility),\neither of which could change the client's ability to look them up by that\nemail address.\n\n**Changes**: In Zulip 12.0 (feature level 437), fixed a bug\ndating to feature level 232, which caused guest users to\nreceive fake backwards-compatibility users in the format\nintended for clients using `POST /register` without the\n`user_list_incomplete` client capability.\n\nStarting with Zulip 10.0 (feature level 302), the real email\naddress can be used in the `email` parameter and will fetch the target user's\ndata if and only if the target's email visibility setting permits the requester\nto see the email address.\nThe dummy email addresses of the form `user{id}@{realm.host}` still work, and\nwill now work for **all** users, via identifying them by the embedded user ID.\n\nNew in Zulip Server 4.0 (feature level 39).\n",
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                type(JsonSuccessBaseSchema).and(
                  type({
                    'result?': 'unknown',
                    'msg?': 'unknown',
                    'ignored_parameters_unsupported?': 'unknown',
                    'user?': UserSchema,
                    '+': 'reject',
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ email: 'string' })),
    validator(
      'query',
      type({
        'client_gravatar?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_custom_profile_fields?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:email',
    describeRoute({
      operationId: 'update-user-by-email',
      summary: 'Update a user by email',
      tags: ['users'],
      description:
        "Administrative endpoint to update the details of another user in the organization by their email address.\nWorks the same way as [`PATCH /users/{user_id}`](/api/update-user) but fetching the target user by their\nreal email address.\n\nThe requester needs to have permission to view the target user's real email address, subject to the\nuser's email address visibility setting. Otherwise, the dummy address of the format\n`user{id}@{realm.host}` needs be used. This follows the same rules as `GET /users/{email}`.\n\n**Changes**: New in Zulip 10.0 (feature level 313).\n",
      responses: {
        '200': SimpleSuccessResponse,
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                type(CodedErrorSchema).and(
                  type('unknown').describe('A typical unsuccessful JSON response:\n'),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ email: 'string' })),
    validator(
      'form',
      type({
        'full_name?': type('string').describe(
          "The user's full name.\n\n**Changes**: Removed unnecessary JSON-encoding of this parameter in\nZulip 5.0 (feature level 106).\n",
        ),
        'role?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'New [role](/api/roles-and-permissions) for the user. Roles are encoded as:\n\n- Organization owner: 100\n- Organization administrator: 200\n- Organization moderator: 300\n- Member: 400\n- Guest: 600\n\nOnly organization owners can add or remove the owner role.\n\nThe owner role cannot be removed from the only organization owner.\n\n**Changes**: New in Zulip 3.0 (feature level 8), replacing the previous\npair of `is_admin` and `is_guest` boolean parameters. Organization moderator\nrole added in Zulip 4.0 (feature level 60).\n',
          ),
        'profile_data?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                id: type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .describe('The ID of the custom profile field to update.\n'),
                value: type('unknown')
                  .pipe((data, ctx) => {
                    for (const branch of [
                      type('string | null').describe(
                        'A string value that matches the [type of the custom profile\nfield](/help/custom-profile-fields#profile-field-types), e.g., if the\nprofile field type is a link then the string must be a URL.\n',
                      ),
                      type('unknown')
                        .pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(
                            type('string').pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                ? Number(data)
                                : Number.NaN
                              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                            }),
                          ).array(),
                        )
                        .describe(
                          'An array of integer user IDs, which is for the **Users** type of\n[custom profile field](/help/custom-profile-fields#profile-field-types).\n',
                        ),
                    ]) {
                      const out = branch(data)
                      if (!(out instanceof type.errors)) return out
                    }
                    return ctx.error('one of the members')
                  })
                  .describe(
                    'The new value for the user of the specified custom profile field.\n\nIf null, then any value already set for the specified custom\nprofile field will be removed.\n',
                  ),
                '+': 'reject',
              }),
            ).array(),
          )
          .describe(
            'An array of objects describing updates to the [custom profile\nfield](/help/custom-profile-fields) data for the user.\n',
          ),
        'new_email?': type('string').describe(
          'New email address for the user. Requires the user making the request\nto be an organization owner and additionally have the `.can_change_user_emails`\nspecial permission.\n\n**Changes**: New in Zulip 10.0 (feature level 285).\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id',
    describeRoute({
      operationId: 'get-user',
      summary: 'Get a user',
      tags: ['users'],
      description:
        "Fetch details for a single user in the organization.\n\nYou can also fetch details on [all users in the organization](/api/get-users)\nor [by a user's Zulip API email](/api/get-user-by-email).\n\n**Changes**: In Zulip 12.0 (feature level 437), fixed a bug\ndating to feature level 232, which caused guest users to\nreceive fake backwards-compatibility users in the format\nintended for clients using `POST /register` without the\n`user_list_incomplete` client capability.\n\nNew in Zulip 3.0 (feature level 1).\n",
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                type(JsonSuccessBaseSchema).and(
                  type({
                    'result?': 'unknown',
                    'msg?': 'unknown',
                    'ignored_parameters_unsupported?': 'unknown',
                    'user?': UserSchema,
                    '+': 'reject',
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'client_gravatar?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_custom_profile_fields?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id',
    describeRoute({
      operationId: 'deactivate-user',
      summary: 'Deactivate a user',
      tags: ['users'],
      description:
        "[Deactivates a\nuser](https://zulip.com/help/deactivate-or-reactivate-a-user)\ngiven their user ID.\n\nNote that any bots controlled by the user will be deactivated\nbefore the user; clients that don't want this behavior are\nexpected to prompt the user to adjust the bot's owners before\nmaking this API request.\n",
      responses: {
        '200': SimpleSuccessResponse,
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                type(CodedErrorSchema).and(
                  type('unknown').describe(
                    'An example JSON error response when attempting to deactivate the only\norganization owner in an organization:\n',
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'form',
      type({
        'deactivation_notification_comment?': type('string').describe(
          'If not `null`, requests that the deactivated user receive\na notification email about their account deactivation.\n\nIf not `""`, encodes custom text written by the administrator\nto be included in the notification email.\n\n**Changes**: New in Zulip 5.0 (feature level 135).\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:user_id',
    describeRoute({
      operationId: 'update-user',
      summary: 'Update a user',
      tags: ['users'],
      description:
        "Administrative endpoint to update the details of another user in the organization.\n\nSupports everything an administrator can do to edit details of another\nuser's account, including editing full name,\n[role](/help/user-roles), and [custom profile\nfields](/help/custom-profile-fields).\n",
      responses: {
        '200': SimpleSuccessResponse,
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                type(CodedErrorSchema).and(
                  type('unknown').describe('A typical unsuccessful JSON response:\n'),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'form',
      type({
        'full_name?': type('string').describe(
          "The user's full name.\n\n**Changes**: Removed unnecessary JSON-encoding of this parameter in\nZulip 5.0 (feature level 106).\n",
        ),
        'role?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'New [role](/api/roles-and-permissions) for the user. Roles are encoded as:\n\n- Organization owner: 100\n- Organization administrator: 200\n- Organization moderator: 300\n- Member: 400\n- Guest: 600\n\nOnly organization owners can add or remove the owner role.\n\nThe owner role cannot be removed from the only organization owner.\n\n**Changes**: New in Zulip 3.0 (feature level 8), replacing the previous\npair of `is_admin` and `is_guest` boolean parameters. Organization moderator\nrole added in Zulip 4.0 (feature level 60).\n',
          ),
        'profile_data?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                id: type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .describe('The ID of the custom profile field to update.\n'),
                value: type('unknown')
                  .pipe((data, ctx) => {
                    for (const branch of [
                      type('string | null').describe(
                        'A string value that matches the [type of the custom profile\nfield](/help/custom-profile-fields#profile-field-types), e.g., if the\nprofile field type is a link then the string must be a URL.\n',
                      ),
                      type('unknown')
                        .pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(
                            type('string').pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                ? Number(data)
                                : Number.NaN
                              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                            }),
                          ).array(),
                        )
                        .describe(
                          'An array of integer user IDs, which is for the **Users** type of\n[custom profile field](/help/custom-profile-fields#profile-field-types).\n',
                        ),
                    ]) {
                      const out = branch(data)
                      if (!(out instanceof type.errors)) return out
                    }
                    return ctx.error('one of the members')
                  })
                  .describe(
                    'The new value for the user of the specified custom profile field.\n\nIf null, then any value already set for the specified custom\nprofile field will be removed.\n',
                  ),
                '+': 'reject',
              }),
            ).array(),
          )
          .describe(
            'An array of objects describing updates to the [custom profile\nfield](/help/custom-profile-fields) data for the user.\n',
          ),
        'new_email?': type('string').describe(
          'New email address for the user. Requires the user making the request\nto be an organization owner and additionally have the `.can_change_user_emails`\nspecial permission.\n\n**Changes**: New in Zulip 10.0 (feature level 285).\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

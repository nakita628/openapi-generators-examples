import { t, type UnwrapSchema } from 'elysia'
import {
  CodedErrorSchema,
  CodedErrorBaseSchema,
  IgnoredParametersSuccessSchema,
  InvalidChannelErrorSchema,
  JsonSuccessBaseSchema,
  LegacyPresenceFormatSchema,
  ModernPresenceFormatSchema,
  NonExistingChannelNameErrorSchema,
  ProfileDataSchema,
  ProfileDataUpdateSchema,
  SubscriptionSchema,
  SubscriptionPropertySchema,
  SubscriptionPropertyValueSchema,
  UserSchema,
  UserStatusSchema,
} from '../../components/schemas'

export const UsersModel = {
  getUsersQuery: t.Object({
    client_gravatar: t.Optional(t.Boolean({ default: true })),
    include_custom_profile_fields: t.Optional(t.Boolean({ default: false })),
    user_ids: t.Optional(t.ArrayString(t.Integer({ maximum: 9007199254740991 }))),
  }),
  getUsersResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        members: t.Optional(
          t.Array(UserSchema, {
            description:
              'A list of `user` objects, each containing details about a user in the\norganization.\n',
          }),
        ),
      },
      {
        additionalProperties: false,
        example: {
          msg: '',
          result: 'success',
          members: [
            {
              is_active: true,
              email: 'AARON@zulip.com',
              delivery_email: null,
              is_admin: false,
              is_owner: false,
              role: 400,
              avatar_url:
                'https://secure.gravatar.com/avatar/818c212b9f8830dfef491b3f7da99a14?d=identicon&version=1',
              bot_type: null,
              timezone: '',
              is_bot: false,
              user_id: 7,
              profile_data: {},
              is_guest: false,
              date_joined: '2019-10-20T07:50:53.728864+00:00',
              full_name: 'aaron',
              is_imported_stub: false,
            },
            {
              date_joined: '2019-10-20T07:50:53.729659+00:00',
              full_name: 'King Hamlet',
              is_guest: false,
              profile_data: {
                '1': { value: '+0-11-23-456-7890', rendered_value: '<p>+0-11-23-456-7890</p>' },
                '2': {
                  value: 'I am:\n* The prince of Denmark\n* Nephew to the usurping Claudius',
                  rendered_value:
                    '<p>I am:</p>\n<ul>\n<li>The prince of Denmark</li>\n<li>Nephew to the usurping Claudius</li>\n</ul>',
                },
                '3': { rendered_value: '<p>Dark chocolate</p>', value: 'Dark chocolate' },
                '4': { value: '0' },
                '5': { value: '1900-01-01' },
                '6': { value: 'https://blog.zulig.org' },
                '7': { value: '[11]' },
                '8': { value: 'zulipbot' },
              },
              user_id: 10,
              is_bot: false,
              bot_type: null,
              timezone: '',
              is_admin: false,
              is_owner: false,
              role: 400,
              avatar_url:
                'https://secure.gravatar.com/avatar/6d8cad0fd00256e7b40691d27ddfd466?d=identicon&version=1',
              is_active: true,
              email: 'hamlet@zulip.com',
              delivery_email: null,
              is_imported_stub: false,
            },
            {
              bot_owner_id: 11,
              is_guest: false,
              date_joined: '2019-10-20T12:52:17.862053+00:00',
              full_name: "Iago's Bot",
              email: 'iago-bot@zulipdev.com',
              delivery_email: 'iago-bot@zulipdev.com',
              is_active: true,
              avatar_url:
                'https://secure.gravatar.com/avatar/7328586831cdbb1627649bd857b1ee8c?d=identicon&version=1',
              is_admin: false,
              is_owner: false,
              role: 400,
              user_id: 23,
              bot_type: 1,
              timezone: '',
              is_bot: true,
              is_imported_stub: false,
            },
          ],
        },
      },
    ),
  ]),
  createUserBody: t.Object({
    email: t.String({
      example: 'username@example.com',
      description: 'The email address of the new user.\n',
    }),
    password: t.String({ example: 'abcd1234', description: 'The password of the new user.\n' }),
    full_name: t.String({ example: 'New User', description: 'The full name of the new user.\n' }),
  }),
  createUserResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        user_id: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'The ID assigned to the newly created user.\n\n**Changes**: New in Zulip 4.0 (feature level 30).\n',
          }),
        ),
      },
      { additionalProperties: false, example: { msg: '', result: 'success', user_id: 25 } },
    ),
  ]),
  createUserResponse400: t.Intersect([CodedErrorSchema, t.Unknown()]),
  reactivateUserParams: t.Object({ user_id_or_email: t.Integer({ maximum: 9007199254740991 }) }),
  getUserStatusParams: t.Object({ user_id_or_email: t.Integer({ maximum: 9007199254740991 }) }),
  getUserStatusResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        status: t.Optional(t.Intersect([t.Unknown(), UserStatusSchema])),
      },
      {
        additionalProperties: false,
        example: {
          result: 'success',
          msg: '',
          status: {
            status_text: 'on vacation',
            emoji_name: 'car',
            emoji_code: '1f697',
            reaction_type: 'unicode_emoji',
          },
        },
      },
    ),
  ]),
  getUserStatusResponse400: t.Intersect([CodedErrorSchema, t.Unknown()]),
  updateStatusForUserParams: t.Object({
    user_id_or_email: t.Integer({ maximum: 9007199254740991 }),
  }),
  updateStatusForUserBody: t.Object({
    status_text: t.Optional(
      t.String({
        example: 'on vacation',
        description:
          "The text content of the status message. Sending the empty string\nwill clear the user's status.\n\n**Note**: The limit on the size of the message is 60 Unicode code points.\n",
      }),
    ),
    emoji_name: t.Optional(
      t.String({
        example: 'car',
        description:
          'The name for the emoji to associate with this status.\n\n**Changes**: New in Zulip 5.0 (feature level 86).\n',
      }),
    ),
    emoji_code: t.Optional(
      t.String({
        example: '1f697',
        description:
          'A unique identifier, defining the specific emoji codepoint requested,\nwithin the namespace of the `reaction_type`.\n\n**Changes**: New in Zulip 5.0 (feature level 86).\n',
      }),
    ),
    reaction_type: t.Optional(
      t.String({
        example: 'unicode_emoji',
        description:
          'A string indicating the type of emoji. Each emoji `reaction_type`\nhas an independent namespace for values of `emoji_code`.\n\nMust be one of the following values:\n\n- `unicode_emoji` : In this namespace, `emoji_code` will be a\n  dash-separated hex encoding of the sequence of Unicode codepoints\n  that define this emoji in the Unicode specification.\n\n- `realm_emoji` : In this namespace, `emoji_code` will be the ID of\n  the uploaded [custom emoji](/help/custom-emoji).\n\n- `zulip_extra_emoji` : These are special emoji included with Zulip.\n  In this namespace, `emoji_code` will be the name of the emoji (e.g.\n  "zulip").\n\n**Changes**: New in Zulip 5.0 (feature level 86).\n',
      }),
    ),
  }),
  updateStatusForUserResponse400: t.Union([
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
  ]),
  getUserPresenceParams: t.Object({ user_id_or_email: t.String() }),
  getUserPresenceResponse200: t.Intersect(
    [
      JsonSuccessBaseSchema,
      t.Object(
        {
          result: t.Optional(t.Unknown()),
          msg: t.Optional(t.Unknown()),
          ignored_parameters_unsupported: t.Optional(t.Unknown()),
          server_timestamp: t.Optional(
            t.Number({
              description:
                'The time when the server fetched the `presence` data\nincluded in the response. Matches the similar field\nin other presence responses.\n\n**Changes**: New in Zulip 12.0 (feature level 497).\n',
            }),
          ),
          presence: t.Optional(
            t.Object(
              {
                active_timestamp: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'The UNIX timestamp of the last time a client connected\nto Zulip reported that the user was actually present.\n',
                  }),
                ),
                idle_timestamp: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'The UNIX timestamp of the last time the user had a\nclient connected to Zulip, including idle clients.\n',
                  }),
                ),
                website: t.Object(
                  {
                    status: t.Optional(
                      t.UnionEnum(['idle', 'active'], {
                        description:
                          'The status of the user. Will be either `"idle"` or\n`"active"`.\n',
                        default: undefined,
                      }),
                    ),
                    timestamp: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        description:
                          "The UNIX timestamp of when the user's presence data\nwas last updated.\n",
                      }),
                    ),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'Presence details for the user in the legacy format.\nStarting with Zulip 7.0 (feature level 178), the\n`website` and `aggregated` dictionaries always contain\nidentical data, since the server no longer stores which\nclient submitted presence updates.\n',
                  },
                ),
                aggregated: t.Object(
                  {
                    status: t.Optional(
                      t.UnionEnum(['idle', 'active', 'offline'], {
                        description:
                          'The status of the user. Will be either `"idle"`,\n`"active"`, or `"offline"`.\n',
                        default: undefined,
                      }),
                    ),
                    timestamp: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        description:
                          "The UNIX timestamp of when the user's presence data\nwas last updated.\n",
                      }),
                    ),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'Presence details for the user in the legacy format.\nUnlike `website`, the `status` will be `"offline"` if\nthe most recent presence update is older than the\nserver\'s offline threshold.\n',
                  },
                ),
              },
              {
                additionalProperties: false,
                description:
                  'An object containing the presence details for the user.\n\nThe object contains both the modern format fields\n(`active_timestamp` and `idle_timestamp`) and the legacy\nformat fields (`website` and `aggregated` dictionaries,\nwhich contain a timestamp and a status string). New\nintegrations should use the modern fields; the legacy\nfields are retained for backwards compatibility.\n\n**Changes**: In Zulip 12.0 (feature level 497),\nthe `website` and `aggregated` legacy dictionaries were\nrestored alongside the modern fields, for backwards\ncompatibility with integrations written against earlier\nversions of the API.\n\nIn Zulip 12.0 (feature level 487), the `active_timestamp`\nand `idle_timestamp` fields were added to this object, and\nthe `website` and `aggregated` dictionaries were\ntemporarily removed.\n',
              },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ],
    {
      example: {
        msg: '',
        server_timestamp: 1656958540.123,
        presence: {
          active_timestamp: 1656958520,
          idle_timestamp: 1656958530,
          website: { status: 'active', timestamp: 1656958520 },
          aggregated: { status: 'active', timestamp: 1656958520 },
        },
        result: 'success',
      },
    },
  ),
  getOwnUserResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        avatar_url: t.Optional(
          t.String({
            example: 'x',
            description:
              "URL for the requesting user's avatar.\n\n**Changes**: New in Zulip 2.1.0.\n",
          }),
        ),
        avatar_version: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 1,
            description:
              "Version for the requesting user's avatar. Used for cache-busting requests\nfor the user's avatar. Clients generally shouldn't need to use this;\nmost avatar URLs sent by Zulip will already end with `?v={avatar_version}`.\n\n**Changes**: New in Zulip 3.0 (feature level 10).\n",
          }),
        ),
        email: t.Optional(
          t.String({
            example: 'iago@zulip.com',
            description: 'Zulip API email of the requesting user.\n',
          }),
        ),
        full_name: t.Optional(
          t.String({ example: 'Iago', description: 'Full name of the requesting user.\n' }),
        ),
        is_admin: t.Optional(
          t.Boolean({
            example: true,
            description: 'A boolean indicating if the requesting user is an admin.\n',
          }),
        ),
        is_owner: t.Optional(
          t.Boolean({
            example: false,
            description:
              'A boolean indicating if the requesting user is\nan organization owner.\n\n**Changes**: New in Zulip 3.0 (feature level 8).\n',
          }),
        ),
        role: t.Optional(
          t.UnionEnum([100, 200, 300, 400, 600], {
            description:
              '[Organization-level role](/api/roles-and-permissions) of\nthe requesting user.\nPossible values are:\n\n- 100 = Organization owner\n- 200 = Organization administrator\n- 300 = Organization moderator\n- 400 = Member\n- 600 = Guest\n\n**Changes**: New in Zulip 4.0 (feature level 59).\n',
            default: undefined,
          }),
        ),
        is_guest: t.Optional(
          t.Boolean({
            example: false,
            description:
              'A boolean indicating if the requesting user is a guest.\n\n**Changes**: New in Zulip 3.0 (feature level 10).\n',
          }),
        ),
        is_bot: t.Optional(
          t.Boolean({
            example: false,
            description: 'A boolean indicating if the requesting user is a bot.\n',
          }),
        ),
        is_active: t.Optional(
          t.Boolean({
            example: true,
            description:
              'A boolean specifying whether the requesting user account\nhas been deactivated.\n\n**Changes**: New in Zulip 3.0 (feature level 10).\n',
          }),
        ),
        timezone: t.Optional(
          t.String({
            example: '',
            description:
              "The IANA identifier of the requesting user's [profile time zone](/help/change-your-timezone),\nwhich is used primarily to display the user's local time to other users.\n\n**Changes**: New in Zulip 3.0 (feature level 10).\n",
          }),
        ),
        date_joined: t.Optional(
          t.String({
            example: '2019-10-20T07:50:53.728864+00:00',
            description:
              'The time when the user joined. For users imported from other\napplications and users created via the API, this is set to the\naccount creation time until the user logs in for the first time,\nafter which it is updated to that login time.\n\nFor imported users, clients can use the `is_imported_stub` flag\nto determine how to display this field: when `is_imported_stub`\nis `true`, the user has not yet logged in and this value is the\naccount creation time during import; when `is_imported_stub` is\n`false`, this value reflects when the user first logged in.\n\n**Changes**: Starting with Zulip 12.0 (feature level 475),\nthis field is updated when an imported stub user or a user created\nvia the API logs in for the first time.\n\nNew in Zulip 3.0 (feature level 10).\n',
          }),
        ),
        max_message_id: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 30,
            description:
              'The integer ID of the last message received by the requesting\nuser\'s account.\n\n**Deprecated**. We plan to remove this in favor of recommending\nusing `GET /messages` with `"anchor": "newest"`.\n',
            deprecated: true,
          }),
        ),
        user_id: t.Optional(
          t.Integer({ maximum: 9007199254740991, example: 1, description: "The user's ID.\n" }),
        ),
        delivery_email: t.Optional(
          t.String({
            description:
              "The requesting user's real email address.\n\n**Changes**: Prior to Zulip 7.0 (feature level 163), this field was\npresent only when `email_address_visibility` was restricted and the\nrequesting user had permission to access realm users' emails. As of\nthis feature level, this field is always present.\n",
          }),
        ),
        is_imported_stub: t.Optional(
          t.Boolean({
            example: false,
            description:
              "Indicates whether this user object is a stub account imported from\nanother chat system. Stub accounts are used to represent the senders\nfor imported messages. Stub accounts can be converted to regular Zulip\naccounts when the user starts using Zulip, preserving that imported\nuser's message history.\n\n**Changes**: New in Zulip 12.0 (feature level 433).\n",
          }),
        ),
        profile_data: t.Optional(ProfileDataSchema),
      },
      {
        additionalProperties: false,
        example: {
          avatar_url:
            'https://secure.gravatar.com/avatar/af4f06322c177ef4e1e9b2c424986b54?d=identicon&version=1',
          avatar_version: 1,
          email: 'iago@zulip.com',
          delivery_email: 'iago@zulip.com',
          full_name: 'Iago',
          is_admin: true,
          is_owner: false,
          role: 200,
          is_guest: false,
          is_bot: false,
          is_active: true,
          timezone: '',
          date_joined: '2019-10-20T07:50:53.728864+00:00',
          max_message_id: 30,
          msg: '',
          result: 'success',
          user_id: 5,
          is_imported_stub: false,
          profile_data: {
            '1': { value: '+1-234-567-8901', rendered_value: '<p>+1-234-567-8901</p>' },
            '2': { rendered_value: '<p>Betrayer of Othello.</p>', value: 'Betrayer of Othello.' },
            '3': { value: 'Apples', rendered_value: '<p>Apples</p>' },
            '4': { value: 'emacs' },
            '5': { value: '2000-01-01' },
            '6': { value: 'https://zulip.readthedocs.io/en/latest/' },
            '7': { value: '[10]' },
            '8': { value: 'zulip' },
          },
        },
      },
    ),
  ]),
  deactivateOwnUserResponse400: t.Intersect([
    CodedErrorBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        code: t.Optional(t.Unknown()),
        entity: t.String({
          description:
            'An internationalized string that notes if the current user is the only\norganization owner or the only user in the organization.\n',
        }),
        is_last_owner: t.Boolean({
          description:
            'Whether the current user is the only organization owner (meaning there\nare other active users in the organization) or the only active user in the\norganization.\n',
        }),
      },
      {
        additionalProperties: false,
        example: {
          code: 'CANNOT_DEACTIVATE_LAST_USER',
          msg: 'Cannot deactivate the only organization owner',
          result: 'error',
          entity: 'organization owner',
          is_last_owner: true,
        },
        description:
          'If the current user is the only organization owner or only user in the\norganization, their account cannot be deactivated and an error response\nwill be returned. The `is_last_owner` field in the error response\nindicates whether the user is the only owner (`true`) or the only user\n(`false`). The `entity` field in the error response is a internationalized\nstring that notes if the current user is the only organization owner or\nthe only user.\n\nAn example JSON error response when the current user is the only\norganization owner in the organization:\n',
      },
    ),
  ]),
  regenerateApiKeyResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        api_key: t.String({ description: 'The new API key for the user.' }),
      },
      {
        additionalProperties: false,
        example: { result: 'success', msg: '', api_key: 'a1b2c3d4e5f6g7h8i9j0' },
      },
    ),
  ]),
  getAlertWordsResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        alert_words: t.Optional(
          t.Array(t.String(), {
            description:
              'An array of strings, where each string is an alert word (or phrase)\nconfigured by the user.\n',
          }),
        ),
      },
      {
        additionalProperties: false,
        example: { result: 'success', msg: '', alert_words: ['natural', 'illustrious'] },
      },
    ),
  ]),
  addAlertWordsBody: t.Object({
    alert_words: t.ArrayQuery(t.String(), {
      example: ['foo', 'bar'],
      description:
        "An array of strings to be added to the user's set of configured\nalert words. Strings already present in the user's set of alert words\nalready are ignored.\n\nAlert words are case insensitive.\n",
    }),
  }),
  addAlertWordsResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        alert_words: t.Optional(
          t.Array(t.String(), {
            description:
              'An array of strings, where each string is an alert word (or phrase)\nconfigured by the user.\n',
          }),
        ),
      },
      {
        additionalProperties: false,
        example: {
          result: 'success',
          msg: '',
          alert_words: ['foo', 'bar', 'natural', 'illustrious'],
        },
      },
    ),
  ]),
  addAlertWordsResponse400: t.Intersect([CodedErrorSchema, t.Unknown()]),
  removeAlertWordsBody: t.Object({
    alert_words: t.ArrayQuery(t.String(), {
      example: ['foo'],
      description:
        "An array of strings to be removed from the user's set of configured\nalert words. Strings that are not in the user's set of alert words\nare ignored.\n",
    }),
  }),
  removeAlertWordsResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        alert_words: t.Optional(
          t.Array(t.String(), {
            description:
              'An array of strings, where each string is an alert word (or phrase)\nconfigured by the user.\n',
          }),
        ),
      },
      {
        additionalProperties: false,
        example: { result: 'success', msg: '', alert_words: ['bar', 'natural', 'illustrious'] },
      },
    ),
  ]),
  updatePresenceBody: t.Object({
    last_update_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 5,
        description:
          "The identifier that specifies what presence data the client already\nhas received, which allows the server to only return more recent\nuser presence data.\n\nThis should be set to `-1` during initialization of the client in\norder to fetch all user presence data, unless the client is obtaining\ninitial user presence metadata from the\n[`POST /register`](/api/register-queue) endpoint.\n\nIn subsequent queries to this endpoint, this value should be set to the\nmost recent value of `presence_last_update_id` returned by the server\nin this endpoint's response, which implements incremental fetching\nof user presence data.\n\nWhen this parameter is passed, the user presence data in the response\nwill always be in the modern format.\n\n**Changes**: New in Zulip 9.0 (feature level 263). Previously, the\nserver sent user presence data for all users who had been active in the\nlast two weeks unconditionally.\n",
      }),
    ),
    history_limit_days: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 365,
        description:
          'Limits how far back in time to fetch user presence data. If not specified,\ndefaults to 14 days. A value of N means that the oldest presence data\nfetched will be from at most N days ago.\n\nNote that this is only useful during the initial user presence data fetch,\nas subsequent fetches should use the `last_update_id` parameter, which\nwill act as the limit on how much presence data is returned. `history_limit_days`\nis ignored if `last_update_id` is passed with a value greater than `0`,\nindicating that the client already has some presence data.\n\n**Changes**: New in Zulip 10.0 (feature level 288).\n',
      }),
    ),
    new_user_input: t.Optional(
      t.BooleanString({
        example: false,
        description:
          'Whether the user has interacted with the client (e.g. moved the mouse,\nused the keyboard, etc.) since the previous presence request from this\nclient.\n\nThe server uses data from this parameter to implement certain [usage\nstatistics](/help/analytics).\n\nUser interface clients that might run in the background, without the\nuser ever interacting with them, should be careful to only pass `true`\nif the user has actually interacted with the client in order to avoid\ncorrupting usage statistics graphs.\n',
        default: false,
      }),
    ),
    ping_only: t.Optional(
      t.BooleanString({
        example: false,
        description:
          "Whether the client is sending a ping-only request, meaning it only\nwants to update the user's presence `status` on the server.\n\nOtherwise, also requests the server return user presence data for all\nusers in the organization, which is further specified by the\n[`last_update_id`](#parameter-last_update_id) parameter.\n",
        default: false,
      }),
    ),
    slim_presence: t.Optional(
      t.BooleanString({
        example: false,
        description:
          'Legacy parameter for configuring the format (modern or legacy) in\nwhich the server will return user presence data for the organization.\n\nModern clients should use\n[`last_update_id`](#parameter-last_update_id), which guarantees that\nuser presence data will be returned in the modern format, and\nshould not pass this parameter as `true` unless interacting with an\nolder server.\n\nLegacy clients that do not yet support `last_update_id` may use the\nvalue of `true` to request the modern format for user presence data.\n\n**Note**: The legacy format for user presence data will be removed\nentirely in a future release.\n\n**Changes**: **Deprecated** in Zulip 9.0 (feature level 263). Using\nthe modern `last_update_id` parameter is the recommended way to\nrequest the modern format for user presence data.\n\nNew in Zulip 3.0 (no feature level as it was an unstable API at that\npoint).\n',
        default: false,
        deprecated: true,
      }),
    ),
    status: t.UnionEnum(['idle', 'active'], {
      example: 'active',
      description:
        'The status of the user on this client.\n\nClients should report the user as `"active"` on this device if the client\nknows that the user is presently using the device (and thus would\npotentially see a notification immediately), even if the user\nhas not directly interacted with the Zulip client.\n\nOtherwise, it should report the user as `"idle"`.\n\nSee the related [`new_user_input`](#parameter-new_user_input) parameter\nfor how a client should report whether the user is actively using the\nZulip client.\n',
      default: undefined,
    }),
  }),
  updatePresenceResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Unknown(),
        msg: t.Unknown(),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        presence_last_update_id: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'The identifier for the latest user presence data returned in\nthe `presences` data of the response.\n\nIf a value was passed for `last_update_id`, then this is\nguaranteed to be equal to or greater than that value. If it\nis the same value, then that indicates to the client that\nthere were no updates to previously received user presence\ndata.\n\nThe client should then pass this value as the `last_update_id`\nparameter when it next queries this endpoint, in order to only\nreceive new user presence data and avoid redundantly fetching\nalready known information.\n\nThis will be `-1` if no value was passed for\n[`last_update_id`](#parameter-last_update_id) and no user\npresence data was returned by the server. This can happen, for\nexample, if an organization has disabled presence.\n\n**Changes**: New in Zulip 9.0 (feature level 263).\n',
          }),
        ),
        server_timestamp: t.Optional(
          t.Number({
            description:
              'Only present if `ping_only` is `false`.\n\nThe time when the server fetched the `presences` data included\nin the response.\n',
          }),
        ),
        presences: t.Optional(
          t.Record(
            t.String(),
            t.Union(
              [
                ModernPresenceFormatSchema,
                t.Record(t.String(), LegacyPresenceFormatSchema, {
                  description:
                    '`{user_email}`: Presence data (legacy format) for the user with\nthe specified Zulip API email.\n',
                }),
              ],
              {
                description:
                  'Will be one of these two formats (modern or legacy) for user\npresence data:\n',
              },
            ),
            {
              description:
                'Only present if `ping_only` is `false`.\n\nA dictionary where each entry describes the presence details\nof a user in the Zulip organization. Entries can be in either\nthe modern presence format or the legacy presence format.\n\nThese entries will be the modern presence format when the\n`last_updated_id` parameter is passed, or when the deprecated\n`slim_presence` parameter is `true`.\n\nIf the deprecated `slim_presence` parameter is `false` and the\n`last_updated_id` parameter is omitted, the entries will be in\nthe legacy presence API format.\n\n**Note**: The legacy presence format should only be used when\ninteracting with old servers. It will be removed as soon as\ndoing so is practical.\n',
            },
          ),
        ),
      },
      { additionalProperties: false },
    ),
  ]),
  removeProfileDataBody: t.Object(
    {
      data: t.ArrayQuery(t.Integer({ maximum: 9007199254740991 }), {
        example: [1],
        description: 'An array of custom profile field IDs to remove any data set for\nthe user.\n',
      }),
    },
    { additionalProperties: false },
  ),
  removeProfileDataResponse400: t.Union([
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
  ]),
  updateProfileDataBody: t.Object(
    {
      data: t.ArrayQuery(ProfileDataUpdateSchema, {
        example: [
          { id: 4, value: '0' },
          { id: 5, value: '1909-04-05' },
        ],
        description:
          'An array of objects describing updates to the custom profile\nfield data for the user.\n',
      }),
    },
    { additionalProperties: false },
  ),
  updateProfileDataResponse400: t.Union([
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
  ]),
  updateStatusBody: t.Object({
    status_text: t.Optional(
      t.String({
        example: 'on vacation',
        description:
          "The text content of the status message. Sending the empty string\nwill clear the user's status.\n\n**Note**: The limit on the size of the message is 60 Unicode code points.\n",
      }),
    ),
    away: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Whether the user should be marked as "away".\n\n**Changes**: Deprecated in Zulip 6.0 (feature level 148);\nstarting with that feature level, `away` is a legacy way to\naccess the user\'s `presence_enabled` setting, with\n`away = !presence_enabled`. To be removed in a future release.\n',
        deprecated: true,
      }),
    ),
    emoji_name: t.Optional(
      t.String({
        example: 'car',
        description:
          'The name for the emoji to associate with this status.\n\n**Changes**: New in Zulip 5.0 (feature level 86).\n',
      }),
    ),
    emoji_code: t.Optional(
      t.String({
        example: '1f697',
        description:
          'A unique identifier, defining the specific emoji codepoint requested,\nwithin the namespace of the `reaction_type`.\n\n**Changes**: New in Zulip 5.0 (feature level 86).\n',
      }),
    ),
    reaction_type: t.Optional(
      t.String({
        example: 'unicode_emoji',
        description:
          'A string indicating the type of emoji. Each emoji `reaction_type`\nhas an independent namespace for values of `emoji_code`.\n\nMust be one of the following values:\n\n- `unicode_emoji` : In this namespace, `emoji_code` will be a\n  dash-separated hex encoding of the sequence of Unicode codepoints\n  that define this emoji in the Unicode specification.\n\n- `realm_emoji` : In this namespace, `emoji_code` will be the ID of\n  the uploaded [custom emoji](/help/custom-emoji).\n\n- `zulip_extra_emoji` : These are special emoji included with Zulip.\n  In this namespace, `emoji_code` will be the name of the emoji (e.g.\n  "zulip").\n\n**Changes**: New in Zulip 5.0 (feature level 86).\n',
      }),
    ),
  }),
  updateStatusResponse400: t.Union([
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
  ]),
  getStreamTopicsParams: t.Object({ stream_id: t.Integer({ maximum: 9007199254740991 }) }),
  getStreamTopicsQuery: t.Object({
    allow_empty_topic_name: t.Optional(t.Boolean({ default: false })),
  }),
  getStreamTopicsResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        topics: t.Optional(
          t.Array(
            t.Object(
              {
                max_id: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'The message ID of the last message sent to this topic.\n',
                  }),
                ),
                name: t.Optional(t.String({ description: 'The name of the topic.\n' })),
              },
              { additionalProperties: false },
            ),
            {
              description:
                'An array of objects with information about user-accessible\ntopics in the specified channel, sorted by recency (i.e.,\nthe topic with the most recent message is ordered first).\n',
            },
          ),
        ),
      },
      {
        additionalProperties: false,
        example: {
          msg: '',
          result: 'success',
          topics: [
            { max_id: 26, name: 'Denmark3' },
            { max_id: 23, name: 'Denmark1' },
            { max_id: 6, name: 'Denmark2' },
          ],
        },
      },
    ),
  ]),
  getStreamTopicsResponse400: t.Intersect([InvalidChannelErrorSchema, t.Unknown()]),
  getSubscriptionsQuery: t.Object({
    include_subscribers: t.Optional(
      t.UnionEnum(['true', 'false', 'partial'], { default: 'false' }),
    ),
  }),
  getSubscriptionsResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        subscriptions: t.Array(SubscriptionSchema, {
          description:
            'A list of dictionaries where each dictionary contains\ninformation about one of the subscribed channels.\n\n**Changes**: Removed `email_address` field from the dictionary\nin Zulip 8.0 (feature level 226).\n\nRemoved `role` field from the dictionary\nin Zulip 6.0 (feature level 133).\n',
        }),
      },
      {
        additionalProperties: false,
        example: {
          msg: '',
          result: 'success',
          subscriptions: [
            {
              audible_notifications: true,
              color: '#e79ab5',
              creator_id: null,
              description: 'A Scandinavian country',
              desktop_notifications: true,
              is_archived: false,
              is_muted: false,
              invite_only: false,
              name: 'Denmark',
              pin_to_top: false,
              web_left_sidebar_topics_order: 0,
              push_notifications: false,
              stream_id: 1,
              subscribers: [7, 10, 11, 12, 14],
            },
            {
              audible_notifications: true,
              color: '#e79ab5',
              creator_id: 8,
              description: 'Located in the United Kingdom',
              desktop_notifications: true,
              is_archived: false,
              is_muted: false,
              invite_only: false,
              name: 'Scotland',
              pin_to_top: false,
              web_left_sidebar_topics_order: 0,
              push_notifications: false,
              stream_id: 3,
              subscribers: [7, 11, 12, 14],
            },
          ],
        },
      },
    ),
  ]),
  subscribeBody: t.Object({
    subscriptions: t.ArrayQuery(
      t.Object(
        {
          name: t.String({
            description:
              'The name of the channel.\n\nClients should use the `max_stream_name_length` returned by the\n[`POST /register`](/api/register-queue) endpoint to determine\nthe maximum channel name length.\n',
          }),
          description: t.Optional(
            t.String({
              description:
                'The [description](/help/change-the-channel-description)\nto use for a new channel being created, in text/markdown format.\n\nSee the help center article on [message\nformatting](/help/format-your-message-using-markdown)\nfor details on Zulip-flavored Markdown.\n\nClients should use the `max_stream_description_length` returned\nby the [`POST /register`](/api/register-queue) endpoint to\ndetermine the maximum channel description length.\n',
            }),
          ),
          color: t.Optional(
            t.String({
              description:
                "The hex value of the user's display color for the channel.\nThe server will return an error if the value is not a valid\nhex color code.\n\nThis color is only applied to subscriptions that are newly\ncreated by this request. Users who are already subscribed to\nthe channel, or who were subscribed to it in the past, keep\ntheir existing display color. If this key is omitted, the\nserver assigns each new subscriber a display color, preferring\none that they are not already using for another channel.\n\nSome clients compute a placeholder color when displaying the\ncurrent user's unsubscribed channels so that they don't all\nshow up in a list with the same color. If a client does this,\nthen it should pass the placeholder color here so that the\nchannel's color doesn't change when the current user is\nsubscribed.\n",
            }),
          ),
        },
        {
          additionalProperties: false,
          example: {
            'no-description': { value: { name: 'Verona' } },
            'with-description': { value: { name: 'Verona', description: 'Italian city' } },
            'with-color': { value: { name: 'Verona', color: '#e79ab5' } },
          },
        },
      ),
      {
        example: [{ name: 'Verona', description: 'Italian city' }],
        description:
          'An array of objects containing information about the\nchannels that users will be subscribed to.\n\nFor each channel, there must be a key `name` and value\nspecifying the name of the channel. If a channel with that\nname does not exist, then a new channel is created.\n',
      },
    ),
    principals: t.Optional(
      t.Union([t.Array(t.String()), t.Array(t.Integer({ maximum: 9007199254740991 }))], {
        example: [11],
        description:
          'A list of user IDs (preferred) or Zulip API email\naddresses of the users to be subscribed to or unsubscribed\nfrom the channels specified in the `subscriptions` parameter.\n\nIf not provided, then the requesting user/bot will be\nsubscribed/unsubscribed from the specified channels.\n\n**Changes**: Before Zulip 3.0 (feature level 9), only the\nZulip API email address string format was supported.\n',
      }),
    ),
    authorization_errors_fatal: t.Optional(
      t.BooleanString({
        example: false,
        description:
          'A boolean specifying whether authorization errors (such as when the\nrequesting user is not authorized to access a private channel) should be\nconsidered fatal or not. When `true`, an authorization error is reported\nas such. When set to `false`, the response will be a 200 and any channels\nwhere the request encountered an authorization error will be listed\nin the `unauthorized` key.\n',
        default: true,
      }),
    ),
    announce: t.Optional(
      t.BooleanString({
        example: true,
        description:
          "If one of the channels specified did not exist previously and is thus created\nby this call, this determines whether [notification bot](/help/configure-automated-notices)\nwill send an announcement about the new channel's creation.\n",
        default: false,
      }),
    ),
    invite_only: t.Optional(
      t.BooleanString({
        example: true,
        description:
          "As described above, this endpoint will create a new channel if passed\na channel name that doesn't already exist. This parameters and the ones\nthat follow are used to request an initial configuration of a created\nchannel; they are ignored for channels that already exist.\n\nThis parameter determines whether any newly created channels will be\nprivate channels.\n",
        default: false,
      }),
    ),
    is_web_public: t.Optional(
      t.BooleanString({
        example: true,
        description:
          "This parameter determines whether any newly created channels will be\nweb-public channels.\n\nNote that creating web-public channels requires the\n`WEB_PUBLIC_STREAMS_ENABLED` [server setting][server-settings]\nto be enabled on the Zulip server in question, the organization\nto have enabled the `enable_spectator_access` realm setting, and\nthe current use to have permission under the organization's\n`can_create_web_public_channel_group` realm setting.\n\n[server-settings]: https://zulip.readthedocs.io/en/stable/production/settings.html\n\n**Changes**: New in Zulip 5.0 (feature level 98).\n",
        default: false,
      }),
    ),
    is_default_stream: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'This parameter determines whether any newly created channels will be\nadded as [default channels][default-channels] for new users joining\nthe organization.\n\n[default-channels]: /help/set-default-channels-for-new-users\n\n**Changes**: New in Zulip 8.0 (feature level 200). Previously, default channel status\ncould only be changed using the [dedicated API endpoint](/api/add-default-stream).\n',
        default: false,
      }),
    ),
    history_public_to_subscribers: t.Optional(
      t.BooleanString({
        example: false,
        description:
          "Whether the channel's message history should be available to\nnewly subscribed members, or users can only access messages\nthey actually received while subscribed to the channel.\n\nCorresponds to the shared history option for\n[private channels](/help/channel-permissions#private-channels).\n",
      }),
    ),
    message_retention_days: t.Optional(
      t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })], {
        example: '20',
        description:
          'Number of days that messages sent to this channel will be stored\nbefore being automatically deleted by the [message retention\npolicy](/help/message-retention-policy). Two special string format\nvalues are supported:\n\n- `"realm_default"`: Return to the organization-level setting.\n- `"unlimited"`: Retain messages forever.\n\n**Changes**: Prior to Zulip 5.0 (feature level 91), retaining\nmessages forever was encoded using `"forever"` instead of\n`"unlimited"`.\n\nNew in Zulip 3.0 (feature level 17).\n',
      }),
    ),
    default_push_notifications: t.Optional(
      t.BooleanString({
        example: true,
        description:
          "Whether mobile push notifications will be enabled by default when a\nuser first subscribes to this channel, potentially overriding the\nuser's [default mobile notification\nsetting](/help/channel-notifications#configure-default-notifications-for-all-channels)\nfor channel messages.\n\nBecause this default is applied only the first time a user\nsubscribes, unsubscribing and resubscribing a user does not reset\ntheir preference to this channel default.\n\nOnly organization administrators can set or modify this value.\n\n**Changes**: New in Zulip 13.0 (feature level 507).\n",
      }),
    ),
    topics_policy: t.Optional(
      t.UnionEnum(['inherit', 'allow_empty_topic', 'disable_empty_topic', 'empty_topic_only'], {
        example: 'inherit',
        description:
          'Whether [named topics](/help/introduction-to-topics) and the empty\ntopic (i.e., ["general chat" topic](/help/general-chat-topic))\nare enabled in this channel.\n\n- `"inherit"`: Messages can be sent to named topics in this channel,\n  and the [organization-level `realm_topics_policy`][realm-topics-policy]\n  is used for whether messages can be sent to the empty topic in this\n  channel.\n- `"allow_empty_topic"`: Messages can be sent to both named topics and\n  the empty topic in this channel.\n- `"disable_empty_topic"`: Messages can be sent to named topics in this\n  channel, but the empty topic is disabled.\n- `"empty_topic_only"`: Messages can be sent to the empty topic in this\n  channel, but named topics are disabled. See ["general chat"\n  channels](/help/general-chat-channels).\n\nThe `"empty_topic_only"` policy can only be set if all existing messages\nin the channel are already in the empty topic.\n\nWhen creating a new channel, if the `topics_policy` is not specified, the\n`"inherit"` option will be set.\n\n**Changes**: In Zulip 11.0 (feature level 404), the `"empty_topic_only"`\noption was added.\n\nNew in Zulip 11.0 (feature level 392).\n\n[realm-topics-policy]: /help/require-topics#set-the-default-general-chat-topic-configuration\n',
        default: undefined,
      }),
    ),
    can_add_subscribers_group: t.Optional(
      t.Intersect([
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The ID of the [user group](/help/user-groups) with this permission.\n',
          }),
          t.Object(
            {
              direct_members: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                }),
              ),
              direct_subgroups: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                }),
              ),
            },
            { additionalProperties: false, description: 'An object with these fields:\n' },
          ),
        ]),
        t.Unknown(),
      ]),
    ),
    can_remove_subscribers_group: t.Optional(
      t.Intersect([
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The ID of the [user group](/help/user-groups) with this permission.\n',
          }),
          t.Object(
            {
              direct_members: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                }),
              ),
              direct_subgroups: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                }),
              ),
            },
            { additionalProperties: false, description: 'An object with these fields:\n' },
          ),
        ]),
        t.Unknown(),
      ]),
    ),
    can_administer_channel_group: t.Optional(
      t.Intersect([
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The ID of the [user group](/help/user-groups) with this permission.\n',
          }),
          t.Object(
            {
              direct_members: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                }),
              ),
              direct_subgroups: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                }),
              ),
            },
            { additionalProperties: false, description: 'An object with these fields:\n' },
          ),
        ]),
        t.Unknown(),
      ]),
    ),
    can_delete_any_message_group: t.Optional(
      t.Intersect([
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The ID of the [user group](/help/user-groups) with this permission.\n',
          }),
          t.Object(
            {
              direct_members: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                }),
              ),
              direct_subgroups: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                }),
              ),
            },
            { additionalProperties: false, description: 'An object with these fields:\n' },
          ),
        ]),
        t.Unknown(),
      ]),
    ),
    can_delete_own_message_group: t.Optional(
      t.Intersect([
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The ID of the [user group](/help/user-groups) with this permission.\n',
          }),
          t.Object(
            {
              direct_members: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                }),
              ),
              direct_subgroups: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                }),
              ),
            },
            { additionalProperties: false, description: 'An object with these fields:\n' },
          ),
        ]),
        t.Unknown(),
      ]),
    ),
    can_move_messages_out_of_channel_group: t.Optional(
      t.Intersect([
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The ID of the [user group](/help/user-groups) with this permission.\n',
          }),
          t.Object(
            {
              direct_members: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                }),
              ),
              direct_subgroups: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                }),
              ),
            },
            { additionalProperties: false, description: 'An object with these fields:\n' },
          ),
        ]),
        t.Unknown(),
      ]),
    ),
    can_move_messages_within_channel_group: t.Optional(
      t.Intersect([
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The ID of the [user group](/help/user-groups) with this permission.\n',
          }),
          t.Object(
            {
              direct_members: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                }),
              ),
              direct_subgroups: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                }),
              ),
            },
            { additionalProperties: false, description: 'An object with these fields:\n' },
          ),
        ]),
        t.Unknown(),
      ]),
    ),
    can_send_message_group: t.Optional(
      t.Intersect([
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The ID of the [user group](/help/user-groups) with this permission.\n',
          }),
          t.Object(
            {
              direct_members: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                }),
              ),
              direct_subgroups: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                }),
              ),
            },
            { additionalProperties: false, description: 'An object with these fields:\n' },
          ),
        ]),
        t.Unknown(),
      ]),
    ),
    can_subscribe_group: t.Optional(
      t.Intersect([
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The ID of the [user group](/help/user-groups) with this permission.\n',
          }),
          t.Object(
            {
              direct_members: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                }),
              ),
              direct_subgroups: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                }),
              ),
            },
            { additionalProperties: false, description: 'An object with these fields:\n' },
          ),
        ]),
        t.Unknown(),
      ]),
    ),
    can_resolve_topics_group: t.Optional(
      t.Intersect([
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The ID of the [user group](/help/user-groups) with this permission.\n',
          }),
          t.Object(
            {
              direct_members: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                }),
              ),
              direct_subgroups: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                }),
              ),
            },
            { additionalProperties: false, description: 'An object with these fields:\n' },
          ),
        ]),
        t.Unknown(),
      ]),
    ),
    can_create_topic_group: t.Optional(
      t.Intersect([
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The ID of the [user group](/help/user-groups) with this permission.\n',
          }),
          t.Object(
            {
              direct_members: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                }),
              ),
              direct_subgroups: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                }),
              ),
            },
            { additionalProperties: false, description: 'An object with these fields:\n' },
          ),
        ]),
        t.Unknown(),
      ]),
    ),
    folder_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description:
          'This parameter adds the newly created channel to the specified\n[channel folder](/help/channel-folders).\n\n**Changes**: New in Zulip 11.0 (feature level 389).\n',
      }),
    ),
    send_new_subscription_messages: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Whether any other users newly subscribed via this request should be\nsent a direct message, from Notification Bot, notifying them about their\nnew subscription.\n\nNo direct messages are sent for any channels that are created as part of\nthis request, regardless of the value of this parameter.\n\nThe server will never send direct messages when the total number of users\nwho were subscribed to channels in this request was more than the value\nof `max_bulk_subscription_messages`, which is available in the [`POST\n/register`](/api/register-queue) response.\n\n**Changes**: Before Zulip 11.0 (feature level 397), new subscribers\nwere always sent a Notification Bot direct message, which was unduly\nexpensive when bulk-subscribing thousands of users to a channel.\n',
        default: true,
      }),
    ),
  }),
  subscribeResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        subscribed: t.Optional(
          t.Record(
            t.String(),
            t.Array(t.String(), {
              description:
                '`{id}`: List of the names of the channels that were subscribed\nto as a result of the query.\n',
            }),
            {
              description:
                'A dictionary where the key is the ID of the user and the value\nis a list of the names of the channels that user was subscribed\nto as a result of the request.\n\n**Changes**: Before Zulip 10.0 (feature level 289), the user\nkeys were Zulip API email addresses, not user ID.\n',
            },
          ),
        ),
        already_subscribed: t.Optional(
          t.Record(
            t.String(),
            t.Array(t.String(), {
              description:
                '`{id}`: List of the names of the channels that the user is\nalready subscribed to.\n',
            }),
            {
              description:
                'A dictionary where the key is the ID of the user and the value\nis a list of the names of the channels that where the user was\nnot added as a subscriber in this request, because they were\nalready a subscriber.\n\n**Changes**: Before Zulip 10.0 (feature level 289), the user\nkeys were Zulip API email addresses, not user IDs.\n',
            },
          ),
        ),
        unauthorized: t.Optional(
          t.Array(t.String(), {
            description:
              'A list of names of channels that the requesting user/bot was not\nauthorized to subscribe to. Only present if `"authorization_errors_fatal": false`.\n',
          }),
        ),
        new_subscription_messages_sent: t.Optional(
          t.Boolean({
            description:
              'Only present if the parameter `send_new_subscription_messages`\nin the request was `true`.\n\nWhether Notification Bot DMs in fact sent to the added\nsubscribers as requested by the `send_new_subscription_messages`\nparameter. Clients may find this value useful to communicate\nwith users about the effect of this request.\n\n**Changes**: New in Zulip 11.0 (feature level 397).\n',
          }),
        ),
      },
      {
        additionalProperties: false,
        example: {
          already_subscribed: { '1': ['testing-help'] },
          msg: '',
          result: 'success',
          subscribed: { '2': ['testing-help'] },
        },
      },
    ),
  ]),
  subscribeResponse400: t.Intersect([CodedErrorSchema, t.Unknown()]),
  unsubscribeBody: t.Object({
    subscriptions: t.ArrayQuery(t.String(), {
      example: ['Verona', 'Denmark'],
      description:
        'A list of channel names to unsubscribe from. This parameter is called\n`streams` in our Python API.\n',
    }),
    principals: t.Optional(
      t.Union([t.Array(t.String()), t.Array(t.Integer({ maximum: 9007199254740991 }))], {
        example: [11],
        description:
          'A list of user IDs (preferred) or Zulip API email\naddresses of the users to be subscribed to or unsubscribed\nfrom the channels specified in the `subscriptions` parameter.\n\nIf not provided, then the requesting user/bot will be\nsubscribed/unsubscribed from the specified channels.\n\n**Changes**: Before Zulip 3.0 (feature level 9), only the\nZulip API email address string format was supported.\n',
      }),
    ),
    send_messages_to_removed_subscribers: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Whether other users unsubscribed via this request should be sent a\ndirect message, from Notification Bot, notifying them that they\nwere unsubscribed and by whom.\n\nThe server will never send direct messages when the total number of\nusers who were unsubscribed from channels in this request was more\nthan the value of `max_bulk_subscription_messages`, which is\navailable in the [`POST /register`](/api/register-queue) response.\n\n**Changes**: New in Zulip 13.0 (feature level 515).\n',
        default: true,
      }),
    ),
  }),
  unsubscribeResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        not_removed: t.Optional(
          t.Array(t.String(), {
            description:
              "A list of the names of channels that the user is already unsubscribed\nfrom, and hence doesn't need to be unsubscribed.\n",
          }),
        ),
        removed: t.Optional(
          t.Array(t.String(), {
            description:
              'A list of the names of channels which were unsubscribed from as a result\nof the query.\n',
          }),
        ),
        messages_sent_to_removed_subscribers: t.Optional(
          t.Boolean({
            description:
              'Only present if the parameter `send_messages_to_removed_subscribers`\nin the request was `true`.\n\nWhether Notification Bot DMs were in fact sent to the removed\nsubscribers as requested by the\n`send_messages_to_removed_subscribers` parameter. Clients may\nfind this value useful to communicate with users about the\neffect of this request.\n\n**Changes**: New in Zulip 13.0 (feature level 515).\n',
          }),
        ),
      },
      {
        additionalProperties: false,
        example: {
          messages_sent_to_removed_subscribers: true,
          msg: '',
          not_removed: [],
          removed: ['testing-help'],
          result: 'success',
        },
      },
    ),
  ]),
  unsubscribeResponse400: t.Intersect([NonExistingChannelNameErrorSchema, t.Unknown()]),
  muteTopicBody: t.Object({
    stream_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 43,
        description:
          'The ID of the channel to access.\n\nClients must provide either `stream` or `stream_id` as a parameter\nto this endpoint, but not both.\n\n**Changes**: New in Zulip 2.0.0.\n',
      }),
    ),
    stream: t.Optional(
      t.String({
        example: 'Denmark',
        description:
          'The name of the channel to access.\n\nClients must provide either `stream` or `stream_id` as a parameter\nto this endpoint, but not both. Clients should use `stream_id`\ninstead of the `stream` parameter when possible.\n',
      }),
    ),
    topic: t.String({
      example: 'dinner',
      description:
        'The topic to (un)mute. Note that the request will succeed regardless of\nwhether any messages have been sent to the specified topic.\n\nClients should use the `max_topic_length` returned by the\n[`POST /register`](/api/register-queue) endpoint to determine\nthe maximum topic length.\n',
    }),
    op: t.UnionEnum(['add', 'remove'], {
      example: 'add',
      description: 'Whether to mute (`add`) or unmute (`remove`) the provided topic.\n',
      default: undefined,
    }),
  }),
  muteUserParams: t.Object({ muted_user_id: t.Integer({ maximum: 9007199254740991 }) }),
  muteUserResponse400: t.Union([
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
  ]),
  unmuteUserParams: t.Object({ muted_user_id: t.Integer({ maximum: 9007199254740991 }) }),
  unmuteUserResponse400: t.Union([
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
  ]),
  addApnsTokenBody: t.Object({
    token: t.String({ example: 'c0ffee', description: 'The token provided by the device.\n' }),
    appid: t.String({
      example: 'org.zulip.Zulip',
      description:
        'The ID of the Zulip app that is making the request.\n\n**Changes**: In Zulip 8.0 (feature level 223), this parameter was made\nrequired. Previously, if it was unspecified, the server would use a default\nvalue (based on the `ZULIP_IOS_APP_ID` server setting, which\ndefaulted to `"org.zulip.Zulip"`).\n',
    }),
  }),
  addApnsTokenResponse400: t.Union([
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
  ]),
  removeApnsTokenBody: t.Object({
    token: t.String({ example: 'c0ffee', description: 'The token provided by the device.\n' }),
  }),
  removeApnsTokenResponse400: t.Union([
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
  ]),
  addFcmTokenBody: t.Object({
    token: t.String({
      example: 'android-token',
      description: 'The token provided by the device.\n',
    }),
  }),
  addFcmTokenResponse400: t.Intersect([CodedErrorSchema, t.Unknown()]),
  removeFcmTokenBody: t.Object({
    token: t.String({
      example: 'android-token',
      description: 'The token provided by the device.\n',
    }),
  }),
  removeFcmTokenResponse400: t.Union([
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
  ]),
  getSubscriptionStatusParams: t.Object({
    user_id_or_email: t.Integer({ maximum: 9007199254740991 }),
    stream_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getSubscriptionStatusResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        is_subscribed: t.Optional(
          t.Boolean({ description: 'Whether the user is subscribed to the channel.\n' }),
        ),
      },
      {
        additionalProperties: false,
        example: { msg: '', result: 'success', is_subscribed: false },
      },
    ),
  ]),
  getUserChannelsParams: t.Object({ user_id_or_email: t.Integer({ maximum: 9007199254740991 }) }),
  getUserChannelsResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        subscribed_channel_ids: t.Optional(
          t.Array(t.Integer({ maximum: 9007199254740991 }), {
            description:
              "IDs of the channels that the target user is subscribed to\n(limited by the acting user's permissions to view subscribers).\n",
          }),
        ),
      },
      {
        additionalProperties: false,
        example: { msg: '', result: 'success', subscribed_channel_ids: [3, 5, 10] },
      },
    ),
  ]),
  uploadAvatarBody: t.Form(
    { file: t.File({ example: 'zerver/tests/images/img.png' }) },
    { additionalProperties: false },
  ),
  uploadAvatarResponse200: t.Intersect(
    [
      JsonSuccessBaseSchema,
      t.Object(
        {
          result: t.Optional(t.Unknown()),
          msg: t.Optional(t.Unknown()),
          avatar_url: t.Optional(
            t.String({ description: "The URL of the current user's new profile picture.\n" }),
          ),
        },
        { additionalProperties: false },
      ),
    ],
    {
      example: {
        avatar_url: '/user_avatars/2/c4ce28dde2d44a08b2a72cb371fe78d99cffd7c4.png',
        msg: '',
        result: 'success',
      },
    },
  ),
  uploadAvatarResponse400: t.Union([
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
  ]),
  deleteAvatarResponse200: t.Intersect(
    [
      JsonSuccessBaseSchema,
      t.Object(
        {
          result: t.Optional(t.Unknown()),
          msg: t.Optional(t.Unknown()),
          avatar_url: t.Optional(
            t.String({
              description:
                "The URL of the current user's profile picture, which\nnow uses the organization's default style for profile\npictures. Its format depends on whether that style is\nthe default abstract design or Gravatar.\n",
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ],
    {
      example: {
        avatar_url: '/user_avatars/2/3a7bd3e2360a3d29eea436fcfb7e44c735d117c4.png',
        msg: '',
        result: 'success',
      },
    },
  ),
  deleteAvatarResponse400: t.Intersect([CodedErrorSchema, t.Unknown()]),
  updateSubscriptionSettingsBody: t.Object({
    subscription_data: t.ArrayQuery(
      t.Object(
        {
          stream_id: t.Integer({
            maximum: 9007199254740991,
            description: 'The unique ID of a channel.\n',
          }),
          property: SubscriptionPropertySchema,
          value: SubscriptionPropertyValueSchema,
        },
        {
          additionalProperties: false,
          example: { stream_id: 2, property: 'is_muted', value: true },
        },
      ),
      {
        example: [
          { stream_id: 1, property: 'pin_to_top', value: true },
          { stream_id: 3, property: 'color', value: '#f00f00' },
        ],
        description:
          'A list of objects that describe the changes that should be applied in\neach subscription. Each object represents a subscription, and must have\na `stream_id` key that identifies the channel, as well as the `property`\nbeing modified and its new `value`.\n',
      },
    ),
  }),
  updateSubscriptionSettingsResponse200: IgnoredParametersSuccessSchema,
  updateSubscriptionPropertyParams: t.Object({
    stream_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  updateSubscriptionPropertyBody: t.Object({
    property: t.UnionEnum(
      [
        'color',
        'is_muted',
        'in_home_view',
        'pin_to_top',
        'desktop_notifications',
        'audible_notifications',
        'push_notifications',
        'email_notifications',
        'wildcard_mentions_notify',
        'web_left_sidebar_topics_order',
      ],
      {
        example: 'pin_to_top',
        description:
          'One of the channel properties described below:\n\n- `"color"`: The hex value of the user\'s display color for the channel.\n\n- `"is_muted"`: Whether the channel is [muted](/help/mute-a-channel).<br>\n  **Changes**: As of Zulip 6.0 (feature level 139), updating either\n  `"is_muted"` or `"in_home_view"` generates two [subscription update\n  events](/api/get-events#subscription-update), one for each property,\n  that are sent to clients. Prior to this feature level, updating either\n  property only generated a subscription update event for\n  `"in_home_view"`. <br>\n  Prior to Zulip 2.1.0, this feature was represented\n  by the more confusingly named `"in_home_view"` (with the\n  opposite value: `in_home_view=!is_muted`); for\n  backwards-compatibility, modern Zulip still accepts that property.\n\n- `"pin_to_top"`: Whether to pin the channel at the top of the channel list.\n\n- `"desktop_notifications"`: Whether to show desktop notifications\n  for all messages sent to the channel.\n\n- `"audible_notifications"`: Whether to play a sound\n  notification for all messages sent to the channel.\n\n- `"push_notifications"`: Whether to trigger a mobile push\n  notification for all messages sent to the channel.\n\n- `"email_notifications"`: Whether to trigger an email\n  notification for all messages sent to the channel.\n\n- `"wildcard_mentions_notify"`: Whether wildcard mentions trigger\n  notifications as though they were personal mentions in this channel.\n\n- `"web_left_sidebar_topics_order"`: Whether the web/desktop\n  application\'s left sidebar lists the channel\'s resolved topics\n  after its unresolved ones: 0 to follow the user\'s\n  `web_left_sidebar_topics_order` setting, 1 for all topics in\n  order of recent activity, 2 for resolved topics after unresolved\n  topics.<br>\n  **Changes**: New in Zulip 14.0 (feature level 525).\n',
        default: undefined,
      },
    ),
    value: t.Union(
      [
        t.Boolean({ description: 'The new boolean value for the specified property.\n' }),
        t.Integer({
          maximum: 9007199254740991,
          description: 'The new integer value for the specified property.\n',
        }),
        t.String({ description: "The hex value of the user's display color for the channel.\n" }),
      ],
      {
        example: 'true',
        description:
          'The new value of the property being modified.\n\nIf the property is `"color"`, then `value` is a string\nrepresenting the hex value of the user\'s display\ncolor for the channel. If the property is\n`"web_left_sidebar_topics_order"`, then `value` is an integer.\nFor all other above properties, `value` is a boolean.\n\n**Changes**: Integer values are new in Zulip 14.0 (feature level 525).\n',
      },
    ),
  }),
  getUserByEmailParams: t.Object({ user_id_or_email: t.String() }),
  getUserByEmailQuery: t.Object({
    client_gravatar: t.Optional(t.Boolean({ default: true })),
    include_custom_profile_fields: t.Optional(t.Boolean({ default: false })),
  }),
  getUserByEmailResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        user: t.Optional(UserSchema),
      },
      {
        additionalProperties: false,
        example: {
          msg: '',
          result: 'success',
          user: {
            date_joined: '2019-10-20T07:50:53.729659+00:00',
            full_name: 'King Hamlet',
            is_guest: false,
            profile_data: {
              '1': { value: '+0-11-23-456-7890', rendered_value: '<p>+0-11-23-456-7890</p>' },
              '2': {
                value: 'I am:\n* The prince of Denmark\n* Nephew to the usurping Claudius',
                rendered_value:
                  '<p>I am:</p>\n<ul>\n<li>The prince of Denmark</li>\n<li>Nephew to the usurping Claudius</li>\n</ul>',
              },
              '3': { rendered_value: '<p>Dark chocolate</p>', value: 'Dark chocolate' },
              '4': { value: '0' },
              '5': { value: '1900-01-01' },
              '6': { value: 'https://blog.zulig.org' },
              '7': { value: '[11]' },
              '8': { value: 'zulipbot' },
            },
            user_id: 10,
            is_bot: false,
            bot_type: null,
            timezone: '',
            is_admin: false,
            is_owner: false,
            role: 400,
            avatar_url:
              'https://secure.gravatar.com/avatar/6d8cad0fd00256e7b40691d27ddfd466?d=identicon&version=1',
            is_active: true,
            email: 'hamlet@zulip.com',
            delivery_email: null,
            is_imported_stub: false,
          },
        },
      },
    ),
  ]),
  updateUserByEmailParams: t.Object({ user_id_or_email: t.String() }),
  updateUserByEmailBody: t.Object({
    full_name: t.Optional(
      t.String({
        example: 'NewName',
        description:
          "The user's full name.\n\n**Changes**: Removed unnecessary JSON-encoding of this parameter in\nZulip 5.0 (feature level 106).\n",
      }),
    ),
    role: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 400,
        description:
          'New [role](/api/roles-and-permissions) for the user. Roles are encoded as:\n\n- Organization owner: 100\n- Organization administrator: 200\n- Organization moderator: 300\n- Member: 400\n- Guest: 600\n\nOnly organization owners can add or remove the owner role.\n\nThe owner role cannot be removed from the only organization owner.\n\n**Changes**: New in Zulip 3.0 (feature level 8), replacing the previous\npair of `is_admin` and `is_guest` boolean parameters. Organization moderator\nrole added in Zulip 4.0 (feature level 60).\n',
      }),
    ),
    profile_data: t.Optional(
      t.ArrayQuery(ProfileDataUpdateSchema, {
        example: [
          { id: 4, value: '0' },
          { id: 5, value: '1909-04-05' },
        ],
        description:
          'An array of objects describing updates to the [custom profile\nfield](/help/custom-profile-fields) data for the user.\n',
      }),
    ),
    new_email: t.Optional(
      t.String({
        example: 'username@example.com',
        description:
          'New email address for the user. Requires the user making the request\nto be an organization owner and additionally have the `.can_change_user_emails`\nspecial permission.\n\n**Changes**: New in Zulip 10.0 (feature level 285).\n',
      }),
    ),
  }),
  updateUserByEmailResponse400: t.Intersect([CodedErrorSchema, t.Unknown()]),
  getUserParams: t.Object({ user_id_or_email: t.Integer({ maximum: 9007199254740991 }) }),
  getUserQuery: t.Object({
    client_gravatar: t.Optional(t.Boolean({ default: true })),
    include_custom_profile_fields: t.Optional(t.Boolean({ default: false })),
  }),
  getUserResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        user: t.Optional(UserSchema),
      },
      {
        additionalProperties: false,
        example: {
          msg: '',
          result: 'success',
          user: {
            date_joined: '2019-10-20T07:50:53.729659+00:00',
            full_name: 'King Hamlet',
            is_guest: false,
            profile_data: {
              '1': { value: '+0-11-23-456-7890', rendered_value: '<p>+0-11-23-456-7890</p>' },
              '2': {
                value: 'I am:\n* The prince of Denmark\n* Nephew to the usurping Claudius',
                rendered_value:
                  '<p>I am:</p>\n<ul>\n<li>The prince of Denmark</li>\n<li>Nephew to the usurping Claudius</li>\n</ul>',
              },
              '3': { rendered_value: '<p>Dark chocolate</p>', value: 'Dark chocolate' },
              '4': { value: '0' },
              '5': { value: '1900-01-01' },
              '6': { value: 'https://blog.zulig.org' },
              '7': { value: '[11]' },
              '8': { value: 'zulipbot' },
            },
            user_id: 10,
            is_bot: false,
            bot_type: null,
            timezone: '',
            is_admin: false,
            is_owner: false,
            role: 400,
            avatar_url:
              'https://secure.gravatar.com/avatar/6d8cad0fd00256e7b40691d27ddfd466?d=identicon&version=1',
            is_active: true,
            email: 'hamlet@zulip.com',
            delivery_email: null,
            is_imported_stub: false,
          },
        },
      },
    ),
  ]),
  deactivateUserParams: t.Object({ user_id_or_email: t.Integer({ maximum: 9007199254740991 }) }),
  deactivateUserQuery: t.Object({
    actions: t.Optional(
      t.ObjectString({
        delete_profile: t.Optional(
          t.Boolean({
            description:
              'Whether to delete the user\'s profile by updating their name\nto "Deleted user" and removing their profile picture.\n',
          }),
        ),
        delete_public_channel_messages: t.Optional(
          t.Boolean({ description: 'Whether to delete messages in public channels.' }),
        ),
        delete_private_channel_messages: t.Optional(
          t.Boolean({ description: 'Whether to delete messages in private channels.' }),
        ),
        delete_direct_messages: t.Optional(
          t.Boolean({ description: 'Whether to delete direct messages.' }),
        ),
      }),
    ),
  }),
  deactivateUserBody: t.Object({
    deactivation_notification_comment: t.Optional(
      t.String({
        example: 'Farewell!\n',
        description:
          'If not `null`, requests that the deactivated user receive\na notification email about their account deactivation.\n\nIf not `""`, encodes custom text written by the administrator\nto be included in the notification email.\n\n**Changes**: New in Zulip 5.0 (feature level 135).\n',
      }),
    ),
  }),
  deactivateUserResponse400: t.Intersect([CodedErrorSchema, t.Unknown()]),
  updateUserParams: t.Object({ user_id_or_email: t.Integer({ maximum: 9007199254740991 }) }),
  updateUserBody: t.Object({
    full_name: t.Optional(
      t.String({
        example: 'NewName',
        description:
          "The user's full name.\n\n**Changes**: Removed unnecessary JSON-encoding of this parameter in\nZulip 5.0 (feature level 106).\n",
      }),
    ),
    role: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 400,
        description:
          'New [role](/api/roles-and-permissions) for the user. Roles are encoded as:\n\n- Organization owner: 100\n- Organization administrator: 200\n- Organization moderator: 300\n- Member: 400\n- Guest: 600\n\nOnly organization owners can add or remove the owner role.\n\nThe owner role cannot be removed from the only organization owner.\n\n**Changes**: New in Zulip 3.0 (feature level 8), replacing the previous\npair of `is_admin` and `is_guest` boolean parameters. Organization moderator\nrole added in Zulip 4.0 (feature level 60).\n',
      }),
    ),
    profile_data: t.Optional(
      t.ArrayQuery(ProfileDataUpdateSchema, {
        example: [
          { id: 4, value: '0' },
          { id: 5, value: '1909-04-05' },
        ],
        description:
          'An array of objects describing updates to the [custom profile\nfield](/help/custom-profile-fields) data for the user.\n',
      }),
    ),
    new_email: t.Optional(
      t.String({
        example: 'username@example.com',
        description:
          'New email address for the user. Requires the user making the request\nto be an organization owner and additionally have the `.can_change_user_emails`\nspecial permission.\n\n**Changes**: New in Zulip 10.0 (feature level 285).\n',
      }),
    ),
  }),
  updateUserResponse400: t.Intersect([CodedErrorSchema, t.Unknown()]),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }

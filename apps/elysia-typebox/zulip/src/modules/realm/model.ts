import { t, type UnwrapSchema } from 'elysia'
import {
  CodedErrorSchema,
  CustomProfileFieldSchema,
  CustomProfileFieldDataSchemaSchema,
  IgnoredParametersSuccessSchema,
  JsonSuccessBaseSchema,
  LegacyPresenceFormatSchema,
  RealmDomainSchema,
  RealmEmojiSchema,
} from '../../components/schemas'

export const RealmModel = {
  uploadCustomEmojiParams: t.Object({ emoji_name: t.String() }),
  uploadCustomEmojiBody: t.Form({ filename: t.Optional(t.File({ example: '/path/to/img.png' })) }),
  deactivateCustomEmojiParams: t.Object({ emoji_name: t.String() }),
  deactivateCustomEmojiResponse404: t.Intersect([CodedErrorSchema, t.Unknown()]),
  getCustomEmojiResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        emoji: t.Optional(
          t.Record(t.String(), RealmEmojiSchema, {
            description:
              'An object in which keys are RealmEmoji ids, and the\nvalues describe the custom emoji for that id.\n',
          }),
        ),
      },
      {
        additionalProperties: false,
        example: {
          result: 'success',
          msg: '',
          emoji: {
            '1': {
              id: '1',
              name: 'green_tick',
              source_url: '/user_avatars/1/emoji/images/1.png',
              deactivated: false,
              author_id: 5,
            },
          },
        },
      },
    ),
  ]),
  getPresenceResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        server_timestamp: t.Optional(
          t.Number({
            description:
              'The time when the server fetched the `presences` data included\nin the response.\n',
          }),
        ),
        presences: t.Optional(
          t.Record(
            t.String(),
            t.Record(t.String(), LegacyPresenceFormatSchema, {
              description:
                "`{user_email}`: Object containing the details of a user's presence.\nThe object's key is the user's Zulip API email.\n",
            }),
            {
              description:
                'A dictionary where each entry describes the presence details\nof a user in the Zulip organization.\n',
            },
          ),
        ),
      },
      {
        additionalProperties: false,
        example: {
          msg: '',
          presences: {
            'iago@zulip.com': {
              website: {
                client: 'website',
                pushable: false,
                status: 'active',
                timestamp: 1656958485,
              },
              aggregated: { client: 'website', status: 'active', timestamp: 1656958485 },
            },
          },
          result: 'success',
          server_timestamp: 1656958539.6287155,
        },
      },
    ),
  ]),
  getRealmDomainsResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        domains: t.Optional(
          t.Array(RealmDomainSchema, {
            description:
              'A list of objects containing details of each domain allowed\nfor user account email addresses.\n',
          }),
        ),
      },
      {
        additionalProperties: false,
        example: {
          result: 'success',
          msg: '',
          domains: [{ domain: 'example.com', allow_subdomains: false }],
        },
      },
    ),
  ]),
  addRealmDomainBody: t.Object({
    domain: t.String({
      example: 'example.com',
      description:
        'The new domain.\n\n**Changes**: In Zulip 4.0 (feature level 63), the unnecessary\nJSON-encoding of this parameter was removed.\n',
    }),
    allow_subdomains: t.BooleanString({
      example: false,
      description: 'Whether subdomains are allowed for this domain.\n',
    }),
  }),
  addRealmDomainResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        new_domain: t.Optional(
          t.Array(t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()]), {
            description:
              'An array containing the ID of the newly added domain\nand the submitted domain name string.\n',
          }),
        ),
      },
      {
        additionalProperties: false,
        example: { result: 'success', msg: '', new_domain: [1, 'example.com'] },
      },
    ),
  ]),
  deleteRealmDomainParams: t.Object({ domain: t.String({ example: 'example.com' }) }),
  patchRealmDomainParams: t.Object({ domain: t.String({ example: 'example.com' }) }),
  patchRealmDomainBody: t.Object({
    allow_subdomains: t.BooleanString({
      example: true,
      description: 'Whether subdomains are allowed for this domain.\n',
    }),
  }),
  deactivateRealmBody: t.Object(
    {
      deletion_delay_days: t.Optional(
        t
          .Transform(
            t.Union([
              t.Literal('null'),
              t.Union([
                t.Integer({
                  maximum: 9007199254740991,
                  example: 30,
                  description:
                    "The number of days to wait before permanently deleting all\nof the deactivated organization's data (users, channels,\nmessages, etc.).\n\nA value of `0` will delete the organization's data\nimmediately, which means that the organization cannot be\nreactivated. A `null` value indicates that the organization's\ndata will not be deleted, but rather retained indefinitely.\n\nValid values for this parameter are limited to the range\npermitted by the server, indicated by the\n`server_min_deactivated_realm_deletion_days` and\n`server_max_deactivated_realm_deletion_days` fields in the\n[`POST /register`](/api/register-queue) response. A value of\n`null` is only permitted when\n`server_max_deactivated_realm_deletion_days` is `null`. A\nvalue of `0` is only permitted when\n`server_min_deactivated_realm_deletion_days` is `null`.\n\nThese limits do not apply to\n[Zulip Cloud demo organizations](/help/demo-organizations),\nfor which this parameter is instead required: it must be `0`\nwhen the organization owner has not configured an email\naddress, and otherwise must not exceed the number of days\nremaining before the demo organization's scheduled deletion.\n\n**Changes**: New in Zulip 10.0 (feature level 332).\n",
                }),
                t.Null(),
              ]),
            ]),
          )
          .Decode((v) => (v === 'null' ? null : v))
          .Encode((v) => v),
      ),
    },
    { additionalProperties: false },
  ),
  deactivateRealmResponse400: t.Union([
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
  ]),
  getCustomProfileFieldsResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        custom_fields: t.Optional(
          t.Array(CustomProfileFieldSchema, {
            description:
              'An array containing all the custom profile fields defined in this\nZulip organization.\n',
          }),
        ),
      },
      {
        additionalProperties: false,
        example: {
          result: 'success',
          msg: '',
          custom_fields: [
            {
              id: 1,
              name: 'Phone number',
              type: 1,
              hint: '',
              field_data: '',
              order: 1,
              required: true,
              editable_by_user: false,
            },
            {
              id: 2,
              name: 'Biography',
              type: 2,
              hint: 'What are you known for?',
              field_data: '',
              order: 2,
              required: true,
              editable_by_user: true,
            },
            {
              id: 3,
              name: 'Favorite food',
              type: 1,
              hint: "Or drink, if you'd prefer",
              field_data: '',
              order: 3,
              required: false,
              editable_by_user: true,
            },
            {
              id: 4,
              name: 'Favorite editor',
              type: 3,
              hint: '',
              field_data: '{"0":{"text":"Vim","order":"1"},"1":{"text":"Emacs","order":"2"}}',
              order: 4,
              display_in_profile_summary: true,
              required: true,
              editable_by_user: true,
            },
            {
              id: 5,
              name: 'Birthday',
              type: 4,
              hint: '',
              field_data: '',
              order: 5,
              required: false,
              editable_by_user: false,
            },
            {
              id: 6,
              name: 'Favorite website',
              type: 5,
              hint: "Or your personal blog's URL",
              field_data: '',
              order: 6,
              display_in_profile_summary: true,
              required: false,
              editable_by_user: true,
            },
            {
              id: 7,
              name: 'Mentor',
              type: 6,
              hint: '',
              field_data: '',
              order: 7,
              required: true,
              editable_by_user: false,
            },
            {
              id: 8,
              name: 'GitHub',
              type: 7,
              hint: 'Enter your GitHub username',
              field_data: '{"subtype":"github"}',
              order: 8,
              required: true,
              editable_by_user: true,
              use_for_user_matching: true,
            },
            {
              id: 9,
              name: 'Pronouns',
              type: 8,
              hint: 'What pronouns should people use to refer to you?',
              order: 9,
              required: false,
              editable_by_user: true,
            },
          ],
        },
      },
    ),
  ]),
  createCustomProfileFieldBody: t.Object({
    name: t.Optional(
      t.String({
        example: 'Favorite programming language',
        description:
          "The name of the custom profile field, which appears both in\nthe user-facing settings UI for configuring the custom profile\nfields and in the UI displaying a user's profile.\n",
      }),
    ),
    field_type: t.Integer({
      maximum: 9007199254740991,
      example: 3,
      description:
        'The field type can be any of the supported custom profile field types. See the\n[custom profile fields documentation](/help/custom-profile-fields)\nfor more details on what each type means.\n\n- **1**: Short text\n- **2**: Paragraph\n- **3**: Dropdown\n- **4**: Date\n- **5**: Link\n- **6**: Users\n- **7**: External account\n- **8**: Pronouns\n\n**Changes**: Field type `8` added in Zulip 6.0 (feature level 151).\n',
    }),
    hint: t.Optional(
      t.String({
        example: 'Your favorite programming language.',
        description:
          'The help text to be displayed for the custom profile field in user-facing\nsettings UI for configuring custom profile fields.\n',
      }),
    ),
    field_data: t.Optional(CustomProfileFieldDataSchemaSchema),
    display_in_profile_summary: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Whether clients should display this profile field in the summary section of a\nuser\'s profile (or in a more easily accessible "small profile").\n\nAt most 2 profile fields may have this property be true in a given\norganization.\n\nThe "Users" profile field is not supported, but that is likely to\nbe temporary.\n\n**Changes**: Before Zulip 12.0 (feature level 476), the\n"Paragraph" field type was not supported.\n\nNew in Zulip 6.0 (feature level 146).\n',
      }),
    ),
    required: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Whether an organization administrator has configured this profile field as\nrequired.\n\nBecause the required property is mutable, clients cannot assume that a required\ncustom profile field has a value. The Zulip web application displays a prominent\nbanner to any user who has not set a value for a required field.\n\n**Changes**: New in Zulip 9.0 (feature level 244).\n',
      }),
    ),
    editable_by_user: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Whether regular users can edit this profile field on their own account.\n\nNote that organization administrators can edit custom profile fields for any user\nregardless of this setting.\n\n**Changes**: New in Zulip 10.0 (feature level 296).\n',
      }),
    ),
    use_for_user_matching: t.Optional(
      t.BooleanString({
        example: false,
        description:
          'Whether this custom profile field should be used to match users in typeahead\nsuggestions. Only allowed for Short Text and External Account\n[profile field types](/help/custom-profile-fields#profile-field-types).\n\nThis field is only included when its value is `true`.\n\n**Changes**: New in Zulip 12.0 (feature level 455).\n',
      }),
    ),
  }),
  createCustomProfileFieldResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        id: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The ID for the custom profile field.\n',
          }),
        ),
      },
      { additionalProperties: false, example: { result: 'success', msg: '', id: 9 } },
    ),
  ]),
  reorderCustomProfileFieldsBody: t.Object({
    order: t.ArrayQuery(t.Integer({ maximum: 9007199254740991 }), {
      example: [11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1],
      description:
        'A list of the IDs of all the custom profile fields defined in this\norganization, in the desired new order.\n',
    }),
  }),
  deleteCustomProfileFieldParams: t.Object({ field_id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteCustomProfileFieldResponse400: t.Intersect([CodedErrorSchema, t.Unknown()]),
  updateCustomProfileFieldParams: t.Object({ field_id: t.Integer({ maximum: 9007199254740991 }) }),
  updateCustomProfileFieldBody: t.Object({
    name: t.Optional(
      t.String({
        example: 'Programming language',
        description:
          "The name of the custom profile field, which appears both in\nthe user-facing settings UI for configuring the custom profile\nfields and in the UI displaying a user's profile.\n",
      }),
    ),
    hint: t.Optional(
      t.String({
        example: 'Your favorite programming language.',
        description:
          'The help text to be displayed for the custom profile field in user-facing\nsettings UI for configuring custom profile fields.\n',
      }),
    ),
    field_data: t.Optional(CustomProfileFieldDataSchemaSchema),
    display_in_profile_summary: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Whether clients should display this profile field in the summary section of a\nuser\'s profile (or in a more easily accessible "small profile").\n\nAt most 2 profile fields may have this property be true in a given\norganization.\n\nThe "Users" profile field is not supported, but that is likely to\nbe temporary.\n\n**Changes**: Before Zulip 12.0 (feature level 476), the\n"Paragraph" field type was not supported.\n\nNew in Zulip 6.0 (feature level 146).\n',
      }),
    ),
    required: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Whether an organization administrator has configured this profile field as\nrequired.\n\nBecause the required property is mutable, clients cannot assume that a required\ncustom profile field has a value. The Zulip web application displays a prominent\nbanner to any user who has not set a value for a required field.\n\n**Changes**: New in Zulip 9.0 (feature level 244).\n',
      }),
    ),
    editable_by_user: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Whether regular users can edit this profile field on their own account.\n\nNote that organization administrators can edit custom profile fields for any user\nregardless of this setting.\n\n**Changes**: New in Zulip 10.0 (feature level 296).\n',
      }),
    ),
    use_for_user_matching: t.Optional(
      t.BooleanString({
        example: false,
        description:
          'Whether this custom profile field should be used to match users in typeahead\nsuggestions. Only allowed for Short Text and External Account\n[profile field types](/help/custom-profile-fields#profile-field-types).\n\nThis field is only included when its value is `true`.\n\n**Changes**: New in Zulip 12.0 (feature level 455).\n',
      }),
    ),
  }),
  updateCustomProfileFieldResponse400: t.Union([
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
  ]),
  updateRealmUserSettingsDefaultsBody: t.Object({
    starred_message_counts: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Whether clients should display the [number of starred\nmessages](/help/star-a-message#display-the-number-of-starred-messages).\n',
      }),
    ),
    receives_typing_notifications: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Whether the user is configured to receive typing notifications from other users.\nThe server will only deliver typing notifications events to users who for whom this\nis enabled.\n\n**Changes**: New in Zulip 9.0 (feature level 253). Previously, there were\nonly options to disable sending typing notifications.\n',
      }),
    ),
    web_suggest_update_timezone: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Whether the user should be shown an alert, offering to update their\n[profile time zone](/help/change-your-timezone), when the time displayed\nfor the profile time zone differs from the current time displayed by the\ntime zone configured on their device.\n\n**Changes**: New in Zulip 10.0 (feature level 329).\n',
      }),
    ),
    fluid_layout_width: t.Optional(
      t.BooleanString({
        example: true,
        description:
          "Whether to use the [maximum available screen width](/help/enable-full-width-display)\nfor the web app's center panel (message feed, recent conversations) on wide screens.\n",
      }),
    ),
    high_contrast_mode: t.Optional(
      t.BooleanString({
        example: true,
        description:
          "This setting is reserved for use to control variations in Zulip's design\nto help visually impaired users.\n",
      }),
    ),
    web_mark_read_on_scroll_policy: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('1'), t.Literal('2'), t.Literal('3')]),
            t.UnionEnum([1, 2, 3], {
              example: 1,
              description:
                'Whether or not to mark messages as read when the user scrolls through their\nfeed.\n\n- 1 - Always\n- 2 - Only in conversation views\n- 3 - Never\n\n**Changes**: New in Zulip 7.0 (feature level 175). Previously, there was no\nway for the user to configure this behavior on the web, and the Zulip web and\ndesktop apps behaved like the "Always" setting when marking messages as read.\n',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 2 | 3 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    web_channel_default_view: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('1'), t.Literal('2'), t.Literal('3'), t.Literal('4')]),
            t.UnionEnum([1, 2, 3, 4], {
              example: 1,
              description:
                'Web/desktop app setting controlling the default navigation\nbehavior when clicking on a channel link.\n\n- 1 - Top topic in the channel\n- 2 - Channel feed\n- 3 - List of topics\n- 4 - Top unread topic in channel\n\n**Changes**: The "Top unread topic in channel" is new in Zulip 11.0\n(feature level 401).\n\nThe "List of topics" option is new in Zulip 11.0 (feature level 383).\n\nNew in Zulip 9.0 (feature level 269). Previously, this\nwas not configurable, and every user had the "Channel feed" behavior.\n',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 2 | 3 | 4 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    web_font_size_px: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 14,
        description:
          'User-configured primary `font-size` for the web application, in pixels.\n\n**Changes**: New in Zulip 9.0 (feature level 245). Previously, font size was\nonly adjustable via browser zoom. Note that this setting was not fully\nimplemented at this feature level.\n',
      }),
    ),
    web_line_height_percent: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 122,
        description:
          'User-configured primary `line-height` for the web application, in percent, so a\nvalue of 120 represents a `line-height` of 1.2.\n\n**Changes**: New in Zulip 9.0 (feature level 245). Previously, line height was\nnot user-configurable. Note that this setting was not fully implemented at this\nfeature level.\n',
      }),
    ),
    color_scheme: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('1'), t.Literal('2'), t.Literal('3')]),
            t.UnionEnum([1, 2, 3], {
              example: 1,
              description:
                'Controls which [color theme](/help/dark-theme) to use.\n\n- 1 - Automatic\n- 2 - Dark theme\n- 3 - Light theme\n\nAutomatic detection is implementing using the standard `prefers-color-scheme`\nmedia query.\n',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 2 | 3 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    enable_drafts_synchronization: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'A boolean parameter to control whether synchronizing drafts is enabled for\nthe user. When synchronization is disabled, all drafts stored in the server\nwill be automatically deleted from the server.\n\nThis does not do anything (like sending events) to delete local copies of\ndrafts stored in clients.\n',
      }),
    ),
    translate_emoticons: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Whether to [translate emoticons to emoji](/help/configure-emoticon-translations)\nin messages the user sends.\n',
      }),
    ),
    display_emoji_reaction_users: t.Optional(
      t.BooleanString({
        example: false,
        description:
          'Whether to display the names of reacting users on a message.\n\nWhen enabled, clients should display the names of reacting users, rather than\na count, for messages with few total reactions. The ideal cutoff may depend on\nthe space available for displaying reactions; the official web application\ndisplays names when 3 or fewer total reactions are present with this setting\nenabled.\n\n**Changes**: New in Zulip 6.0 (feature level 125).\n',
      }),
    ),
    web_home_view: t.Optional(
      t.String({
        example: 'all_messages',
        description:
          'The [home view](/help/configure-home-view) used when opening a new\nZulip web app window or hitting the `Esc` keyboard shortcut repeatedly.\n\n- "recent" - Recent conversations view\n- "inbox" - Inbox view\n- "all_messages" - Combined feed view\n\n**Changes**: Before Zulip 12.0 (feature level 454), the Recent\nview had `"recent_topics"` as its string encoding.\n\nNew in Zulip 8.0 (feature level 219). Previously, this was\ncalled `default_view`, which was new in Zulip 4.0 (feature level 42).\n',
      }),
    ),
    web_escape_navigates_to_home_view: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Whether the escape key navigates to the\n[configured home view](/help/configure-home-view).\n\n**Changes**: New in Zulip 8.0 (feature level 219). Previously, this was called\n`escape_navigates_to_default_view`, which was new in Zulip 5.0 (feature level 107).\n',
      }),
    ),
    left_side_userlist: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Whether the users list on left sidebar in narrow windows.\n\nThis feature is not heavily used and is likely to be reworked.\n',
      }),
    ),
    emojiset: t.Optional(
      t.String({
        example: 'google',
        description:
          'The user\'s configured [emoji set](/help/emoji-and-emoticons#use-emoticons),\nused to display emoji to the user everywhere they appear in the UI.\n\n- "google" - Google\n- "twitter" - Twitter\n- "text" - Plain text\n',
      }),
    ),
    demote_inactive_streams: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('1'), t.Literal('2'), t.Literal('3')]),
            t.UnionEnum([1, 2, 3], {
              example: 1,
              description:
                'Whether to [hide inactive channels](/help/manage-inactive-channels) in the left sidebar.\n\n- 1 - Automatic\n- 2 - Always\n- 3 - Never\n',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 2 | 3 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    user_list_style: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('1'), t.Literal('2'), t.Literal('3')]),
            t.UnionEnum([1, 2, 3], {
              example: 1,
              description:
                'The style selected by the user for the right sidebar user list.\n\n- 1 - Compact\n- 2 - With status\n- 3 - With avatar and status\n\n**Changes**: New in Zulip 6.0 (feature level 141).\n',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 2 | 3 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    web_animate_image_previews: t.Optional(
      t.UnionEnum(['always', 'on_hover', 'never'], {
        example: 'on_hover',
        description:
          'Controls how animated images should be played in the message feed in the web/desktop application.\n\n- "always" - Always play the animated images in the message feed.\n- "on_hover" - Play the animated images on hover over them in the message feed.\n- "never" - Never play animated images in the message feed.\n\n**Changes**: New in Zulip 9.0 (feature level 275). Previously, animated images\nalways used to play in the message feed by default. This setting controls this\nbehaviour.\n',
        default: undefined,
      }),
    ),
    web_stream_unreads_count_display_policy: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('1'), t.Literal('2'), t.Literal('3')]),
            t.UnionEnum([1, 2, 3], {
              example: 2,
              description:
                'Configuration for which channels should be displayed with a numeric unread count in the left sidebar.\nChannels that do not have an unread count will have a simple dot indicator for whether there are any\nunread messages.\n\n- 1 - All channels\n- 2 - Unmuted channels and topics\n- 3 - No channels\n\n**Changes**: New in Zulip 8.0 (feature level 210).\n',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 2 | 3 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    hide_ai_features: t.Optional(
      t.BooleanString({
        description:
          'Controls whether user wants AI features like topic summarization to\nbe hidden in all Zulip clients.\n\n**Changes**: New in Zulip 10.0 (feature level 350).\n',
      }),
    ),
    web_inbox_show_channel_folders: t.Optional(
      t.BooleanString({
        example: true,
        description:
          "Determines whether [channel folders](/help/channel-folders)\nare used to organize how conversations with unread messages\nare displayed in the web/desktop application's Inbox view.\n\n**Changes**: New in Zulip 12.0 (feature level 431).\n",
      }),
    ),
    web_left_sidebar_topics_order: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('1'), t.Literal('2')]),
            t.UnionEnum([1, 2], {
              example: 1,
              description:
                "Whether the web/desktop application's left sidebar lists a\nchannel's resolved topics after its unresolved ones.\nSubscriptions can override this per channel with the\nsubscription property of the same name.\n\n- 1 - All topics in order of recent activity\n- 2 - Resolved topics after unresolved topics\n\n**Changes**: New in Zulip 14.0 (feature level 525).\n",
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 2 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    web_left_sidebar_show_channel_folders: t.Optional(
      t.BooleanString({
        example: true,
        description:
          "Determines whether [channel folders](/help/channel-folders)\nare used to organize how channels are displayed in the\nweb/desktop application's left sidebar.\n\n**Changes**: New in Zulip 11.0 (feature level 411).\n",
      }),
    ),
    web_left_sidebar_unreads_count_summary: t.Optional(
      t.BooleanString({
        example: true,
        description:
          "Determines whether the web/desktop application's left sidebar displays\nthe unread message count summary.\n\n**Changes**: New in Zulip 11.0 (feature level 398).\n",
      }),
    ),
    enable_stream_desktop_notifications: t.Optional(
      t.BooleanString({
        example: true,
        description: 'Enable visual desktop notifications for channel messages.\n',
      }),
    ),
    enable_stream_email_notifications: t.Optional(
      t.BooleanString({
        example: true,
        description: 'Enable email notifications for channel messages.\n',
      }),
    ),
    enable_stream_push_notifications: t.Optional(
      t.BooleanString({
        example: true,
        description: 'Enable mobile notifications for channel messages.\n',
      }),
    ),
    enable_stream_audible_notifications: t.Optional(
      t.BooleanString({
        example: true,
        description: 'Enable audible desktop notifications for channel messages.\n',
      }),
    ),
    notification_sound: t.Optional(
      t.String({ example: 'ding', description: 'Notification sound name.\n' }),
    ),
    enable_desktop_notifications: t.Optional(
      t.BooleanString({
        example: true,
        description: 'Enable visual desktop notifications for direct messages and @-mentions.\n',
      }),
    ),
    enable_sounds: t.Optional(
      t.BooleanString({
        example: true,
        description: 'Enable audible desktop notifications for direct messages and\n@-mentions.\n',
      }),
    ),
    enable_followed_topic_desktop_notifications: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Enable visual desktop notifications for messages sent to followed topics.\n\n**Changes**: New in Zulip 8.0 (feature level 189).\n',
      }),
    ),
    enable_followed_topic_email_notifications: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Enable email notifications for messages sent to followed topics.\n\n**Changes**: New in Zulip 8.0 (feature level 189).\n',
      }),
    ),
    enable_followed_topic_push_notifications: t.Optional(
      t.BooleanString({
        example: false,
        description:
          'Enable push notifications for messages sent to followed topics.\n\n**Changes**: New in Zulip 8.0 (feature level 189).\n',
      }),
    ),
    enable_followed_topic_audible_notifications: t.Optional(
      t.BooleanString({
        example: false,
        description:
          'Enable audible desktop notifications for messages sent to followed topics.\n\n**Changes**: New in Zulip 8.0 (feature level 189).\n',
      }),
    ),
    email_notifications_batching_period_seconds: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 120,
        description:
          'The duration (in seconds) for which the server should wait to batch\nemail notifications before sending them.\n',
      }),
    ),
    enable_offline_email_notifications: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Enable email notifications for direct messages and @-mentions received\nwhen the user is offline.\n',
      }),
    ),
    enable_offline_push_notifications: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Enable mobile notification for direct messages and @-mentions received\nwhen the user is offline.\n',
      }),
    ),
    enable_online_push_notifications: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Enable mobile notification for direct messages and @-mentions received\nwhen the user is online.\n',
      }),
    ),
    enable_digest_emails: t.Optional(
      t.BooleanString({
        example: true,
        description: 'Enable digest emails when the user is away.\n',
      }),
    ),
    message_content_in_email_notifications: t.Optional(
      t.BooleanString({
        example: true,
        description: "Include the message's content in email notifications for new messages.\n",
      }),
    ),
    pm_content_in_desktop_notifications: t.Optional(
      t.BooleanString({
        example: true,
        description: 'Include content of direct messages in desktop notifications.\n',
      }),
    ),
    wildcard_mentions_notify: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Whether wildcard mentions (E.g. @**all**) should send notifications\nlike a personal mention.\n',
      }),
    ),
    enable_followed_topic_wildcard_mentions_notify: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Whether wildcard mentions (e.g., @**all**) in messages sent to followed topics\nshould send notifications like a personal mention.\n\n**Changes**: New in Zulip 8.0 (feature level 189).\n',
      }),
    ),
    desktop_icon_count_display: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('1'), t.Literal('2'), t.Literal('3'), t.Literal('4')]),
            t.UnionEnum([1, 2, 3, 4], {
              example: 1,
              description:
                'Unread count badge (appears in desktop sidebar and browser tab)\n\n- 1 - All unread messages\n- 2 - DMs, mentions, and followed topics\n- 3 - DMs and mentions\n- 4 - None\n\n**Changes**: In Zulip 8.0 (feature level 227), added `DMs, mentions, and followed\ntopics` option, renumbering the options to insert it in order.\n',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 2 | 3 | 4 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    realm_name_in_email_notifications_policy: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('1'), t.Literal('2'), t.Literal('3')]),
            t.UnionEnum([1, 2, 3], {
              example: 1,
              description:
                'Whether to [include organization name in subject of message notification\nemails](/help/email-notifications#include-organization-name-in-subject-line).\n\n- 1 - Automatic\n- 2 - Always\n- 3 - Never\n\n**Changes**: New in Zulip 7.0 (feature level 168), replacing the\nprevious `realm_name_in_notifications` boolean;\n`true` corresponded to `Always`, and `false` to `Never`.\n',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 2 | 3 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    automatically_follow_topics_policy: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('1'), t.Literal('2'), t.Literal('3'), t.Literal('4')]),
            t.UnionEnum([1, 2, 3, 4], {
              example: 1,
              description:
                'Which [topics to follow automatically](/help/mute-a-topic).\n\n- 1 - Topics the user participates in\n- 2 - Topics the user sends a message to\n- 3 - Topics the user starts\n- 4 - Never\n\n**Changes**: New in Zulip 8.0 (feature level 214).\n',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 2 | 3 | 4 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    automatically_unmute_topics_in_muted_streams_policy: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('1'), t.Literal('2'), t.Literal('3'), t.Literal('4')]),
            t.UnionEnum([1, 2, 3, 4], {
              example: 1,
              description:
                'Which [topics to unmute automatically in muted channels](/help/mute-a-topic).\n\n- 1 - Topics the user participates in\n- 2 - Topics the user sends a message to\n- 3 - Topics the user starts\n- 4 - Never\n\n**Changes**: New in Zulip 8.0 (feature level 214).\n',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 2 | 3 | 4 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    automatically_follow_topics_where_mentioned: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Whether the server will automatically mark the user as following\ntopics where the user is mentioned.\n\n**Changes**: New in Zulip 8.0 (feature level 235).\n',
      }),
    ),
    resolved_topic_notice_auto_read_policy: t.Optional(
      t.UnionEnum(['always', 'except_followed', 'never'], {
        example: 'except_followed',
        description:
          'Controls whether the resolved-topic notices are marked as read.\n\n- "always" - Always mark resolved-topic notices as read.\n- "except_followed" - Mark resolved-topic notices as read in topics not followed by the user.\n- "never" - Never mark resolved-topic notices as read.\n\n**Changes**: New in Zulip 11.0 (feature level 385).\n',
        default: undefined,
      }),
    ),
    presence_enabled: t.Optional(
      t.BooleanString({
        example: true,
        description: 'Display the presence status to other users when online.\n',
      }),
    ),
    enter_sends: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Whether pressing Enter in the compose box sends a message\n(or saves a message edit).\n',
      }),
    ),
    twenty_four_hour_time: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Whether time should be [displayed in 24-hour notation](/help/change-the-time-format).\n\n**Changes**: New in Zulip 5.0 (feature level 99).\nPreviously, this default was edited using the\n`default_twenty_four_hour_time` parameter to the `PATCH /realm` endpoint.\n',
      }),
    ),
    send_private_typing_notifications: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Whether [typing notifications](/help/typing-notifications) be sent when composing\ndirect messages.\n\n**Changes**: New in Zulip 5.0 (feature level 105).\n',
      }),
    ),
    send_stream_typing_notifications: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Whether [typing notifications](/help/typing-notifications) be sent when composing\nchannel messages.\n\n**Changes**: New in Zulip 5.0 (feature level 105).\n',
      }),
    ),
    send_read_receipts: t.Optional(
      t.BooleanString({
        example: true,
        description:
          "Whether other users are allowed to see whether you've\nread messages.\n\n**Changes**: New in Zulip 5.0 (feature level 105).\n",
      }),
    ),
    email_address_visibility: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('1'),
              t.Literal('2'),
              t.Literal('3'),
              t.Literal('4'),
              t.Literal('5'),
            ]),
            t.UnionEnum([1, 2, 3, 4, 5], {
              example: 1,
              description:
                "The [policy][permission-level] for [which other users][help-email-visibility]\nin this organization can see the user's real email address.\n\n- 1 = Everyone\n- 2 = Members only\n- 3 = Administrators only\n- 4 = Nobody\n- 5 = Moderators only\n\n**Changes**: New in Zulip 7.0 (feature level 163), replacing the\nrealm-level setting.\n\n[permission-level]: /api/roles-and-permissions#permission-levels\n[help-email-visibility]: /help/configure-email-visibility\n",
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 2 | 3 | 4 | 5 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    web_navigate_to_sent_message: t.Optional(
      t.BooleanString({
        example: true,
        description:
          "Web/desktop app setting for whether the user's view should\nautomatically go to the conversation where they sent a message.\n\n**Changes**: New in Zulip 9.0 (feature level 268). Previously,\nthis behavior was not configurable.\n",
      }),
    ),
    web_right_click_opens_message_actions_menu: t.Optional(
      t.BooleanString({
        example: false,
        description:
          "Web/desktop app setting for whether right-clicking on a message\nopens the message actions menu instead of the browser's context menu.\n\n**Changes**: New in Zulip 14.0 (feature level 526).\n",
      }),
    ),
  }),
  updateRealmUserSettingsDefaultsResponse200: IgnoredParametersSuccessSchema,
  getLinkifiersResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        linkifiers: t.Optional(
          t.Array(
            t.Object(
              {
                pattern: t.Optional(
                  t.String({
                    description:
                      'The string regex pattern which represents the pattern that\nshould be linkified by this linkifier.\n',
                  }),
                ),
                url_template: t.Optional(
                  t.String({
                    description:
                      'The [RFC 6570](https://www.rfc-editor.org/rfc/rfc6570.html) compliant\nURL template to be used for linkifying matches.\n\n**Changes**: New in Zulip 7.0 (feature level 176). This replaced `url_format`,\nwhich contained a URL format string.\n',
                  }),
                ),
                id: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'The ID of the linkifier.\n',
                  }),
                ),
                example_input: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        "An example input string that matches the linkifier's pattern.\nThis is required for reverse linkifiers.\n\n**Changes**: New in Zulip 12.0 (feature level 471).\n",
                    }),
                    t.Null(),
                  ]),
                ),
                reverse_template: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'A simple template using `{variable}` for variables that can\nbe used to generate the Markdown linkifier syntax, given a\nURL matching the URL template.\n\n`{{ "{{/}}" }}` can be used for literal `{/}` characters.\n\n**Changes**: New in Zulip 12.0 (feature level 471).\n',
                    }),
                    t.Null(),
                  ]),
                ),
                alternative_url_templates: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'An array of additional [RFC 6570][rfc6570] compliant URL\ntemplate strings that are used for reverse linkification\n(converting pasted URLs to linkifier pattern text). These\ntemplates have no effect on forward linkification.\n\n[rfc6570]: https://www.rfc-editor.org/rfc/rfc6570.html\n\n**Changes**: New in Zulip 12.0 (feature level e2b257).\n',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
            {
              description:
                'An ordered array of objects, where each object\ndescribes a linkifier.\n\nClients should always process linkifiers in the order given;\nthis is important if the realm has linkifiers with overlapping\npatterns. The order can be modified using [`PATCH\n/realm/linkifiers`](/api/reorder-linkifiers).\n',
            },
          ),
        ),
      },
      {
        additionalProperties: false,
        example: {
          msg: '',
          linkifiers: [
            {
              pattern: '#(?P<id>[0-9]+)',
              url_template: 'https://github.com/zulip/zulip/issues/{id}',
              id: 1,
              example_input: '#1234',
              reverse_template: '#{id}',
              alternative_url_templates: ['https://github.com/zulip/zulip/pull/{id}'],
            },
          ],
          result: 'success',
        },
      },
    ),
  ]),
  reorderLinkifiersBody: t.Object({
    ordered_linkifier_ids: t.ArrayQuery(t.Integer({ maximum: 9007199254740991 }), {
      example: [3, 2, 1, 5],
      description:
        'A list of the IDs of all the linkifiers defined in this\norganization, in the desired new order.\n',
    }),
  }),
  addLinkifierBody: t.Object({
    pattern: t.String({
      example: '#(?P<id>[0-9]+)',
      description:
        'The [Python regular\nexpression](https://docs.python.org/3/howto/regex.html) that should\ntrigger the linkifier.\n',
    }),
    url_template: t.String({
      example: 'https://github.com/zulip/zulip/issues/{id}',
      description:
        "The [RFC 6570](https://www.rfc-editor.org/rfc/rfc6570.html)\ncompliant URL template used for the link.\nIf you used named groups in `pattern`, you can insert their\ncontent here with `{name_of_group}`.\n\n**Changes**: New in Zulip 7.0 (feature level 176). This replaced\nthe `url_format_string` parameter, which was a format string in which\nnamed groups' content could be inserted with `%(name_of_group)s`.\n",
    }),
    example_input: t.Optional(
      t.Union([
        t.String({
          example: '#1234',
          description:
            "An example input string that matches the linkifier's pattern.\nThis is required for reverse linkifiers.\n\n**Changes**: New in Zulip 12.0 (feature level 471).\n",
        }),
        t.Null(),
      ]),
    ),
    reverse_template: t.Optional(
      t.Union([
        t.String({
          example: '#{id}',
          description:
            'A simple template using `{variable}` for variables that can\nbe used to generate the Markdown linkifier syntax, given a\nURL matching the URL template.\n\n`{{ "{{/}}" }}` can be used for literal `{/}` characters.\n\nServer verifies that variables extracted from example_input using\nurl_pattern when passed to reverse_template returns example_input\nback to us.\n\n**Changes**: New in Zulip 12.0 (feature level 471).\n',
        }),
        t.Null(),
      ]),
    ),
    alternative_url_templates: t.Optional(
      t.ArrayQuery(t.String(), {
        example: ['https://github.com/zulip/zulip/pull/{id}'],
        description:
          'An array of additional [RFC 6570][rfc6570] compliant URL\ntemplate strings that are used for reverse linkification\n(converting pasted URLs to linkifier pattern text). These\ntemplates have no effect on forward linkification.\n\n[rfc6570]: https://www.rfc-editor.org/rfc/rfc6570.html\n\n**Changes**: New in Zulip 12.0 (feature level e2b257).\n',
      }),
    ),
  }),
  addLinkifierResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        id: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The numeric ID assigned to this filter.\n',
          }),
        ),
      },
      { additionalProperties: false, example: { id: 42, result: 'success', msg: '' } },
    ),
  ]),
  removeLinkifierParams: t.Object({ filter_id: t.Integer({ maximum: 9007199254740991 }) }),
  updateLinkifierParams: t.Object({ filter_id: t.Integer({ maximum: 9007199254740991 }) }),
  updateLinkifierBody: t.Object({
    pattern: t.String({
      example: '#(?P<id>[0-9]+)',
      description:
        'The [Python regular\nexpression](https://docs.python.org/3/howto/regex.html) that should\ntrigger the linkifier.\n',
    }),
    url_template: t.String({
      example: 'https://github.com/zulip/zulip/issues/{id}',
      description:
        "The [RFC 6570](https://www.rfc-editor.org/rfc/rfc6570.html)\ncompliant URL template used for the link.\nIf you used named groups in `pattern`, you can insert their\ncontent here with `{name_of_group}`.\n\n**Changes**: New in Zulip 7.0 (feature level 176). This replaced\nthe `url_format_string` parameter, which was a format string in which\nnamed groups' content could be inserted with `%(name_of_group)s`.\n",
    }),
    example_input: t.Optional(
      t.Union([
        t.String({
          example: '#1234',
          description:
            "An example input string that matches the linkifier's pattern.\nThis is required for reverse linkifiers. Passing an empty string\nwill set this field back to null.\n\n**Changes**: New in Zulip 12.0 (feature level 471).\n",
        }),
        t.Null(),
      ]),
    ),
    reverse_template: t.Optional(
      t.Union([
        t.String({
          example: '#{id}',
          description:
            'A simple template using `{variable}` for variables that can\nbe used to generate the Markdown linkifier syntax, given a\nURL matching the URL template. Passing an empty string\nwill set this field back to null.\n\nServer verifies that variables extracted from example_input using\nurl_pattern when passed to reverse_template returns example_input\nback to us.\n\n`{{ "{{/}}" }}` can be used for literal `{/}` characters.\n\n**Changes**: New in Zulip 12.0 (feature level 471).\n',
        }),
        t.Null(),
      ]),
    ),
    alternative_url_templates: t.Optional(
      t.ArrayQuery(t.String(), {
        example: ['https://github.com/zulip/zulip/pull/{id}'],
        description:
          'An array of additional [RFC 6570][rfc6570] compliant URL\ntemplate strings that are used for reverse linkification\n(converting pasted URLs to linkifier pattern text). These\ntemplates have no effect on forward linkification.\n\n[rfc6570]: https://www.rfc-editor.org/rfc/rfc6570.html\n\n**Changes**: New in Zulip 12.0 (feature level e2b257).\n',
      }),
    ),
  }),
  addCodePlaygroundBody: t.Object({
    name: t.String({
      example: 'Python playground',
      description:
        'The user-visible display name of the playground which can be\nused to pick the target playground, especially when multiple\nplayground options exist for that programming language.\n',
    }),
    pygments_language: t.String({
      example: 'Python',
      description: 'The name of the Pygments language lexer for that\nprogramming language.\n',
    }),
    url_template: t.String({
      example: 'https://python.example.com?code={code}',
      description:
        'The [RFC 6570](https://www.rfc-editor.org/rfc/rfc6570.html)\ncompliant URL template for the playground. The template should\ncontain exactly one variable named `code`, which determines how the\nextracted code should be substituted in the playground URL.\n\n**Changes**: New in Zulip 8.0 (feature level 196). This replaced the\n`url_prefix` parameter, which was used to construct URLs by just\nconcatenating `url_prefix` and `code`.\n',
    }),
  }),
  addCodePlaygroundResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        id: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The numeric ID assigned to this playground.\n',
          }),
        ),
      },
      { additionalProperties: false, example: { id: 1, result: 'success', msg: '' } },
    ),
  ]),
  removeCodePlaygroundParams: t.Object({ playground_id: t.Integer({ maximum: 9007199254740991 }) }),
  testWelcomeBotCustomMessageBody: t.Object({
    welcome_message_custom_text: t.String({
      maxLength: 8000,
      example: "Welcome to Zulip! We're excited to have you on board.",
      description:
        'Custom message text, in Zulip Markdown format, to be used for\nthis test message.\n\nMaximum length is 8000 Unicode code points.\n',
    }),
  }),
  testWelcomeBotCustomMessageResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        message_id: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The message_id of the test welcome bot custom message.\n',
          }),
        ),
      },
      { additionalProperties: false, example: { result: 'success', msg: '', message_id: 1 } },
    ),
  ]),
} as const

export type RealmModel = { [k in keyof typeof RealmModel]: UnwrapSchema<(typeof RealmModel)[k]> }

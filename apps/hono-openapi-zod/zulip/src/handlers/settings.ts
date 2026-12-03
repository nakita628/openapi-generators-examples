import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { SuccessIgnoredParametersResponse } from '../components'

export const settingsHandler = new Hono().patch(
  '/settings',
  describeRoute({
    operationId: 'update-settings',
    summary: 'Update settings',
    tags: ['users'],
    description:
      'This endpoint is used to edit the current user\'s settings.\n\nWhen invoked by a realm admin, it supports bulk updates to\nsettings for specified users or members of user groups using\nthe `target_users` parameter.\n\n**Changes**: Removed `dense_mode` setting in Zulip 10.0 (feature level 364)\nas we now have `web_font_size_px` and `web_line_height_percent`\nsettings for more control.\n\nPrior to Zulip 5.0 (feature level 80), this endpoint only\nsupported the `full_name`, `email`, `old_password`, and\n`new_password` parameters. Notification settings were\nmanaged by `PATCH /settings/notifications`, and all other\nsettings by `PATCH /settings/display`.\n\nThe feature level 80 migration to merge these endpoints did not\nchange how request parameters are encoded. However, it did change\nthe handling of any invalid parameters present in a request\n(see feature level 78 change below).\n\nAs of feature level 80, the `PATCH /settings/display` and\n`PATCH /settings/notifications` endpoints are deprecated aliases\nfor this endpoint for backwards-compatibility, and will be removed\nonce clients have migrated to use this endpoint.\n\nPrior to Zulip 5.0 (feature level 78), this endpoint indicated\nwhich parameters it had processed by including in the response\nobject `"key": value` entries for values successfully changed by\nthe request. That was replaced by the more ergonomic\n[`ignored_parameters_unsupported`][ignored-parameters] array.\n\nThe `PATCH /settings/notifications` and `PATCH /settings/display`\nendpoints also had this behavior of indicating processed parameters\nbefore they became aliases of this endpoint in Zulip 5.0 (see\nfeature level 80 change above).\n\nBefore feature level 78, request parameters that were not supported\n(or were unchanged) were silently ignored.\n\n[ignored-parameters]: /api/rest-error-handling#ignored-parameters\n',
    responses: { '200': SuccessIgnoredParametersResponse },
  }),
  validator(
    'form',
    z.object({
      target_users: z
        .object({
          user_ids: z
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
                'A list of integer user IDs representing individual users whose settings will be updated.\n',
            })
            .exactOptional(),
          group_ids: z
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
                'A list of integer group IDs representing user groups, where settings will be applied to\nall active members of the specified groups.\n',
            })
            .exactOptional(),
          skip_if_already_edited: z
            .stringbool()
            .meta({
              description:
                "Whether to skip editing the settings of users who have previously edited their settings,\nwhich can be useful for adjusting a default without overriding users' own directly\nexpressed preferences.\n",
              examples: [false],
            })
            .exactOptional(),
        })
        .meta({
          description:
            "An object specifying the collection of users whose settings should be modified,\nfor modification of other users' settings by an organization administrator.\nWhen this parameter is absent, this API endpoint always modifies the current\nuser's own settings.\n\n**Changes**: New in Zulip 12.0 (feature level 444).\n",
          examples: [{ user_ids: [6, 8], group_ids: [24], skip_if_already_edited: false }],
        })
        .exactOptional(),
      full_name: z
        .string()
        .meta({ description: 'A new display name for the user.\n', examples: ['NewName'] })
        .exactOptional(),
      email: z
        .string()
        .meta({
          description:
            "Asks the server to initiate a confirmation sequence to change the user's email\naddress to the indicated value. The user will need to demonstrate control of the\nnew email address by clicking a confirmation link sent to that address.\n",
          examples: ['newname@example.com'],
        })
        .exactOptional(),
      old_password: z
        .string()
        .meta({
          description:
            "The user's old Zulip password (or LDAP password, if LDAP authentication is in use).\n\nRequired only when sending the `new_password` parameter.\n",
          examples: ['old12345'],
        })
        .exactOptional(),
      new_password: z
        .string()
        .meta({
          description:
            "The user's new Zulip password (or LDAP password, if LDAP authentication is in use).\n\nThe `old_password` parameter must be included in the request.\n",
          examples: ['new12345'],
        })
        .exactOptional(),
      twenty_four_hour_time: z
        .stringbool()
        .meta({
          description:
            'Whether time should be [displayed in 24-hour notation](/help/change-the-time-format).\n\n**Changes**: Before Zulip 5.0 (feature level 80), this setting was managed by\nthe `PATCH /settings/display` endpoint.\n',
          examples: [true],
        })
        .exactOptional(),
      web_mark_read_on_scroll_policy: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(1), z.literal(2), z.literal(3)]),
        )
        .meta({
          description:
            'Whether or not to mark messages as read when the user scrolls through their\nfeed.\n\n- 1 - Always\n- 2 - Only in conversation views\n- 3 - Never\n\n**Changes**: New in Zulip 7.0 (feature level 175). Previously, there was no\nway for the user to configure this behavior on the web, and the Zulip web and\ndesktop apps behaved like the "Always" setting when marking messages as read.\n',
          examples: [1],
        })
        .exactOptional(),
      web_channel_default_view: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(1), z.literal(2), z.literal(4)]),
        )
        .meta({
          description:
            'Web/desktop app setting controlling the default navigation\nbehavior when clicking on a channel link.\n\n- 1 - Top topic in the channel\n- 2 - Channel feed\n- 3 - List of topics\n- 4 - Top unread topic in channel\n\n**Changes**: The "Top unread topic in channel" is new in Zulip 11.0\n(feature level 401).\n\nThe "List of topics" option is new in Zulip 11.0 (feature level 383).\n\nNew in Zulip 9.0 (feature level 269). Previously, this\nwas not configurable, and every user had the "Channel feed" behavior.\n',
          examples: [1],
        })
        .exactOptional(),
      starred_message_counts: z
        .stringbool()
        .meta({
          description:
            'Whether clients should display the [number of starred\nmessages](/help/star-a-message#display-the-number-of-starred-messages).\n\n**Changes**: Before Zulip 5.0 (feature level 80), this setting was managed by\nthe `PATCH /settings/display` endpoint.\n',
          examples: [true],
        })
        .exactOptional(),
      receives_typing_notifications: z
        .stringbool()
        .meta({
          description:
            'Whether the user is configured to receive typing notifications from other users.\nThe server will only deliver typing notifications events to users who for whom this\nis enabled.\n\nBy default, this is set to true, enabling user to receive typing\nnotifications from other users.\n\n**Changes**: New in Zulip 9.0 (feature level 253). Previously, there were only\noptions to disable sending typing notifications.\n',
          examples: [true],
        })
        .exactOptional(),
      web_suggest_update_timezone: z
        .stringbool()
        .meta({
          description:
            'Whether the user should be shown an alert, offering to update their\n[profile time zone](/help/change-your-timezone), when the time displayed\nfor the profile time zone differs from the current time displayed by the\ntime zone configured on their device.\n\n**Changes**: New in Zulip 10.0 (feature level 329).\n',
          examples: [true],
        })
        .exactOptional(),
      fluid_layout_width: z
        .stringbool()
        .meta({
          description:
            "Whether to use the [maximum available screen width](/help/enable-full-width-display)\nfor the web app's center panel (message feed, recent conversations) on wide screens.\n\n**Changes**: Before Zulip 5.0 (feature level 80), this setting was managed by\nthe `PATCH /settings/display` endpoint.\n",
          examples: [true],
        })
        .exactOptional(),
      high_contrast_mode: z
        .stringbool()
        .meta({
          description:
            "This setting is reserved for use to control variations in Zulip's design\nto help visually impaired users.\n\n**Changes**: Before Zulip 5.0 (feature level 80), this setting was managed by\nthe `PATCH /settings/display` endpoint.\n",
          examples: [true],
        })
        .exactOptional(),
      web_font_size_px: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({
          description:
            'User-configured primary `font-size` for the web application, in pixels.\n\n**Changes**: New in Zulip 9.0 (feature level 245). Previously, font size was\nonly adjustable via browser zoom. Note that this setting was not fully\nimplemented at this feature level.\n',
          examples: [14],
        })
        .exactOptional(),
      web_line_height_percent: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({
          description:
            'User-configured primary `line-height` for the web application, in percent, so a\nvalue of 120 represents a `line-height` of 1.2.\n\n**Changes**: New in Zulip 9.0 (feature level 245). Previously, line height was\nnot user-configurable. Note that this setting was not fully implemented at this\nfeature level.\n',
          examples: [122],
        })
        .exactOptional(),
      color_scheme: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(1), z.literal(2), z.literal(3)]),
        )
        .meta({
          description:
            'Controls which [color theme](/help/dark-theme) to use.\n\n- 1 - Automatic\n- 2 - Dark theme\n- 3 - Light theme\n\nAutomatic detection is implementing using the standard `prefers-color-scheme`\nmedia query.\n\n**Changes**: Before Zulip 5.0 (feature level 80), this setting was managed by\nthe `PATCH /settings/display` endpoint.\n',
          examples: [1],
        })
        .exactOptional(),
      enable_drafts_synchronization: z
        .stringbool()
        .meta({
          description:
            'A boolean parameter to control whether synchronizing drafts is enabled for\nthe user. When synchronization is disabled, all drafts stored in the server\nwill be automatically deleted from the server.\n\nThis does not do anything (like sending events) to delete local copies of\ndrafts stored in clients.\n\n**Changes**: New in Zulip 5.0 (feature level 87).\n',
          examples: [true],
        })
        .exactOptional(),
      translate_emoticons: z
        .stringbool()
        .meta({
          description:
            'Whether to [translate emoticons to emoji](/help/configure-emoticon-translations)\nin messages the user sends.\n\n**Changes**: Before Zulip 5.0 (feature level 80), this setting was managed by\nthe `PATCH /settings/display` endpoint.\n',
          examples: [true],
        })
        .exactOptional(),
      display_emoji_reaction_users: z
        .stringbool()
        .meta({
          description:
            'Whether to display the names of reacting users on a message.\n\nWhen enabled, clients should display the names of reacting users, rather than\na count, for messages with few total reactions. The ideal cutoff may depend on\nthe space available for displaying reactions; the official web application\ndisplays names when 3 or fewer total reactions are present with this setting\nenabled.\n\n**Changes**: New in Zulip 6.0 (feature level 125).\n',
          examples: [false],
        })
        .exactOptional(),
      default_language: z
        .string()
        .meta({
          description:
            'What [default language](/help/change-your-language) to use for the account.\n\nThis controls both the Zulip UI as well as email notifications sent to the user.\n\nThe value needs to be a standard language code that the Zulip server has\ntranslation data for; for example, `"en"` for English or `"de"` for German.\n\n**Changes**: Before Zulip 5.0 (feature level 80), this setting was managed by\nthe `PATCH /settings/display` endpoint.\n\nUnnecessary JSON-encoding of this parameter was removed in Zulip 4.0 (feature level 63).\n',
          examples: ['en'],
        })
        .exactOptional(),
      web_home_view: z
        .string()
        .meta({
          description:
            'The [home view](/help/configure-home-view) used when opening a new\nZulip web app window or hitting the `Esc` keyboard shortcut repeatedly.\n\n- "recent" - Recent conversations view\n- "inbox" - Inbox view\n- "all_messages" - Combined feed view\n\n**Changes**: Before Zulip 12.0 (feature level 454), the Recent\nview had `"recent_topics"` as its string encoding.\n\nNew in Zulip 8.0 (feature level 219). Previously, this was called\n`default_view`, which was new in Zulip 4.0 (feature level 42).\n\nBefore Zulip 5.0 (feature level 80), this setting was managed by\nthe `PATCH /settings/display` endpoint.\n\nUnnecessary JSON-encoding of this parameter was removed in Zulip 4.0 (feature level 64).\n',
          examples: ['all_messages'],
        })
        .exactOptional(),
      web_escape_navigates_to_home_view: z
        .stringbool()
        .meta({
          description:
            'Whether the escape key navigates to the\n[configured home view](/help/configure-home-view).\n\n**Changes**: New in Zulip 8.0 (feature level 219). Previously, this\nwas called `escape_navigates_to_default_view`, which was new in Zulip\n5.0 (feature level 107).\n',
          examples: [true],
        })
        .exactOptional(),
      left_side_userlist: z
        .stringbool()
        .meta({
          description:
            'Whether the users list on left sidebar in narrow windows.\n\nThis feature is not heavily used and is likely to be reworked.\n\n**Changes**: Before Zulip 5.0 (feature level 80), this setting was managed by\nthe `PATCH /settings/display` endpoint.\n',
          examples: [true],
        })
        .exactOptional(),
      emojiset: z
        .string()
        .meta({
          description:
            'The user\'s configured [emoji set](/help/emoji-and-emoticons#use-emoticons),\nused to display emoji to the user everywhere they appear in the UI.\n\n- "google" - Google modern\n- "twitter" - Twitter\n- "text" - Plain text\n\n**Changes**: Before Zulip 5.0 (feature level 80), this setting was managed by\nthe `PATCH /settings/display` endpoint.\n\nUnnecessary JSON-encoding of this parameter was removed in Zulip 4.0 (feature level 64).\n',
          examples: ['google'],
        })
        .exactOptional(),
      demote_inactive_streams: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(1), z.literal(2), z.literal(3)]),
        )
        .meta({
          description:
            'Whether to [hide inactive channels](/help/manage-inactive-channels) in the left sidebar.\n\n- 1 - Automatic\n- 2 - Always\n- 3 - Never\n\n**Changes**: Before Zulip 5.0 (feature level 80), this setting was managed by\nthe `PATCH /settings/display` endpoint.\n',
          examples: [1],
        })
        .exactOptional(),
      user_list_style: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(1), z.literal(2), z.literal(3)]),
        )
        .meta({
          description:
            'The style selected by the user for the right sidebar user list.\n\n- 1 - Compact\n- 2 - With status\n- 3 - With avatar and status\n\n**Changes**: New in Zulip 6.0 (feature level 141).\n',
          examples: [1],
        })
        .exactOptional(),
      web_animate_image_previews: z
        .enum(['always', 'on_hover', 'never'])
        .meta({
          description:
            'Controls how animated images should be played in the message feed in the web/desktop application.\n\n- "always" - Always play the animated images in the message feed.\n- "on_hover" - Play the animated images on hover over them in the message feed.\n- "never" - Never play animated images in the message feed.\n\n**Changes**: New in Zulip 9.0 (feature level 275).\n',
          examples: ['on_hover'],
        })
        .exactOptional(),
      web_stream_unreads_count_display_policy: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(1), z.literal(2), z.literal(3)]),
        )
        .meta({
          description:
            'Configuration for which channels should be displayed with a numeric unread count in the left sidebar.\nChannels that do not have an unread count will have a simple dot indicator for whether there are any\nunread messages.\n\n- 1 - All channels\n- 2 - Unmuted channels and topics\n- 3 - No channels\n\n**Changes**: New in Zulip 8.0 (feature level 210).\n',
          examples: [2],
        })
        .exactOptional(),
      hide_ai_features: z
        .stringbool()
        .meta({
          description:
            'Controls whether user wants AI features like topic summarization to\nbe hidden in all Zulip clients.\n\n**Changes**: New in Zulip 10.0 (feature level 350).\n',
        })
        .exactOptional(),
      web_inbox_show_channel_folders: z
        .stringbool()
        .meta({
          description:
            "Determines whether [channel folders](/help/channel-folders)\nare used to organize how conversations with unread messages\nare displayed in the web/desktop application's Inbox view.\n\n**Changes**: New in Zulip 12.0 (feature level 431).\n",
        })
        .exactOptional(),
      web_left_sidebar_topics_order: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(1), z.literal(2)]),
        )
        .meta({
          description:
            "Whether the web/desktop application's left sidebar lists a\nchannel's resolved topics after its unresolved ones.\nSubscriptions can override this per channel with the\nsubscription property of the same name.\n\n- 1 - All topics in order of recent activity\n- 2 - Resolved topics after unresolved topics\n\n**Changes**: New in Zulip 14.0 (feature level 525).\n",
          examples: [1],
        })
        .exactOptional(),
      web_left_sidebar_show_channel_folders: z
        .stringbool()
        .meta({
          description:
            "Determines whether [channel folders](/help/channel-folders)\nare used to organize how channels are displayed in the\nweb/desktop application's left sidebar.\n\n**Changes**: New in Zulip 11.0 (feature level 411).\n",
          examples: [true],
        })
        .exactOptional(),
      web_left_sidebar_unreads_count_summary: z
        .stringbool()
        .meta({
          description:
            "Determines whether the web/desktop application's left sidebar displays\nthe unread message count summary.\n\n**Changes**: New in Zulip 11.0 (feature level 398).\n",
          examples: [true],
        })
        .exactOptional(),
      timezone: z
        .string()
        .meta({
          description:
            "The IANA identifier of the user's [profile time zone](/help/change-your-timezone),\nwhich is used primarily to display the user's local time to other users.\n\n**Changes**: Before Zulip 5.0 (feature level 80), this setting was managed by\nthe `PATCH /settings/display` endpoint.\n\nUnnecessary JSON-encoding of this parameter was removed in Zulip 4.0 (feature level 64).\n",
          examples: ['Asia/Kolkata'],
        })
        .exactOptional(),
      enable_stream_desktop_notifications: z
        .stringbool()
        .meta({
          description:
            'Enable visual desktop notifications for channel messages.\n\n**Changes**: Before Zulip 5.0 (feature level 80), this setting was managed by\nthe `PATCH /settings/notifications` endpoint.\n',
          examples: [true],
        })
        .exactOptional(),
      enable_stream_email_notifications: z
        .stringbool()
        .meta({
          description:
            'Enable email notifications for channel messages.\n\n**Changes**: Before Zulip 5.0 (feature level 80), this setting was managed by\nthe `PATCH /settings/notifications` endpoint.\n',
          examples: [true],
        })
        .exactOptional(),
      enable_stream_push_notifications: z
        .stringbool()
        .meta({
          description:
            'Enable mobile notifications for channel messages.\n\n**Changes**: Before Zulip 5.0 (feature level 80), this setting was managed by\nthe `PATCH /settings/notifications` endpoint.\n',
          examples: [true],
        })
        .exactOptional(),
      enable_stream_audible_notifications: z
        .stringbool()
        .meta({
          description:
            'Enable audible desktop notifications for channel messages.\n\n**Changes**: Before Zulip 5.0 (feature level 80), this setting was managed by\nthe `PATCH /settings/notifications` endpoint.\n',
          examples: [true],
        })
        .exactOptional(),
      notification_sound: z
        .string()
        .meta({
          description:
            'Notification sound name.\n\n**Changes**: Before Zulip 5.0 (feature level 80), this setting was managed by\nthe `PATCH /settings/notifications` endpoint.\n\nUnnecessary JSON-encoding of this parameter was removed in Zulip 4.0 (feature level 63).\n',
          examples: ['ding'],
        })
        .exactOptional(),
      enable_desktop_notifications: z
        .stringbool()
        .meta({
          description:
            'Enable visual desktop notifications for direct messages and @-mentions.\n\n**Changes**: Before Zulip 5.0 (feature level 80), this setting was managed by\nthe `PATCH /settings/notifications` endpoint.\n',
          examples: [true],
        })
        .exactOptional(),
      enable_sounds: z
        .stringbool()
        .meta({
          description:
            'Enable audible desktop notifications for direct messages and\n@-mentions.\n\n**Changes**: Before Zulip 5.0 (feature level 80), this setting was managed by\nthe `PATCH /settings/notifications` endpoint.\n',
          examples: [true],
        })
        .exactOptional(),
      email_notifications_batching_period_seconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({
          description:
            'The duration (in seconds) for which the server should wait to batch\nemail notifications before sending them.\n\n**Changes**: New in Zulip 5.0 (feature level 82)\n',
          examples: [120],
        })
        .exactOptional(),
      enable_offline_email_notifications: z
        .stringbool()
        .meta({
          description:
            'Enable email notifications for direct messages and @-mentions received\nwhen the user is offline.\n\n**Changes**: Before Zulip 5.0 (feature level 80), this setting was managed by\nthe `PATCH /settings/notifications` endpoint.\n',
          examples: [true],
        })
        .exactOptional(),
      enable_offline_push_notifications: z
        .stringbool()
        .meta({
          description:
            'Enable mobile notification for direct messages and @-mentions received\nwhen the user is offline.\n\n**Changes**: Before Zulip 5.0 (feature level 80), this setting was managed by\nthe `PATCH /settings/notifications` endpoint.\n',
          examples: [true],
        })
        .exactOptional(),
      enable_online_push_notifications: z
        .stringbool()
        .meta({
          description:
            'Enable mobile notification for direct messages and @-mentions received\nwhen the user is online.\n\n**Changes**: Before Zulip 5.0 (feature level 80), this setting was managed by\nthe `PATCH /settings/notifications` endpoint.\n',
          examples: [true],
        })
        .exactOptional(),
      enable_followed_topic_desktop_notifications: z
        .stringbool()
        .meta({
          description:
            'Enable visual desktop notifications for messages sent to followed topics.\n\n**Changes**: New in Zulip 8.0 (feature level 189).\n',
          examples: [true],
        })
        .exactOptional(),
      enable_followed_topic_email_notifications: z
        .stringbool()
        .meta({
          description:
            'Enable email notifications for messages sent to followed topics.\n\n**Changes**: New in Zulip 8.0 (feature level 189).\n',
          examples: [true],
        })
        .exactOptional(),
      enable_followed_topic_push_notifications: z
        .stringbool()
        .meta({
          description:
            'Enable push notifications for messages sent to followed topics.\n\n**Changes**: New in Zulip 8.0 (feature level 189).\n',
          examples: [false],
        })
        .exactOptional(),
      enable_followed_topic_audible_notifications: z
        .stringbool()
        .meta({
          description:
            'Enable audible desktop notifications for messages sent to followed topics.\n\n**Changes**: New in Zulip 8.0 (feature level 189).\n',
          examples: [false],
        })
        .exactOptional(),
      enable_digest_emails: z
        .stringbool()
        .meta({
          description:
            'Enable digest emails when the user is away.\n\n**Changes**: Before Zulip 5.0 (feature level 80), this setting was managed by\nthe `PATCH /settings/notifications` endpoint.\n',
          examples: [true],
        })
        .exactOptional(),
      enable_marketing_emails: z
        .stringbool()
        .meta({
          description:
            'Enable marketing emails. Has no function outside Zulip Cloud.\n\n**Changes**: Before Zulip 5.0 (feature level 80), this setting was managed by\nthe `PATCH /settings/notifications` endpoint.\n',
          examples: [true],
        })
        .exactOptional(),
      enable_login_emails: z
        .stringbool()
        .meta({
          description:
            'Enable email notifications for new logins to account.\n\n**Changes**: Before Zulip 5.0 (feature level 80), this setting was managed by\nthe `PATCH /settings/notifications` endpoint.\n',
          examples: [true],
        })
        .exactOptional(),
      message_content_in_email_notifications: z
        .stringbool()
        .meta({
          description:
            "Include the message's content in email notifications for new messages.\n\n**Changes**: Before Zulip 5.0 (feature level 80), this setting was managed by\nthe `PATCH /settings/notifications` endpoint.\n",
          examples: [true],
        })
        .exactOptional(),
      pm_content_in_desktop_notifications: z
        .stringbool()
        .meta({
          description:
            'Include content of direct messages in desktop notifications.\n\n**Changes**: Before Zulip 5.0 (feature level 80), this setting was managed by\nthe `PATCH /settings/notifications` endpoint.\n',
          examples: [true],
        })
        .exactOptional(),
      wildcard_mentions_notify: z
        .stringbool()
        .meta({
          description:
            'Whether wildcard mentions (E.g. @**all**) should send notifications\nlike a personal mention.\n\n**Changes**: Before Zulip 5.0 (feature level 80), this setting was managed by\nthe `PATCH /settings/notifications` endpoint.\n',
          examples: [true],
        })
        .exactOptional(),
      enable_followed_topic_wildcard_mentions_notify: z
        .stringbool()
        .meta({
          description:
            'Whether wildcard mentions (e.g., @**all**) in messages sent to followed topics\nshould send notifications like a personal mention.\n\n**Changes**: New in Zulip 8.0 (feature level 189).\n',
          examples: [true],
        })
        .exactOptional(),
      desktop_icon_count_display: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        )
        .meta({
          description:
            'Unread count badge (appears in desktop sidebar and browser tab)\n\n- 1 - All unread messages\n- 2 - DMs, mentions, and followed topics\n- 3 - DMs and mentions\n- 4 - None\n\n**Changes**: In Zulip 8.0 (feature level 227), added `DMs, mentions, and followed\ntopics` option, renumbering the options to insert it in order.\n\nBefore Zulip 5.0 (feature level 80), this setting was managed by the\n`PATCH /settings/notifications` endpoint.\n',
          examples: [1],
        })
        .exactOptional(),
      realm_name_in_email_notifications_policy: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(1), z.literal(2), z.literal(3)]),
        )
        .meta({
          description:
            'Whether to [include organization name in subject of message notification\nemails](/help/email-notifications#include-organization-name-in-subject-line).\n\n- 1 - Automatic\n- 2 - Always\n- 3 - Never\n\n**Changes**: New in Zulip 7.0 (feature level 168), replacing the\nprevious `realm_name_in_notifications` boolean;\n`true` corresponded to `Always`, and `false` to `Never`.\n\nBefore Zulip 5.0 (feature level 80), the previous `realm_name_in_notifications`\nsetting was managed by the `PATCH /settings/notifications` endpoint.\n',
          examples: [1],
        })
        .exactOptional(),
      automatically_follow_topics_policy: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        )
        .meta({
          description:
            'Which [topics to follow automatically](/help/mute-a-topic).\n\n- 1 - Topics the user participates in\n- 2 - Topics the user sends a message to\n- 3 - Topics the user starts\n- 4 - Never\n\n**Changes**: New in Zulip 8.0 (feature level 214).\n',
          examples: [1],
        })
        .exactOptional(),
      automatically_unmute_topics_in_muted_streams_policy: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        )
        .meta({
          description:
            'Which [topics to unmute automatically in muted channels](/help/mute-a-topic).\n\n- 1 - Topics the user participates in\n- 2 - Topics the user sends a message to\n- 3 - Topics the user starts\n- 4 - Never\n\n**Changes**: New in Zulip 8.0 (feature level 214).\n',
          examples: [1],
        })
        .exactOptional(),
      automatically_follow_topics_where_mentioned: z
        .stringbool()
        .meta({
          description:
            'Whether the server will automatically mark the user as following\ntopics where the user is mentioned.\n\n**Changes**: New in Zulip 8.0 (feature level 235).\n',
          examples: [true],
        })
        .exactOptional(),
      resolved_topic_notice_auto_read_policy: z
        .enum(['always', 'except_followed', 'never'])
        .meta({
          description:
            'Controls whether the resolved-topic notices are marked as read.\n\n- "always" - Always mark resolved-topic notices as read.\n- "except_followed" - Mark resolved-topic notices as read in topics not followed by the user.\n- "never" - Never mark resolved-topic notices as read.\n\n**Changes**: New in Zulip 11.0 (feature level 385).\n',
          examples: ['except_followed'],
        })
        .exactOptional(),
      presence_enabled: z
        .stringbool()
        .meta({
          description:
            'Display the presence status to other users when online.\n\n**Changes**: Before Zulip 5.0 (feature level 80), this setting was managed by\nthe `PATCH /settings/notifications` endpoint.\n',
          examples: [true],
        })
        .exactOptional(),
      enter_sends: z
        .stringbool()
        .meta({
          description:
            'Whether pressing Enter in the compose box sends a message\n(or saves a message edit).\n\n**Changes**: Before Zulip 5.0 (feature level 81), this setting was managed by\nthe `POST /users/me/enter-sends` endpoint, with the same parameter format.\n',
          examples: [true],
        })
        .exactOptional(),
      send_private_typing_notifications: z
        .stringbool()
        .meta({
          description:
            'Whether [typing notifications](/help/typing-notifications) be sent when composing\ndirect messages.\n\n**Changes**: New in Zulip 5.0 (feature level 105).\n',
          examples: [true],
        })
        .exactOptional(),
      send_stream_typing_notifications: z
        .stringbool()
        .meta({
          description:
            'Whether [typing notifications](/help/typing-notifications) be sent when composing\nchannel messages.\n\n**Changes**: New in Zulip 5.0 (feature level 105).\n',
          examples: [true],
        })
        .exactOptional(),
      send_read_receipts: z
        .stringbool()
        .meta({
          description:
            "Whether other users are allowed to see whether you've\nread messages.\n\n**Changes**: New in Zulip 5.0 (feature level 105).\n",
          examples: [true],
        })
        .exactOptional(),
      allow_private_data_export: z
        .stringbool()
        .meta({
          description:
            'Whether organization administrators are allowed to\nexport your private data.\n\n**Changes**: New in Zulip 10.0 (feature level 293).\n',
          examples: [true],
        })
        .exactOptional(),
      email_address_visibility: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
        )
        .meta({
          description:
            'The [policy][permission-level] this user has selected for [which other\nusers][help-email-visibility] in this organization can see their real\nemail address.\n\n- 1 = Everyone\n- 2 = Members only\n- 3 = Administrators only\n- 4 = Nobody\n- 5 = Moderators only\n\n**Changes**: New in Zulip 7.0 (feature level 163), replacing the\nrealm-level setting.\n\n[permission-level]: /api/roles-and-permissions#permission-levels\n[help-email-visibility]: /help/configure-email-visibility\n',
          examples: [1],
        })
        .exactOptional(),
      web_navigate_to_sent_message: z
        .stringbool()
        .meta({
          description:
            "Web/desktop app setting for whether the user's view should\nautomatically go to the conversation where they sent a message.\n\n**Changes**: New in Zulip 9.0 (feature level 268). Previously,\nthis behavior was not configurable.\n",
          examples: [true],
        })
        .exactOptional(),
      web_right_click_opens_message_actions_menu: z
        .stringbool()
        .meta({
          description:
            "Web/desktop app setting for whether right-clicking on a message\nopens the message actions menu instead of the browser's context menu.\n\n**Changes**: New in Zulip 14.0 (feature level 526).\n",
          examples: [false],
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

import { t, type UnwrapSchema } from 'elysia'
import {
  DefsBotIdSchema,
  DefsChannelSchema,
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsTeamSchema,
  DefsUserIdSchema,
  ObjsBotProfileSchema,
} from '../../components/schemas'

export const ChatSchedulemessageModel = {
  chat_scheduleMessageHeaders: t.Object({ token: t.Optional(t.String()) }),
  chat_scheduleMessageBody: t.Object({
    as_user: t.Optional(
      t.BooleanString({
        description:
          'Pass true to post the message as the authed user, instead of as a bot. Defaults to false. See [chat.postMessage](chat.postMessage#authorship).',
      }),
    ),
    attachments: t.Optional(
      t.String({
        description:
          'A JSON-based array of structured attachments, presented as a URL-encoded string.',
      }),
    ),
    blocks: t.Optional(
      t.String({
        description: 'A JSON-based array of structured blocks, presented as a URL-encoded string.',
      }),
    ),
    channel: t.Optional(
      t.String({
        description:
          'Channel, private group, or DM channel to send message to. Can be an encoded ID, or a name. See [below](#channels) for more details.',
      }),
    ),
    link_names: t.Optional(
      t.BooleanString({ description: 'Find and link channel names and usernames.' }),
    ),
    parse: t.Optional(
      t.String({
        description:
          'Change how messages are treated. Defaults to `none`. See [chat.postMessage](chat.postMessage#formatting).',
      }),
    ),
    post_at: t.Optional(
      t.String({ description: 'Unix EPOCH timestamp of time in future to send the message.' }),
    ),
    reply_broadcast: t.Optional(
      t.BooleanString({
        description:
          'Used in conjunction with `thread_ts` and indicates whether reply should be made visible to everyone in the channel or conversation. Defaults to `false`.',
      }),
    ),
    text: t.Optional(
      t.String({
        description:
          'How this field works and whether it is required depends on other fields you use in your API call. [See below](#text_usage) for more detail.',
      }),
    ),
    thread_ts: t.Optional(
      t.Numeric({
        description:
          "Provide another message's `ts` value to make this message a reply. Avoid using a reply's `ts` value; use its parent instead.",
      }),
    ),
    unfurl_links: t.Optional(
      t.BooleanString({
        description: 'Pass true to enable unfurling of primarily text-based content.',
      }),
    ),
    unfurl_media: t.Optional(
      t.BooleanString({ description: 'Pass false to disable unfurling of media content.' }),
    ),
  }),
  chat_scheduleMessageResponse200: t.Object(
    {
      channel: DefsChannelSchema,
      message: t.Object(
        {
          bot_id: DefsBotIdSchema,
          bot_profile: t.Optional(ObjsBotProfileSchema),
          team: DefsTeamSchema,
          text: t.String(),
          type: t.String(),
          user: DefsUserIdSchema,
          username: t.Optional(t.String()),
        },
        { additionalProperties: false },
      ),
      ok: DefsOkTrueSchema,
      post_at: t.Integer({ maximum: 9007199254740991 }),
      scheduled_message_id: t.String({
        pattern: '^[Q][A-Z0-9]{8,}$',
        title: 'Scheduled Message ID',
      }),
    },
    {
      additionalProperties: false,
      title: 'chat.scheduleMessage success schema',
      description: 'Schema for successful response of chat.scheduleMessage method',
    },
  ),
  chat_scheduleMessageResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'invalid_time',
          'time_in_past',
          'time_too_far',
          'channel_not_found',
          'not_in_channel',
          'is_archived',
          'msg_too_long',
          'no_text',
          'restricted_action',
          'restricted_action_read_only_channel',
          'restricted_action_thread_only_channel',
          'restricted_action_non_threadable_channel',
          'too_many_attachments',
          'rate_limited',
          'not_authed',
          'invalid_auth',
          'account_inactive',
          'token_revoked',
          'no_permission',
          'org_login_required',
          'ekm_access_denied',
          'missing_scope',
          'invalid_arguments',
          'invalid_arg_name',
          'invalid_charset',
          'invalid_form_data',
          'invalid_post_type',
          'missing_post_type',
          'team_added_to_org',
          'invalid_json',
          'json_not_object',
          'request_timeout',
          'upgrade_required',
          'fatal_error',
        ],
        { default: undefined },
      ),
      ok: DefsOkFalseSchema,
    },
    {
      additionalProperties: false,
      title: 'chat.scheduleMessage error schema',
      description: 'Schema for error response chat.scheduleMessage method',
    },
  ),
} as const

export type ChatSchedulemessageModel = {
  [k in keyof typeof ChatSchedulemessageModel]: UnwrapSchema<(typeof ChatSchedulemessageModel)[k]>
}

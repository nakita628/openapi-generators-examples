import { t, type UnwrapSchema } from 'elysia'
import {
  DefsChannelSchema,
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsTsSchema,
  ObjsMessageSchema,
} from '../../components/schemas'

export const ChatPostmessageModel = {
  chat_postMessageHeaders: t.Object({ token: t.String() }),
  chat_postMessageBody: t.Object({
    as_user: t.Optional(
      t.String({
        description:
          'Pass true to post the message as the authed user, instead of as a bot. Defaults to false. See [authorship](#authorship) below.',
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
    channel: t.String({
      description:
        'Channel, private group, or IM channel to send message to. Can be an encoded ID, or a name. See [below](#channels) for more details.',
    }),
    icon_emoji: t.Optional(
      t.String({
        description:
          'Emoji to use as the icon for this message. Overrides `icon_url`. Must be used in conjunction with `as_user` set to `false`, otherwise ignored. See [authorship](#authorship) below.',
      }),
    ),
    icon_url: t.Optional(
      t.String({
        description:
          'URL to an image to use as the icon for this message. Must be used in conjunction with `as_user` set to false, otherwise ignored. See [authorship](#authorship) below.',
      }),
    ),
    link_names: t.Optional(
      t.BooleanString({ description: 'Find and link channel names and usernames.' }),
    ),
    mrkdwn: t.Optional(
      t.BooleanString({
        description: 'Disable Slack markup parsing by setting to `false`. Enabled by default.',
      }),
    ),
    parse: t.Optional(
      t.String({
        description:
          'Change how messages are treated. Defaults to `none`. See [below](#formatting).',
      }),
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
      t.String({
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
    username: t.Optional(
      t.String({
        description:
          "Set your bot's user name. Must be used in conjunction with `as_user` set to false, otherwise ignored. See [authorship](#authorship) below.",
      }),
    ),
  }),
  chat_postMessageResponse200: t.Object(
    {
      channel: DefsChannelSchema,
      message: ObjsMessageSchema,
      ok: DefsOkTrueSchema,
      ts: DefsTsSchema,
    },
    {
      additionalProperties: false,
      title: 'chat.postMessage success schema',
      description: 'Schema for successful response of chat.postMessage method',
    },
  ),
  chat_postMessageResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'channel_not_found',
          'not_in_channel',
          'is_archived',
          'msg_too_long',
          'no_text',
          'too_many_attachments',
          'rate_limited',
          'not_authed',
          'invalid_auth',
          'account_inactive',
          'invalid_arg_name',
          'invalid_array_arg',
          'invalid_charset',
          'invalid_form_data',
          'invalid_post_type',
          'missing_post_type',
        ],
        { default: undefined },
      ),
      ok: DefsOkFalseSchema,
    },
    {
      additionalProperties: false,
      title: 'chat.postMessage error schema',
      description: 'Schema for error response chat.postMessage method',
    },
  ),
} as const

export type ChatPostmessageModel = {
  [k in keyof typeof ChatPostmessageModel]: UnwrapSchema<(typeof ChatPostmessageModel)[k]>
}

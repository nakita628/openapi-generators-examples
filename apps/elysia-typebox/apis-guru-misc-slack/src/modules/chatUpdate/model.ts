import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const ChatUpdateModel = {
  chat_updateHeaders: t.Object({ token: t.String() }),
  chat_updateBody: t.Object({
    as_user: t.Optional(
      t.String({
        description:
          'Pass true to update the message as the authed user. [Bot users](/bot-users) in this context are considered authed users.',
      }),
    ),
    attachments: t.Optional(
      t.String({
        description:
          "A JSON-based array of structured attachments, presented as a URL-encoded string. This field is required when not presenting `text`. If you don't include this field, the message's previous `attachments` will be retained. To remove previous `attachments`, include an empty array for this field.",
      }),
    ),
    blocks: t.Optional(
      t.String({
        description:
          "A JSON-based array of [structured blocks](/block-kit/building), presented as a URL-encoded string. If you don't include this field, the message's previous `blocks` will be retained. To remove previous `blocks`, include an empty array for this field.",
      }),
    ),
    channel: t.String({ description: 'Channel containing the message to be updated.' }),
    link_names: t.Optional(
      t.String({
        description:
          'Find and link channel names and usernames. Defaults to `none`. If you do not specify a value for this field, the original value set for the message will be overwritten with the default, `none`.',
      }),
    ),
    parse: t.Optional(
      t.String({
        description:
          'Change how messages are treated. Defaults to `client`, unlike `chat.postMessage`. Accepts either `none` or `full`. If you do not specify a value for this field, the original value set for the message will be overwritten with the default, `client`.',
      }),
    ),
    text: t.Optional(
      t.String({
        description:
          "New text for the message, using the [default formatting rules](/reference/surfaces/formatting). It's not required when presenting `blocks` or `attachments`.",
      }),
    ),
    ts: t.String({ description: 'Timestamp of the message to be updated.' }),
  }),
  chat_updateResponse200: t.Object(
    {
      channel: t.String(),
      message: t.Object(
        {
          attachments: t.Optional(t.Array(t.Object({}))),
          blocks: t.Optional(t.Object({})),
          text: t.String(),
        },
        { title: 'Message object' },
      ),
      ok: DefsOkTrueSchema,
      text: t.String(),
      ts: t.String(),
    },
    {
      additionalProperties: false,
      title: 'chat.update success schema',
      description: 'Schema for successful response of chat.update method',
    },
  ),
  chat_updateResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'message_not_found',
          'cant_update_message',
          'channel_not_found',
          'edit_window_closed',
          'msg_too_long',
          'too_many_attachments',
          'rate_limited',
          'no_text',
          'not_authed',
          'invalid_auth',
          'account_inactive',
          'token_revoked',
          'no_permission',
          'invalid_arg_name',
          'invalid_array_arg',
          'invalid_charset',
          'invalid_form_data',
          'invalid_post_type',
          'missing_post_type',
          'request_timeout',
          'invalid_json',
          'json_not_object',
          'upgrade_required',
          'fatal_error',
          'is_inactive',
        ],
        { default: undefined },
      ),
      ok: DefsOkFalseSchema,
    },
    {
      additionalProperties: false,
      title: 'chat.update error schema',
      description: 'Schema for error response chat.update method',
    },
  ),
} as const

export type ChatUpdateModel = {
  [k in keyof typeof ChatUpdateModel]: UnwrapSchema<(typeof ChatUpdateModel)[k]>
}

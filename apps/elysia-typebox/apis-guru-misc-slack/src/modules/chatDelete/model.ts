import { t, type UnwrapSchema } from 'elysia'
import {
  DefsChannelSchema,
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsTsSchema,
} from '../../components/schemas'

export const ChatDeleteModel = {
  chat_deleteHeaders: t.Object({ token: t.Optional(t.String()) }),
  chat_deleteBody: t.Object({
    as_user: t.Optional(
      t.BooleanString({
        description:
          'Pass true to delete the message as the authed user with `chat:write:user` scope. [Bot users](/bot-users) in this context are considered authed users. If unused or false, the message will be deleted with `chat:write:bot` scope.',
      }),
    ),
    channel: t.Optional(t.String({ description: 'Channel containing the message to be deleted.' })),
    ts: t.Optional(t.Numeric({ description: 'Timestamp of the message to be deleted.' })),
  }),
  chat_deleteResponse200: t.Object(
    { channel: DefsChannelSchema, ok: DefsOkTrueSchema, ts: DefsTsSchema },
    {
      additionalProperties: false,
      title: 'chat.delete success schema',
      description: 'Schema for successful response of chat.delete method',
    },
  ),
  chat_deleteResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'message_not_found',
          'channel_not_found',
          'cant_delete_message',
          'compliance_exports_prevent_deletion',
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
      title: 'chat.delete error schema',
      description: 'Schema for error response from chat.delete method',
    },
  ),
} as const

export type ChatDeleteModel = {
  [k in keyof typeof ChatDeleteModel]: UnwrapSchema<(typeof ChatDeleteModel)[k]>
}

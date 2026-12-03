import { t, type UnwrapSchema } from 'elysia'
import {
  DefsChannelSchema,
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsTsSchema,
} from '../../components/schemas'

export const ChatMemessageModel = {
  chat_meMessageHeaders: t.Object({ token: t.Optional(t.String()) }),
  chat_meMessageBody: t.Object({
    channel: t.Optional(
      t.String({
        description:
          'Channel to send message to. Can be a public channel, private group or IM channel. Can be an encoded ID, or a name.',
      }),
    ),
    text: t.Optional(t.String({ description: 'Text of the message to send.' })),
  }),
  chat_meMessageResponse200: t.Object(
    { channel: t.Optional(DefsChannelSchema), ok: DefsOkTrueSchema, ts: t.Optional(DefsTsSchema) },
    {
      additionalProperties: false,
      title: 'chat.meMessage schema',
      description: 'Schema for successful response from chat.meMessage method',
    },
  ),
  chat_meMessageResponsedefault: t.Object(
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
          'rate_limited',
          'not_authed',
          'invalid_auth',
          'account_inactive',
          'token_revoked',
          'no_permission',
          'org_login_required',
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
      title: 'chat.meMessage error schema',
      description: 'Schema for error response from chat.meMessage method',
    },
  ),
} as const

export type ChatMemessageModel = {
  [k in keyof typeof ChatMemessageModel]: UnwrapSchema<(typeof ChatMemessageModel)[k]>
}

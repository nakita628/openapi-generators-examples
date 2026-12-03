import { t, type UnwrapSchema } from 'elysia'
import { DefsChannelSchema, DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const ChatGetpermalinkModel = {
  chat_getPermalinkQuery: t.Object({
    token: t.String(),
    channel: t.String(),
    message_ts: t.String(),
  }),
  chat_getPermalinkResponse200: t.Object(
    { channel: DefsChannelSchema, ok: DefsOkTrueSchema, permalink: t.String({ format: 'uri' }) },
    {
      additionalProperties: false,
      title: 'chat.getPermalink success schema',
      description: 'Schema for successful response chat.getPermalink',
    },
  ),
  chat_getPermalinkResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'channel_not_found',
          'message_not_found',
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
      title: 'chat.getPermalink error schema',
      description: 'Schema for error response from chat.getPermalink method',
    },
  ),
} as const

export type ChatGetpermalinkModel = {
  [k in keyof typeof ChatGetpermalinkModel]: UnwrapSchema<(typeof ChatGetpermalinkModel)[k]>
}

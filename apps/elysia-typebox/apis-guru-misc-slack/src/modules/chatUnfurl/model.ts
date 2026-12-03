import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const ChatUnfurlModel = {
  chat_unfurlHeaders: t.Object({ token: t.String() }),
  chat_unfurlBody: t.Object({
    channel: t.String({ description: 'Channel ID of the message' }),
    ts: t.String({ description: 'Timestamp of the message to add unfurl behavior to.' }),
    unfurls: t.Optional(
      t.String({
        description:
          'URL-encoded JSON map with keys set to URLs featured in the the message, pointing to their unfurl blocks or message attachments.',
      }),
    ),
    user_auth_message: t.Optional(
      t.String({
        description:
          'Provide a simply-formatted string to send as an ephemeral message to the user as invitation to authenticate further and enable full unfurling behavior',
      }),
    ),
    user_auth_required: t.Optional(
      t.BooleanString({
        description:
          'Set to `true` or `1` to indicate the user must install your Slack app to trigger unfurls for this domain',
      }),
    ),
    user_auth_url: t.Optional(
      t.String({
        description:
          'Send users to this custom URL where they will complete authentication in your app to fully trigger unfurling. Value should be properly URL-encoded.',
      }),
    ),
  }),
  chat_unfurlResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'chat.unfurl success schema',
      description: 'Schema for successful response from chat.unfurl method',
    },
  ),
  chat_unfurlResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'cannot_unfurl_url',
          'cannot_find_service',
          'missing_unfurls',
          'cannot_prompt',
          'not_authed',
          'invalid_auth',
          'account_inactive',
          'token_revoked',
          'no_permission',
          'org_login_required',
          'user_is_bot',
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
      title: 'chat.unfurl error schema',
      description: 'Schema for error response from chat.unfurl method',
    },
  ),
} as const

export type ChatUnfurlModel = {
  [k in keyof typeof ChatUnfurlModel]: UnwrapSchema<(typeof ChatUnfurlModel)[k]>
}

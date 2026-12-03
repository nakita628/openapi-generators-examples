import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const RemindersDeleteModel = {
  reminders_deleteHeaders: t.Object({ token: t.Optional(t.String()) }),
  reminders_deleteBody: t.Object({
    reminder: t.Optional(t.String({ description: 'The ID of the reminder' })),
  }),
  reminders_deleteResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'reminders.delete schema',
      description: 'Schema for successful response from reminders.delete method',
    },
  ),
  reminders_deleteResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'not_found',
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
      title: 'reminders.delete error schema',
      description: 'Schema for error response from reminders.delete method',
    },
  ),
} as const

export type RemindersDeleteModel = {
  [k in keyof typeof RemindersDeleteModel]: UnwrapSchema<(typeof RemindersDeleteModel)[k]>
}

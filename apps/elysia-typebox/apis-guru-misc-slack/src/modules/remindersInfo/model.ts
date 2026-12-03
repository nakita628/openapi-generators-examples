import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsReminderSchema } from '../../components/schemas'

export const RemindersInfoModel = {
  reminders_infoQuery: t.Object({
    token: t.Optional(t.String()),
    reminder: t.Optional(t.String()),
  }),
  reminders_infoResponse200: t.Object(
    { ok: DefsOkTrueSchema, reminder: ObjsReminderSchema },
    {
      additionalProperties: false,
      title: 'reminders.info schema',
      description: 'Schema for successful response from reminders.info method',
    },
  ),
  reminders_infoResponsedefault: t.Object(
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
      title: 'reminders.info error schema',
      description: 'Schema for error response from reminders.info method',
    },
  ),
} as const

export type RemindersInfoModel = {
  [k in keyof typeof RemindersInfoModel]: UnwrapSchema<(typeof RemindersInfoModel)[k]>
}

import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsReminderSchema } from '../../components/schemas'

export const RemindersAddModel = {
  reminders_addHeaders: t.Object({ token: t.String() }),
  reminders_addBody: t.Object({
    text: t.String({ description: 'The content of the reminder' }),
    time: t.String({
      description:
        'When this reminder should happen: the Unix timestamp (up to five years from now), the number of seconds until the reminder (if within 24 hours), or a natural language description (Ex. "in 15 minutes," or "every Thursday")',
    }),
    user: t.Optional(
      t.String({
        description:
          'The user who will receive the reminder. If no user is specified, the reminder will go to user who created it.',
      }),
    ),
  }),
  reminders_addResponse200: t.Object(
    { ok: DefsOkTrueSchema, reminder: ObjsReminderSchema },
    {
      additionalProperties: false,
      title: 'reminders.add schema',
      description: 'Schema for successful response from reminders.add method',
    },
  ),
  reminders_addResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'cannot_parse',
          'user_not_found',
          'cannot_add_bot',
          'cannot_add_slackbot',
          'cannot_add_others',
          'cannot_add_others_recurring',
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
      title: 'reminders.add error schema',
      description: 'Schema for error response from reminders.add method',
    },
  ),
} as const

export type RemindersAddModel = {
  [k in keyof typeof RemindersAddModel]: UnwrapSchema<(typeof RemindersAddModel)[k]>
}

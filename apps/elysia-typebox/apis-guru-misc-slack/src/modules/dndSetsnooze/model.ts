import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const DndSetsnoozeModel = {
  dnd_setSnoozeBody: t.Object({
    num_minutes: t.String({ description: 'Number of minutes, from now, to snooze until.' }),
    token: t.String({ description: 'Authentication token. Requires scope: `dnd:write`' }),
  }),
  dnd_setSnoozeResponse200: t.Object(
    {
      ok: DefsOkTrueSchema,
      snooze_enabled: t.Boolean(),
      snooze_endtime: t.Integer({ maximum: 9007199254740991 }),
      snooze_remaining: t.Integer({ maximum: 9007199254740991 }),
    },
    {
      additionalProperties: false,
      title: 'dnd.setSnooze schema',
      description: 'Schema for successful response from dnd.setSnooze method',
    },
  ),
  dnd_setSnoozeResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'missing_duration',
          'snooze_failed',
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
          'too_long',
          'fatal_error',
        ],
        { default: undefined },
      ),
      ok: DefsOkFalseSchema,
    },
    {
      additionalProperties: false,
      title: 'dnd.setSnooze error schema',
      description: 'Schema for error response from dnd.setSnooze method',
    },
  ),
} as const

export type DndSetsnoozeModel = {
  [k in keyof typeof DndSetsnoozeModel]: UnwrapSchema<(typeof DndSetsnoozeModel)[k]>
}

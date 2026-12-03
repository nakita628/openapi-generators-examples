import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const DndEndsnoozeModel = {
  dnd_endSnoozeHeaders: t.Object({ token: t.String() }),
  dnd_endSnoozeResponse200: t.Object(
    {
      dnd_enabled: t.Boolean(),
      next_dnd_end_ts: t.Integer({ maximum: 9007199254740991 }),
      next_dnd_start_ts: t.Integer({ maximum: 9007199254740991 }),
      ok: DefsOkTrueSchema,
      snooze_enabled: t.Boolean(),
    },
    {
      additionalProperties: false,
      title: 'dnd.endSnooze schema',
      description: 'Schema for successful response from dnd.endSnooze method',
    },
  ),
  dnd_endSnoozeResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'snooze_not_active',
          'snooze_end_failed',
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
      title: 'dnd.endSnooze error schema',
      description: 'Schema for error response from dnd.endSnooze method',
    },
  ),
} as const

export type DndEndsnoozeModel = {
  [k in keyof typeof DndEndsnoozeModel]: UnwrapSchema<(typeof DndEndsnoozeModel)[k]>
}

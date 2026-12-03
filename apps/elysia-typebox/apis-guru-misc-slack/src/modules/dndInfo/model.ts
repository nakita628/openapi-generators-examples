import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const DndInfoModel = {
  dnd_infoQuery: t.Object({ token: t.Optional(t.String()), user: t.Optional(t.String()) }),
  dnd_infoResponse200: t.Object(
    {
      dnd_enabled: t.Boolean(),
      next_dnd_end_ts: t.Integer({ maximum: 9007199254740991 }),
      next_dnd_start_ts: t.Integer({ maximum: 9007199254740991 }),
      ok: DefsOkTrueSchema,
      snooze_enabled: t.Optional(t.Boolean()),
      snooze_endtime: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      snooze_remaining: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    },
    {
      additionalProperties: false,
      title: 'dnd.info schema',
      description: 'Schema for successful response from dnd.info method',
    },
  ),
  dnd_infoResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'user_not_found',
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
      title: 'dnd.info error schema',
      description: 'Schema for error response from dnd.info method',
    },
  ),
} as const

export type DndInfoModel = {
  [k in keyof typeof DndInfoModel]: UnwrapSchema<(typeof DndInfoModel)[k]>
}

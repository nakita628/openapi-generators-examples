import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const DndEnddndModel = {
  dnd_endDndHeaders: t.Object({ token: t.String() }),
  dnd_endDndResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'dnd.endDnd schema',
      description: 'Schema for successful response from dnd.endDnd method',
    },
  ),
  dnd_endDndResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'unknown_error',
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
      title: 'dnd.endDnd error schema',
      description: 'Schema for error response from dnd.endDnd method',
    },
  ),
} as const

export type DndEnddndModel = {
  [k in keyof typeof DndEnddndModel]: UnwrapSchema<(typeof DndEnddndModel)[k]>
}

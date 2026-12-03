import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const DialogOpenModel = {
  dialog_openQuery: t.Object({ dialog: t.String(), trigger_id: t.String() }),
  dialog_openHeaders: t.Object({ token: t.String() }),
  dialog_openResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'dialog.open schema',
      description: 'Schema for successful response from dialog.open method',
    },
  ),
  dialog_openResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'validation_errors',
          'missing_trigger',
          'missing_dialog',
          'trigger_exchanged',
          'trigger_expired',
          'invalid_trigger',
          'app_missing_action_url',
          'cannot_create_dialog',
          'failed_sending_dialog',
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
      title: 'dialog.open error schema',
      description: 'Schema for error response from dialog.open method',
    },
  ),
} as const

export type DialogOpenModel = {
  [k in keyof typeof DialogOpenModel]: UnwrapSchema<(typeof DialogOpenModel)[k]>
}

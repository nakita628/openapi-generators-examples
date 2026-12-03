import { t, type UnwrapSchema } from 'elysia'
import { MFAMethodSchema, SessionInfoSchema } from '../../components/schemas'

export const AuthModel = {
  verify_email_verify_emailParams: t.Object({ code: t.String() }),
  fetch_all_fetch_allResponse200: t.Array(SessionInfoSchema),
  revoke_all_revoke_allQuery: t.Object({
    revoke_self: t.Optional(
      t
        .Transform(t.Union([t.Literal('null'), t.Union([t.Boolean(), t.Null()])]))
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  revoke_revokeParams: t.Object({ id: t.String() }),
  edit_editParams: t.Object({ id: t.String() }),
  fetch_recovery_fetch_recoveryResponse200: t.Array(t.String()),
  generate_recovery_generate_recoveryResponse200: t.Array(t.String()),
  get_mfa_methods_get_mfa_methodsResponse200: t.Array(MFAMethodSchema),
} as const

export type AuthModel = { [k in keyof typeof AuthModel]: UnwrapSchema<(typeof AuthModel)[k]> }

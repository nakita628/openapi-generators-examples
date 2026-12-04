import { t, type UnwrapSchema } from 'elysia'
import { RecoveryCodeSchema, TOTPConfigSchema } from '../../components/schemas'

export const AdminModel = {
  get_admin_recovery_codesResponse200: t.Array(RecoveryCodeSchema),
  generate_admin_recovery_codesResponse200: t.Array(t.String()),
  get_admin_totp_configsResponse200: t.Array(TOTPConfigSchema),
  generate_admin_totp_secretBody: t.Object({
    config_name: t.Optional(
      t.String({ description: 'name of the configuration to use to generate the secret' }),
    ),
  }),
  generate_admin_totp_secretResponse200: t.Object({
    config_name: t.Optional(t.String()),
    issuer: t.Optional(t.String()),
    secret: t.Optional(t.String()),
    url: t.Optional(t.String()),
    qr_code: t.Optional(t.String({ format: 'byte', description: 'QR code png encoded as BASE64' })),
  }),
  validate_admin_totp_secretBody: t.Object({
    config_name: t.Optional(
      t.String({ description: 'name of the configuration to use to validate the passcode' }),
    ),
    passcode: t.Optional(t.String({ description: 'passcode to validate' })),
    secret: t.Optional(t.String({ description: 'secret to use to validate the passcode' })),
  }),
} as const

export type AdminModel = { [k in keyof typeof AdminModel]: UnwrapSchema<(typeof AdminModel)[k]> }

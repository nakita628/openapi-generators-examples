import { t, type UnwrapSchema } from 'elysia'

export const AuthModel = {
  loginTotpSetupBody: t.Object({ email: t.String(), password: t.String() }),
  loginTotpSetupResponse200: t.Object({ secret: t.String(), otpauth_url: t.String() }),
  loginTotpEnableBody: t.Object({ email: t.String(), password: t.String(), code: t.String() }),
  loginTotpEnableResponse200: t.Object({ recovery_codes: t.Array(t.String()) }),
  isSmtpConfiguredResponse200: t.Boolean(),
  isPasswordLoginDisabledResponse200: t.Boolean(),
  requestPasswordResetBody: t.Object({ email: t.String({ format: 'email' }) }),
  consumeLoginLinkParams: t.Object({ token: t.String() }),
  consumeLoginLinkQuery: t.Object({ rd: t.Optional(t.String()) }),
  resetPasswordBody: t.Object({ token: t.String(), new_password: t.String() }),
} as const

export type AuthModel = { [k in keyof typeof AuthModel]: UnwrapSchema<(typeof AuthModel)[k]> }

import { t, type UnwrapSchema } from 'elysia'

export const AuthenticationModel = {
  auth_appkey_putQuery: t.Object({ app_key: t.String() }),
  auth_appkey_postQuery: t.Object({
    username: t.String(),
    password: t.String(),
    supportsYubikey: t.Boolean(),
  }),
  auth_appkey_patchQuery: t.Object({ app_key: t.String(), comments: t.Optional(t.String()) }),
  auth_authkey_getQuery: t.Object({
    username: t.String(),
    password: t.String(),
    otp: t.Optional(t.String()),
    deviceName: t.Optional(t.String()),
    identifierForVendor: t.Optional(t.String()),
  }),
  auth_authkey_putQuery: t.Object({ auth_key: t.String() }),
  auth_authkey_postQuery: t.Object({
    username: t.String(),
    password: t.String(),
    otp: t.Optional(t.String()),
  }),
  auth_authkey_patchQuery: t.Object({ auth_key: t.String(), comments: t.Optional(t.String()) }),
  auth_verifyotp_getQuery: t.Object({ otp: t.String() }),
} as const

export type AuthenticationModel = {
  [k in keyof typeof AuthenticationModel]: UnwrapSchema<(typeof AuthenticationModel)[k]>
}

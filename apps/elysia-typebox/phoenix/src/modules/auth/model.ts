import { t, type UnwrapSchema } from 'elysia'

export const AuthModel = {
  _login_auth_login_postResponse200: t.Unknown(),
  _logout_auth_logout_getResponse200: t.Unknown(),
  _refresh_tokens_auth_refresh_postResponse200: t.Unknown(),
  _initiate_password_reset_auth_password_reset_email_postResponse200: t.Unknown(),
  _reset_password_auth_password_reset_postResponse200: t.Unknown(),
  _ldap_login_auth_ldap_login_postResponse200: t.Unknown(),
} as const

export type AuthModel = { [k in keyof typeof AuthModel]: UnwrapSchema<(typeof AuthModel)[k]> }

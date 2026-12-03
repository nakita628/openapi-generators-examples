import { t, type UnwrapSchema } from 'elysia'

export const AuthModel = {
  first_time_login_auth_first_time_login_getResponse200: t.Unknown(),
  auth_auth_getResponse202: t.Unknown(),
} as const

export type AuthModel = { [k in keyof typeof AuthModel]: UnwrapSchema<(typeof AuthModel)[k]> }

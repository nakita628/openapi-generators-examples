import { t, type UnwrapSchema } from 'elysia'

export const LoginModel = { login_login_postResponse200: t.Unknown() } as const

export type LoginModel = { [k in keyof typeof LoginModel]: UnwrapSchema<(typeof LoginModel)[k]> }

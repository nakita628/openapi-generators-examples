import { t, type UnwrapSchema } from 'elysia'

export const LogoutModel = { logout_logout_getResponse200: t.Unknown() } as const

export type LogoutModel = { [k in keyof typeof LogoutModel]: UnwrapSchema<(typeof LogoutModel)[k]> }

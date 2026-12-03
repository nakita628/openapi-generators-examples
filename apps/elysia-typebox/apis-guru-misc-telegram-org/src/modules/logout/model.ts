import { t, type UnwrapSchema } from 'elysia'

export const LogoutModel = {
  postLogOutResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Boolean({ default: true }),
  }),
} as const

export type LogoutModel = { [k in keyof typeof LogoutModel]: UnwrapSchema<(typeof LogoutModel)[k]> }

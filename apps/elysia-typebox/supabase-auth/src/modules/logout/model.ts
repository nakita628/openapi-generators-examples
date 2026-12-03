import { t, type UnwrapSchema } from 'elysia'

export const LogoutModel = {
  postLogoutQuery: t.Object({
    scope: t.Optional(t.UnionEnum(['global', 'local', 'others'], { default: undefined })),
  }),
} as const

export type LogoutModel = { [k in keyof typeof LogoutModel]: UnwrapSchema<(typeof LogoutModel)[k]> }

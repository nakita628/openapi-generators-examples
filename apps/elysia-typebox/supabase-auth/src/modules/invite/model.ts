import { t, type UnwrapSchema } from 'elysia'

export const InviteModel = {
  postInviteBody: t.Object({ email: t.String(), data: t.Optional(t.Object({})) }),
} as const

export type InviteModel = { [k in keyof typeof InviteModel]: UnwrapSchema<(typeof InviteModel)[k]> }

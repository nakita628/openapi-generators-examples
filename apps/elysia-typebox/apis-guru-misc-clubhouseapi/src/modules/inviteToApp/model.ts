import { t, type UnwrapSchema } from 'elysia'

export const InviteToAppModel = { postInvite_to_appBody: t.Object({}) } as const

export type InviteToAppModel = {
  [k in keyof typeof InviteToAppModel]: UnwrapSchema<(typeof InviteToAppModel)[k]>
}

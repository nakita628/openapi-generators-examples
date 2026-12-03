import { t, type UnwrapSchema } from 'elysia'

export const InviteFromWaitlistModel = { postInvite_from_waitlistBody: t.Object({}) } as const

export type InviteFromWaitlistModel = {
  [k in keyof typeof InviteFromWaitlistModel]: UnwrapSchema<(typeof InviteFromWaitlistModel)[k]>
}

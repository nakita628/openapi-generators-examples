import { t, type UnwrapSchema } from 'elysia'

export const UserBadgesJsonModel = {
  grantUserBadgeBody: t.Union([t.Unknown(), t.Unknown()]),
} as const

export type UserBadgesJsonModel = {
  [k in keyof typeof UserBadgesJsonModel]: UnwrapSchema<(typeof UserBadgesJsonModel)[k]>
}

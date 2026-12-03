import { t, type UnwrapSchema } from 'elysia'

export const UserRateLimitModel = {
  getUserRateLimitsQuery: t.Object({
    api_context: t.Optional(t.String()),
    api_name: t.Optional(t.String()),
  }),
} as const

export type UserRateLimitModel = {
  [k in keyof typeof UserRateLimitModel]: UnwrapSchema<(typeof UserRateLimitModel)[k]>
}

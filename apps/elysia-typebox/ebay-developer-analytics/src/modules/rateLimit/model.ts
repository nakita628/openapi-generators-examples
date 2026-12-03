import { t, type UnwrapSchema } from 'elysia'

export const RateLimitModel = {
  getRateLimitsQuery: t.Object({
    api_context: t.Optional(t.String()),
    api_name: t.Optional(t.String()),
  }),
} as const

export type RateLimitModel = {
  [k in keyof typeof RateLimitModel]: UnwrapSchema<(typeof RateLimitModel)[k]>
}

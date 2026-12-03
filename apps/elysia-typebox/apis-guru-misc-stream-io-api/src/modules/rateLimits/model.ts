import { t, type UnwrapSchema } from 'elysia'

export const RateLimitsModel = {
  GetRateLimitsQuery: t.Object({
    server_side: t.Optional(
      t.Boolean({
        title: 'Server-side',
        description: 'Whether to include server-side platform limits or not',
        writeOnly: true,
      }),
    ),
    android: t.Optional(
      t.Boolean({
        title: 'Android',
        description: 'Whether to include Android platform limits or not',
        writeOnly: true,
      }),
    ),
    ios: t.Optional(
      t.Boolean({
        title: 'iOS',
        description: 'Whether to include iOS platform limits or not',
        writeOnly: true,
      }),
    ),
    web: t.Optional(
      t.Boolean({
        title: 'Web',
        description: 'Whether to include web platform limits or not',
        writeOnly: true,
      }),
    ),
    endpoints: t.Optional(
      t.String({
        title: 'Endpoints',
        description: 'Specific endpoints to show limits for, as a comma-separated list of values',
        writeOnly: true,
      }),
    ),
  }),
} as const

export type RateLimitsModel = {
  [k in keyof typeof RateLimitsModel]: UnwrapSchema<(typeof RateLimitsModel)[k]>
}

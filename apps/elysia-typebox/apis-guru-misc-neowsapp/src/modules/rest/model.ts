import { t, type UnwrapSchema } from 'elysia'

export const RestModel = {
  retrieveNearEarthObjectFeedQuery: t.Object({
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    detailed: t.Optional(t.Boolean()),
  }),
  retrieveNEOFeedTodayQuery: t.Object({ detailed: t.Optional(t.Boolean()) }),
  browseNearEarthObjectsQuery: t.Object({
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
  }),
  retrieveSentryRiskDataQuery: t.Object({
    is_active: t.Optional(t.Boolean({ default: true })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  retrieveSentryRiskDataByIdParams: t.Object({ asteroid_id: t.String() }),
  retrieveNearEarthObjectByIdParams: t.Object({ asteroid_id: t.String() }),
} as const

export type RestModel = { [k in keyof typeof RestModel]: UnwrapSchema<(typeof RestModel)[k]> }

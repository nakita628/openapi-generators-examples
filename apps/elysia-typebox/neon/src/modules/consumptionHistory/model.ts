import { t, type UnwrapSchema } from 'elysia'
import {
  ConsumptionHistoryPerProjectResponseSchema,
  PaginationResponseSchema,
} from '../../components/schemas'

export const ConsumptionHistoryModel = {
  getConsumptionHistoryPerAccountQuery: t.Object({
    from: t.Date(),
    to: t.Date(),
    granularity: t.UnionEnum(['hourly', 'daily', 'monthly'], { default: undefined }),
    org_id: t.Optional(t.String({ pattern: '^[a-z0-9-]{1,60}$' })),
    include_v1_metrics: t.Optional(t.Boolean()),
  }),
  getConsumptionHistoryPerProjectQuery: t.Object({
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 10 })),
    project_ids: t.Optional(
      t.Array(t.String({ pattern: '^([a-z0-9-]{1,60}(,[a-z0-9-]{1,60}){0,99})?$' }), {
        minItems: 0,
        maxItems: 100,
      }),
    ),
    from: t.Date(),
    to: t.Date(),
    granularity: t.UnionEnum(['hourly', 'daily', 'monthly'], { default: undefined }),
    org_id: t.Optional(t.String({ pattern: '^[a-z0-9-]{1,60}$' })),
    include_v1_metrics: t.Optional(t.Boolean()),
  }),
  getConsumptionHistoryPerProjectResponse200: t.Intersect([
    ConsumptionHistoryPerProjectResponseSchema,
    PaginationResponseSchema,
  ]),
} as const

export type ConsumptionHistoryModel = {
  [k in keyof typeof ConsumptionHistoryModel]: UnwrapSchema<(typeof ConsumptionHistoryModel)[k]>
}

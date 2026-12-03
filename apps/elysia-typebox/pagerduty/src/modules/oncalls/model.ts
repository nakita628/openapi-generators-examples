import { t, type UnwrapSchema } from 'elysia'
import { OncallSchema, PaginationSchema } from '../../components/schemas'

export const OncallsModel = {
  listOnCallsQuery: t.Object({
    time_zone: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Boolean({ default: false })),
    'include[]': t.Optional(
      t.UnionEnum(['escalation_policies', 'users', 'schedules'], { default: undefined }),
    ),
    'user_ids[]': t.Optional(t.Array(t.String(), { uniqueItems: true })),
    'escalation_policy_ids[]': t.Optional(t.Array(t.String(), { uniqueItems: true })),
    'schedule_ids[]': t.Optional(t.Array(t.String(), { uniqueItems: true })),
    since: t.Optional(t.Date()),
    until: t.Optional(t.Date()),
    earliest: t.Optional(t.Boolean()),
  }),
  listOnCallsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listOnCallsResponse200: t.Intersect([
    PaginationSchema,
    t.Object({ oncalls: t.Array(OncallSchema) }),
  ]),
  listOnCallsResponse400: t.Unknown(),
  listOnCallsResponse401: t.Unknown(),
  listOnCallsResponse403: t.Unknown(),
  listOnCallsResponse429: t.Unknown(),
} as const

export type OncallsModel = {
  [k in keyof typeof OncallsModel]: UnwrapSchema<(typeof OncallsModel)[k]>
}

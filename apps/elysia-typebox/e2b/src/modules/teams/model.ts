import { t, type UnwrapSchema } from 'elysia'
import { TeamMetricSchema } from '../../components/schemas'

export const TeamsModel = {
  getTeamsByTeamIDMetricsParams: t.Object({ teamID: t.String() }),
  getTeamsByTeamIDMetricsQuery: t.Object({
    start: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    end: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Unix timestamp for the end of the interval, in seconds, for which the metrics',
      }),
    ),
  }),
  getTeamsByTeamIDMetricsResponse200: t.Array(TeamMetricSchema),
  getTeamsByTeamIDMetricsMaxParams: t.Object({ teamID: t.String() }),
  getTeamsByTeamIDMetricsMaxQuery: t.Object({
    start: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    end: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Unix timestamp for the end of the interval, in seconds, for which the metrics',
      }),
    ),
    metric: t.UnionEnum(['concurrent_sandboxes', 'sandbox_start_rate'], { default: undefined }),
  }),
} as const

export type TeamsModel = { [k in keyof typeof TeamsModel]: UnwrapSchema<(typeof TeamsModel)[k]> }

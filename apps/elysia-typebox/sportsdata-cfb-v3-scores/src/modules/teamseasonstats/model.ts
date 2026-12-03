import { t, type UnwrapSchema } from 'elysia'
import { TeamSeasonSchema } from '../../components/schemas'

export const TeamseasonstatsModel = {
  TeamSeasonStatsStandingsParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
  }),
  TeamSeasonStatsStandingsResponse200: t.Array(TeamSeasonSchema),
} as const

export type TeamseasonstatsModel = {
  [k in keyof typeof TeamseasonstatsModel]: UnwrapSchema<(typeof TeamseasonstatsModel)[k]>
}

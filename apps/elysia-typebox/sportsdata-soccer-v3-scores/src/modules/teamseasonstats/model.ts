import { t, type UnwrapSchema } from 'elysia'
import { TeamSeasonSchema } from '../../components/schemas'

export const TeamseasonstatsModel = {
  TeamSeasonStatsParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
    roundid: t.String(),
  }),
  TeamSeasonStatsResponse200: t.Array(TeamSeasonSchema),
} as const

export type TeamseasonstatsModel = {
  [k in keyof typeof TeamseasonstatsModel]: UnwrapSchema<(typeof TeamseasonstatsModel)[k]>
}

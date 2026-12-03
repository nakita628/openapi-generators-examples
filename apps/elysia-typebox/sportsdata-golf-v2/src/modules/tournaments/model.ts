import { t, type UnwrapSchema } from 'elysia'
import { TournamentSchema } from '../../components/schemas'

export const TournamentsModel = {
  ScheduleParams: t.Object({ format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }) }),
  ScheduleResponse200: t.Array(TournamentSchema),
  ScheduleBySeasonParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
  }),
  ScheduleBySeasonResponse200: t.Array(TournamentSchema),
} as const

export type TournamentsModel = {
  [k in keyof typeof TournamentsModel]: UnwrapSchema<(typeof TournamentsModel)[k]>
}

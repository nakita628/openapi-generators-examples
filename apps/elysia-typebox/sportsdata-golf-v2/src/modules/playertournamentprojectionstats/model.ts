import { t, type UnwrapSchema } from 'elysia'
import { PlayerTournamentProjectionSchema } from '../../components/schemas'

export const PlayertournamentprojectionstatsModel = {
  PlayerTournamentProjectedStatsWDraftkingsSalariesParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    tournamentid: t.String(),
  }),
  PlayerTournamentProjectedStatsWDraftkingsSalariesResponse200: t.Array(
    PlayerTournamentProjectionSchema,
  ),
} as const

export type PlayertournamentprojectionstatsModel = {
  [k in keyof typeof PlayertournamentprojectionstatsModel]: UnwrapSchema<
    (typeof PlayertournamentprojectionstatsModel)[k]
  >
}

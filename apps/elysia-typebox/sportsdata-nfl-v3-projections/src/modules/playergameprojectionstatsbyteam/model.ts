import { t, type UnwrapSchema } from 'elysia'
import { PlayerGameProjectionSchema } from '../../components/schemas'

export const PlayergameprojectionstatsbyteamModel = {
  ProjectedPlayerGameStatsByTeamWInjuriesLineupsDfsSalariesParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    week: t.String(),
    team: t.String(),
  }),
  ProjectedPlayerGameStatsByTeamWInjuriesLineupsDfsSalariesResponse200: t.Array(
    PlayerGameProjectionSchema,
  ),
} as const

export type PlayergameprojectionstatsbyteamModel = {
  [k in keyof typeof PlayergameprojectionstatsbyteamModel]: UnwrapSchema<
    (typeof PlayergameprojectionstatsbyteamModel)[k]
  >
}

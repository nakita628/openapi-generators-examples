import { t, type UnwrapSchema } from 'elysia'
import { PlayerGameProjectionSchema } from '../../components/schemas'

export const IdpplayergameprojectionstatsbyteamModel = {
  IdpProjectedPlayerGameStatsByTeamWInjuriesLineupsDfsSalariesParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    week: t.String(),
    team: t.String(),
  }),
  IdpProjectedPlayerGameStatsByTeamWInjuriesLineupsDfsSalariesResponse200: t.Array(
    PlayerGameProjectionSchema,
  ),
} as const

export type IdpplayergameprojectionstatsbyteamModel = {
  [k in keyof typeof IdpplayergameprojectionstatsbyteamModel]: UnwrapSchema<
    (typeof IdpplayergameprojectionstatsbyteamModel)[k]
  >
}

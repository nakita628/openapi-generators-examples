import { t, type UnwrapSchema } from 'elysia'
import { PlayerSeasonSchema } from '../../components/schemas'

export const PlayerseasonstatssplitbyteamModel = {
  PlayerSeasonStatsSplitByTeamParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
  }),
  PlayerSeasonStatsSplitByTeamResponse200: t.Array(PlayerSeasonSchema),
} as const

export type PlayerseasonstatssplitbyteamModel = {
  [k in keyof typeof PlayerseasonstatssplitbyteamModel]: UnwrapSchema<
    (typeof PlayerseasonstatssplitbyteamModel)[k]
  >
}

import { t, type UnwrapSchema } from 'elysia'

export const PlayerseasonprojectionstatsbyplayerModel = {
  ProjectedPlayerSeasonStatsByPlayerParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    playerid: t.String(),
  }),
} as const

export type PlayerseasonprojectionstatsbyplayerModel = {
  [k in keyof typeof PlayerseasonprojectionstatsbyplayerModel]: UnwrapSchema<
    (typeof PlayerseasonprojectionstatsbyplayerModel)[k]
  >
}

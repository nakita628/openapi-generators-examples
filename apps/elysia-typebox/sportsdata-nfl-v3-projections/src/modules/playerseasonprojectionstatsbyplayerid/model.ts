import { t, type UnwrapSchema } from 'elysia'

export const PlayerseasonprojectionstatsbyplayeridModel = {
  ProjectedPlayerSeasonStatsByPlayerWAdpParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    playerid: t.String(),
  }),
} as const

export type PlayerseasonprojectionstatsbyplayeridModel = {
  [k in keyof typeof PlayerseasonprojectionstatsbyplayeridModel]: UnwrapSchema<
    (typeof PlayerseasonprojectionstatsbyplayeridModel)[k]
  >
}

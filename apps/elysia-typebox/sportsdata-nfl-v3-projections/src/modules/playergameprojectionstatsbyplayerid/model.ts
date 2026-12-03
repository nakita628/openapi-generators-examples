import { t, type UnwrapSchema } from 'elysia'

export const PlayergameprojectionstatsbyplayeridModel = {
  ProjectedPlayerGameStatsByPlayerWInjuriesLineupsDfsSalariesParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    week: t.String(),
    playerid: t.String(),
  }),
} as const

export type PlayergameprojectionstatsbyplayeridModel = {
  [k in keyof typeof PlayergameprojectionstatsbyplayeridModel]: UnwrapSchema<
    (typeof PlayergameprojectionstatsbyplayeridModel)[k]
  >
}

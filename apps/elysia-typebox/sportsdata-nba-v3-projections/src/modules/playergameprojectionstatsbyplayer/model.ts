import { t, type UnwrapSchema } from 'elysia'

export const PlayergameprojectionstatsbyplayerModel = {
  ProjectedPlayerGameStatsByPlayerWInjuriesDfsSalariesParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    date: t.String(),
    playerid: t.String(),
  }),
} as const

export type PlayergameprojectionstatsbyplayerModel = {
  [k in keyof typeof PlayergameprojectionstatsbyplayerModel]: UnwrapSchema<
    (typeof PlayergameprojectionstatsbyplayerModel)[k]
  >
}

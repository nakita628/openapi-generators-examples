import { t, type UnwrapSchema } from 'elysia'
import { PlayerGameProjectionSchema } from '../../components/schemas'

export const PlayergameprojectionstatsbycompetitionModel = {
  ProjectedPlayerGameStatsByCompetitionWDfsSalariesParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
    competition: t.String(),
    date: t.String(),
  }),
  ProjectedPlayerGameStatsByCompetitionWDfsSalariesResponse200: t.Array(PlayerGameProjectionSchema),
} as const

export type PlayergameprojectionstatsbycompetitionModel = {
  [k in keyof typeof PlayergameprojectionstatsbycompetitionModel]: UnwrapSchema<
    (typeof PlayergameprojectionstatsbycompetitionModel)[k]
  >
}

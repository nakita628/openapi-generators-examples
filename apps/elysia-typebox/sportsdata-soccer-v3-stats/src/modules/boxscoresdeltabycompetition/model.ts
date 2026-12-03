import { t, type UnwrapSchema } from 'elysia'
import { BoxScoreSchema } from '../../components/schemas'

export const BoxscoresdeltabycompetitionModel = {
  BoxScoresDeltaByDateByCompetitionParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
    competition: t.String(),
    date: t.String(),
    minutes: t.String(),
  }),
  BoxScoresDeltaByDateByCompetitionResponse200: t.Array(BoxScoreSchema),
} as const

export type BoxscoresdeltabycompetitionModel = {
  [k in keyof typeof BoxscoresdeltabycompetitionModel]: UnwrapSchema<
    (typeof BoxscoresdeltabycompetitionModel)[k]
  >
}

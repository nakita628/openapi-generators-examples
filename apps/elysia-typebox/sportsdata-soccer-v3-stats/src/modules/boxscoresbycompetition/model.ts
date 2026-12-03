import { t, type UnwrapSchema } from 'elysia'
import { BoxScoreSchema } from '../../components/schemas'

export const BoxscoresbycompetitionModel = {
  BoxScoresByDateByCompetitionParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
    competition: t.String(),
    date: t.String(),
  }),
  BoxScoresByDateByCompetitionResponse200: t.Array(BoxScoreSchema),
} as const

export type BoxscoresbycompetitionModel = {
  [k in keyof typeof BoxscoresbycompetitionModel]: UnwrapSchema<
    (typeof BoxscoresbycompetitionModel)[k]
  >
}

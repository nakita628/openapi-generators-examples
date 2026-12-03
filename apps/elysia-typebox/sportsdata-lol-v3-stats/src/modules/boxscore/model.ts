import { t, type UnwrapSchema } from 'elysia'
import { BoxScoreSchema } from '../../components/schemas'

export const BoxscoreModel = {
  BoxScoreParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
    gameid: t.String(),
  }),
  BoxScoreResponse200: t.Array(BoxScoreSchema),
} as const

export type BoxscoreModel = {
  [k in keyof typeof BoxscoreModel]: UnwrapSchema<(typeof BoxscoreModel)[k]>
}

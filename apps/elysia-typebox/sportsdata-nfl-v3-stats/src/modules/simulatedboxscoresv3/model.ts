import { t, type UnwrapSchema } from 'elysia'
import { BoxScoreV3Schema } from '../../components/schemas'

export const Simulatedboxscoresv3Model = {
  BoxScoresVSimulationParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    numberofplays: t.String(),
  }),
  BoxScoresVSimulationResponse200: t.Array(BoxScoreV3Schema),
} as const

export type Simulatedboxscoresv3Model = {
  [k in keyof typeof Simulatedboxscoresv3Model]: UnwrapSchema<(typeof Simulatedboxscoresv3Model)[k]>
}

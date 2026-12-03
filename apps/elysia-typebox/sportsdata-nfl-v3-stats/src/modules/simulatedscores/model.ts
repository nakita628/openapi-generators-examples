import { t, type UnwrapSchema } from 'elysia'
import { ScoreSchema } from '../../components/schemas'

export const SimulatedscoresModel = {
  ScoresByWeekSimulationParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    numberofplays: t.String(),
  }),
  ScoresByWeekSimulationResponse200: t.Array(ScoreSchema),
} as const

export type SimulatedscoresModel = {
  [k in keyof typeof SimulatedscoresModel]: UnwrapSchema<(typeof SimulatedscoresModel)[k]>
}

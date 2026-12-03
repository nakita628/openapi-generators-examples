import { t, type UnwrapSchema } from 'elysia'
import { CardResumeSchema } from '../../components/schemas'

export const RegulationMarksModel = {
  getRegulationMarksResponse200: t.Array(t.String()),
  getRegulationMarksByRegulationMarkParams: t.Object({ 'regulation-mark': t.String() }),
  getRegulationMarksByRegulationMarkResponse200: t.Array(CardResumeSchema),
} as const

export type RegulationMarksModel = {
  [k in keyof typeof RegulationMarksModel]: UnwrapSchema<(typeof RegulationMarksModel)[k]>
}

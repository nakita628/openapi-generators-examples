import { t, type UnwrapSchema } from 'elysia'
import { CardResumeSchema } from '../../components/schemas'

export const StagesModel = {
  getStagesResponse200: t.Array(t.String()),
  getStagesByStageParams: t.Object({ stage: t.String() }),
  getStagesByStageResponse200: t.Array(CardResumeSchema),
} as const

export type StagesModel = { [k in keyof typeof StagesModel]: UnwrapSchema<(typeof StagesModel)[k]> }

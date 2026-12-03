import { t, type UnwrapSchema } from 'elysia'
import { CardResumeSchema } from '../../components/schemas'

export const TrainerTypesModel = {
  getTrainerTypesResponse200: t.Array(t.String()),
  getTrainerTypesByTrainerTypeParams: t.Object({ 'trainer-type': t.String() }),
  getTrainerTypesByTrainerTypeResponse200: t.Array(CardResumeSchema),
} as const

export type TrainerTypesModel = {
  [k in keyof typeof TrainerTypesModel]: UnwrapSchema<(typeof TrainerTypesModel)[k]>
}

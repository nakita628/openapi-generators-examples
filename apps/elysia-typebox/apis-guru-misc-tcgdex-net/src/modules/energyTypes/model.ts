import { t, type UnwrapSchema } from 'elysia'
import { CardResumeSchema } from '../../components/schemas'

export const EnergyTypesModel = {
  getEnergyTypesResponse200: t.Array(t.String()),
  getEnergyTypesByEnergyTypeParams: t.Object({ 'energy-type': t.String() }),
  getEnergyTypesByEnergyTypeResponse200: t.Array(CardResumeSchema),
} as const

export type EnergyTypesModel = {
  [k in keyof typeof EnergyTypesModel]: UnwrapSchema<(typeof EnergyTypesModel)[k]>
}

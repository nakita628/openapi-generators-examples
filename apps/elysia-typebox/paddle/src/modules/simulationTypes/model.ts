import { t, type UnwrapSchema } from 'elysia'
import { MetaSchema, SimulationTypeSchema } from '../../components/schemas'

export const SimulationTypesModel = {
  listSimulationTypesResponse200: t.Object({
    data: t.Array(SimulationTypeSchema),
    meta: MetaSchema,
  }),
} as const

export type SimulationTypesModel = {
  [k in keyof typeof SimulationTypesModel]: UnwrapSchema<(typeof SimulationTypesModel)[k]>
}

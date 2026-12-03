import { t, type UnwrapSchema } from 'elysia'
import { TflApiPresentationEntitiesPredictionSchema } from '../../components/schemas'

export const VehicleModel = {
  Vehicle_GetParams: t.Object({ ids: t.Array(t.String()) }),
  Vehicle_GetResponse200: t.Array(TflApiPresentationEntitiesPredictionSchema),
} as const

export type VehicleModel = {
  [k in keyof typeof VehicleModel]: UnwrapSchema<(typeof VehicleModel)[k]>
}

import { t, type UnwrapSchema } from 'elysia'
import {
  TflApiPresentationEntitiesBikePointOccupancySchema,
  TflApiPresentationEntitiesCarParkOccupancySchema,
  TflApiPresentationEntitiesChargeConnectorOccupancySchema,
} from '../../components/schemas'

export const OccupancyModel = {
  Occupancy_GetBikePointsOccupanciesParams: t.Object({ ids: t.Array(t.String()) }),
  Occupancy_GetBikePointsOccupanciesResponse200: t.Array(
    TflApiPresentationEntitiesBikePointOccupancySchema,
  ),
  getOccupancyCarParkResponse200: t.Array(TflApiPresentationEntitiesCarParkOccupancySchema),
  Occupancy_GetParams: t.Object({ id: t.String() }),
  Occupancy_GetAllChargeConnectorStatusResponse200: t.Array(
    TflApiPresentationEntitiesChargeConnectorOccupancySchema,
  ),
  Occupancy_GetChargeConnectorStatusParams: t.Object({ ids: t.Array(t.String()) }),
  Occupancy_GetChargeConnectorStatusResponse200: t.Array(
    TflApiPresentationEntitiesChargeConnectorOccupancySchema,
  ),
} as const

export type OccupancyModel = {
  [k in keyof typeof OccupancyModel]: UnwrapSchema<(typeof OccupancyModel)[k]>
}

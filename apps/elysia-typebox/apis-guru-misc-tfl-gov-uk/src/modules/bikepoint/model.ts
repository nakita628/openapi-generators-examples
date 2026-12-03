import { t, type UnwrapSchema } from 'elysia'
import { TflApiPresentationEntitiesPlaceSchema } from '../../components/schemas'

export const BikepointModel = {
  BikePoint_GetAllResponse200: t.Array(TflApiPresentationEntitiesPlaceSchema),
  BikePoint_SearchQuery: t.Object({ query: t.String() }),
  BikePoint_SearchResponse200: t.Array(TflApiPresentationEntitiesPlaceSchema),
  BikePoint_GetParams: t.Object({ id: t.String() }),
} as const

export type BikepointModel = {
  [k in keyof typeof BikepointModel]: UnwrapSchema<(typeof BikepointModel)[k]>
}

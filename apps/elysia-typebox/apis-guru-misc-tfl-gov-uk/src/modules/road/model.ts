import { t, type UnwrapSchema } from 'elysia'
import {
  TflApiPresentationEntitiesRoadCorridorSchema,
  TflApiPresentationEntitiesRoadDisruptionSchema,
  TflApiPresentationEntitiesStatusSeveritySchema,
} from '../../components/schemas'

export const RoadModel = {
  Road_GetResponse200: t.Array(TflApiPresentationEntitiesRoadCorridorSchema),
  Road_MetaCategoriesResponse200: t.Array(t.String()),
  Road_MetaSeveritiesResponse200: t.Array(TflApiPresentationEntitiesStatusSeveritySchema),
  Road_DisruptionByIdParams: t.Object({ disruptionIds: t.Array(t.String()) }),
  Road_DisruptionByIdQuery: t.Object({ stripContent: t.Optional(t.Boolean()) }),
  Road_DisruptedStreetsQuery: t.Object({ startDate: t.Date(), endDate: t.Date() }),
  getRoadByIdsParams: t.Object({ ids: t.Array(t.String()) }),
  getRoadByIdsResponse200: t.Array(TflApiPresentationEntitiesRoadCorridorSchema),
  Road_DisruptionParams: t.Object({ ids: t.Array(t.String()) }),
  Road_DisruptionQuery: t.Object({
    stripContent: t.Optional(t.Boolean()),
    severities: t.Optional(t.Array(t.String())),
    categories: t.Optional(t.Array(t.String())),
    closures: t.Optional(t.Boolean()),
  }),
  Road_DisruptionResponse200: t.Array(TflApiPresentationEntitiesRoadDisruptionSchema),
  Road_StatusParams: t.Object({ ids: t.Array(t.String()) }),
  Road_StatusQuery: t.Object({
    'dateRangeNullable.startDate': t.Optional(t.Date()),
    'dateRangeNullable.endDate': t.Optional(t.Date()),
  }),
  Road_StatusResponse200: t.Array(TflApiPresentationEntitiesRoadCorridorSchema),
} as const

export type RoadModel = { [k in keyof typeof RoadModel]: UnwrapSchema<(typeof RoadModel)[k]> }

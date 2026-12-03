import { t, type UnwrapSchema } from 'elysia'
import {
  TflApiPresentationEntitiesDisruptionSchema,
  TflApiPresentationEntitiesLineSchema,
  TflApiPresentationEntitiesModeSchema,
  TflApiPresentationEntitiesPredictionSchema,
  TflApiPresentationEntitiesStatusSeveritySchema,
  TflApiPresentationEntitiesStopPointSchema,
} from '../../components/schemas'

export const LineModel = {
  Line_MetaDisruptionCategoriesResponse200: t.Array(t.String()),
  Line_MetaModesResponse200: t.Array(TflApiPresentationEntitiesModeSchema),
  Line_MetaServiceTypesResponse200: t.Array(t.String()),
  Line_MetaSeverityResponse200: t.Array(TflApiPresentationEntitiesStatusSeveritySchema),
  Line_GetByModeParams: t.Object({ modes: t.Array(t.String()) }),
  Line_GetByModeResponse200: t.Array(TflApiPresentationEntitiesLineSchema),
  Line_DisruptionByModeParams: t.Object({ modes: t.Array(t.String()) }),
  Line_DisruptionByModeResponse200: t.Array(TflApiPresentationEntitiesDisruptionSchema),
  Line_RouteByModeParams: t.Object({ modes: t.Array(t.String()) }),
  Line_RouteByModeQuery: t.Object({
    serviceTypes: t.Optional(t.Array(t.UnionEnum(['Regular', 'Night'], { default: undefined }))),
  }),
  Line_RouteByModeResponse200: t.Array(TflApiPresentationEntitiesLineSchema),
  Line_StatusByModeParams: t.Object({ modes: t.Array(t.String()) }),
  Line_StatusByModeQuery: t.Object({
    detail: t.Optional(t.Boolean()),
    severityLevel: t.Optional(t.String()),
  }),
  Line_StatusByModeResponse200: t.Array(TflApiPresentationEntitiesLineSchema),
  Line_RouteQuery: t.Object({
    serviceTypes: t.Optional(t.Array(t.UnionEnum(['Regular', 'Night'], { default: undefined }))),
  }),
  Line_RouteResponse200: t.Array(TflApiPresentationEntitiesLineSchema),
  Line_SearchParams: t.Object({ query: t.String() }),
  Line_SearchQuery: t.Object({
    modes: t.Optional(t.Array(t.String())),
    serviceTypes: t.Optional(t.Array(t.UnionEnum(['Regular', 'Night'], { default: undefined }))),
  }),
  Line_StatusBySeverityParams: t.Object({
    severity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Line_StatusBySeverityResponse200: t.Array(TflApiPresentationEntitiesLineSchema),
  Line_GetParams: t.Object({ ids: t.Array(t.String()) }),
  Line_GetResponse200: t.Array(TflApiPresentationEntitiesLineSchema),
  Line_ArrivalsParams: t.Object({ ids: t.Array(t.String()), stopPointId: t.String() }),
  Line_ArrivalsQuery: t.Object({
    direction: t.Optional(t.UnionEnum(['inbound', 'outbound', 'all'], { default: undefined })),
    destinationStationId: t.Optional(t.String()),
  }),
  Line_ArrivalsResponse200: t.Array(TflApiPresentationEntitiesPredictionSchema),
  Line_DisruptionParams: t.Object({ ids: t.Array(t.String()) }),
  Line_DisruptionResponse200: t.Array(TflApiPresentationEntitiesDisruptionSchema),
  Line_LineRoutesByIdsParams: t.Object({ ids: t.Array(t.String()) }),
  Line_LineRoutesByIdsQuery: t.Object({
    serviceTypes: t.Optional(t.Array(t.UnionEnum(['Regular', 'Night'], { default: undefined }))),
  }),
  Line_LineRoutesByIdsResponse200: t.Array(TflApiPresentationEntitiesLineSchema),
  Line_StatusByIdsParams: t.Object({ ids: t.Array(t.String()) }),
  Line_StatusByIdsQuery: t.Object({ detail: t.Optional(t.Boolean()) }),
  Line_StatusByIdsResponse200: t.Array(TflApiPresentationEntitiesLineSchema),
  Line_StatusParams: t.Object({
    ids: t.Array(t.String()),
    StartDate: t.String(),
    EndDate: t.String(),
  }),
  Line_StatusQuery: t.Object({
    detail: t.Optional(t.Boolean()),
    startDate: t.String(),
    endDate: t.String(),
    'dateRange.startDate': t.Optional(t.Date()),
    'dateRange.endDate': t.Optional(t.Date()),
  }),
  Line_StatusResponse200: t.Array(TflApiPresentationEntitiesLineSchema),
  Line_RouteSequenceParams: t.Object({
    ids: t.String(),
    direction: t.UnionEnum(['inbound', 'outbound', 'all'], { default: undefined }),
  }),
  Line_RouteSequenceQuery: t.Object({
    serviceTypes: t.Optional(t.Array(t.UnionEnum(['Regular', 'Night'], { default: undefined }))),
    excludeCrowding: t.Optional(t.Boolean()),
  }),
  Line_StopPointsParams: t.Object({ ids: t.String() }),
  Line_StopPointsQuery: t.Object({ tflOperatedNationalRailStationsOnly: t.Optional(t.Boolean()) }),
  Line_StopPointsResponse200: t.Array(TflApiPresentationEntitiesStopPointSchema),
  Line_TimetableParams: t.Object({ fromStopPointId: t.String(), ids: t.String() }),
  Line_TimetableToParams: t.Object({
    fromStopPointId: t.String(),
    ids: t.String(),
    toStopPointId: t.String(),
  }),
} as const

export type LineModel = { [k in keyof typeof LineModel]: UnwrapSchema<(typeof LineModel)[k]> }

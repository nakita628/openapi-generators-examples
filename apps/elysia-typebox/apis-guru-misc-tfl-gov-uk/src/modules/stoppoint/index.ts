import { Elysia } from 'elysia'
import {
  SystemObjectSchema,
  TflApiPresentationEntitiesAdditionalPropertiesSchema,
  TflApiPresentationEntitiesArrivalDepartureSchema,
  TflApiPresentationEntitiesCrowdingSchema,
  TflApiPresentationEntitiesDisruptedPointSchema,
  TflApiPresentationEntitiesIdentifierSchema,
  TflApiPresentationEntitiesLineGroupSchema,
  TflApiPresentationEntitiesLineModeGroupSchema,
  TflApiPresentationEntitiesLineServiceTypeSchema,
  TflApiPresentationEntitiesLineServiceTypeInfoSchema,
  TflApiPresentationEntitiesLineSpecificServiceTypeSchema,
  TflApiPresentationEntitiesModeSchema,
  TflApiPresentationEntitiesPassengerFlowSchema,
  TflApiPresentationEntitiesPlaceSchema,
  TflApiPresentationEntitiesPredictionSchema,
  TflApiPresentationEntitiesPredictionTimingSchema,
  TflApiPresentationEntitiesSearchMatchSchema,
  TflApiPresentationEntitiesSearchResponseSchema,
  TflApiPresentationEntitiesStopPointSchema,
  TflApiPresentationEntitiesStopPointCategorySchema,
  TflApiPresentationEntitiesStopPointRouteSectionSchema,
  TflApiPresentationEntitiesStopPointsResponseSchema,
  TflApiPresentationEntitiesTrainLoadingSchema,
} from '../../components/schemas'
import { StoppointModel } from './model'

export const stoppoint = new Elysia()
  .model({
    SystemObject: SystemObjectSchema,
    TflApiPresentationEntitiesAdditionalProperties:
      TflApiPresentationEntitiesAdditionalPropertiesSchema,
    TflApiPresentationEntitiesArrivalDeparture: TflApiPresentationEntitiesArrivalDepartureSchema,
    TflApiPresentationEntitiesCrowding: TflApiPresentationEntitiesCrowdingSchema,
    TflApiPresentationEntitiesDisruptedPoint: TflApiPresentationEntitiesDisruptedPointSchema,
    TflApiPresentationEntitiesIdentifier: TflApiPresentationEntitiesIdentifierSchema,
    TflApiPresentationEntitiesLineGroup: TflApiPresentationEntitiesLineGroupSchema,
    TflApiPresentationEntitiesLineModeGroup: TflApiPresentationEntitiesLineModeGroupSchema,
    TflApiPresentationEntitiesLineServiceType: TflApiPresentationEntitiesLineServiceTypeSchema,
    TflApiPresentationEntitiesLineServiceTypeInfo:
      TflApiPresentationEntitiesLineServiceTypeInfoSchema,
    TflApiPresentationEntitiesLineSpecificServiceType:
      TflApiPresentationEntitiesLineSpecificServiceTypeSchema,
    TflApiPresentationEntitiesMode: TflApiPresentationEntitiesModeSchema,
    TflApiPresentationEntitiesPassengerFlow: TflApiPresentationEntitiesPassengerFlowSchema,
    TflApiPresentationEntitiesPlace: TflApiPresentationEntitiesPlaceSchema,
    TflApiPresentationEntitiesPrediction: TflApiPresentationEntitiesPredictionSchema,
    TflApiPresentationEntitiesPredictionTiming: TflApiPresentationEntitiesPredictionTimingSchema,
    TflApiPresentationEntitiesSearchMatch: TflApiPresentationEntitiesSearchMatchSchema,
    TflApiPresentationEntitiesSearchResponse: TflApiPresentationEntitiesSearchResponseSchema,
    TflApiPresentationEntitiesStopPoint: TflApiPresentationEntitiesStopPointSchema,
    TflApiPresentationEntitiesStopPointCategory: TflApiPresentationEntitiesStopPointCategorySchema,
    TflApiPresentationEntitiesStopPointRouteSection:
      TflApiPresentationEntitiesStopPointRouteSectionSchema,
    TflApiPresentationEntitiesStopPointsResponse:
      TflApiPresentationEntitiesStopPointsResponseSchema,
    TflApiPresentationEntitiesTrainLoading: TflApiPresentationEntitiesTrainLoadingSchema,
  })
  .get('/StopPoint', ({ query }) => { throw new Error('Not implemented') }, {
    query: StoppointModel.StopPoint_GetByGeoPointQuery,
    response: { 200: 'TflApiPresentationEntitiesStopPointsResponse' },
    detail: {
      tags: ['StopPoint'],
      summary: 'Gets a list of StopPoints within {radius} by the specified criteria',
      operationId: 'StopPoint_GetByGeoPoint',
    },
  })
  .get('/StopPoint/Meta/Categories', () => { throw new Error('Not implemented') }, {
    response: { 200: StoppointModel.StopPoint_MetaCategoriesResponse200 },
    detail: {
      tags: ['StopPoint'],
      summary: 'Gets the list of available StopPoint additional information categories',
      operationId: 'StopPoint_MetaCategories',
    },
  })
  .get('/StopPoint/Meta/Modes', () => { throw new Error('Not implemented') }, {
    response: { 200: StoppointModel.StopPoint_MetaModesResponse200 },
    detail: {
      tags: ['StopPoint'],
      summary: 'Gets the list of available StopPoint modes',
      operationId: 'StopPoint_MetaModes',
    },
  })
  .get('/StopPoint/Meta/StopTypes', () => { throw new Error('Not implemented') }, {
    response: { 200: StoppointModel.StopPoint_MetaStopTypesResponse200 },
    detail: {
      tags: ['StopPoint'],
      summary: 'Gets the list of available StopPoint types',
      operationId: 'StopPoint_MetaStopTypes',
    },
  })
  .get('/StopPoint/Mode/:modes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StoppointModel.StopPoint_GetByModeParams,
    query: StoppointModel.StopPoint_GetByModeQuery,
    response: { 200: 'TflApiPresentationEntitiesStopPointsResponse' },
    detail: {
      tags: ['StopPoint'],
      summary: 'Gets a list of StopPoints filtered by the modes available at that StopPoint.',
      operationId: 'StopPoint_GetByMode',
    },
  })
  .get('/StopPoint/Mode/:modes/Disruption', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StoppointModel.StopPoint_DisruptionByModeParams,
    query: StoppointModel.StopPoint_DisruptionByModeQuery,
    response: { 200: StoppointModel.StopPoint_DisruptionByModeResponse200 },
    detail: {
      tags: ['StopPoint'],
      summary: 'Gets a distinct list of disrupted stop points for the given modes',
      operationId: 'StopPoint_DisruptionByMode',
    },
  })
  .get('/StopPoint/Search', ({ query }) => { throw new Error('Not implemented') }, {
    query: StoppointModel.getStopPointSearchQuery,
    response: { 200: 'TflApiPresentationEntitiesSearchResponse' },
    detail: {
      tags: ['StopPoint'],
      summary: 'Search StopPoints by their common name, or their 5-digit Countdown Bus Stop Code.',
      operationId: 'getStopPointSearch',
    },
  })
  .get('/StopPoint/Search/:query', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StoppointModel.StopPoint_SearchParams,
    query: StoppointModel.StopPoint_SearchQuery,
    response: { 200: 'TflApiPresentationEntitiesSearchResponse' },
    detail: {
      tags: ['StopPoint'],
      summary: 'Search StopPoints by their common name, or their 5-digit Countdown Bus Stop Code.',
      operationId: 'StopPoint_Search',
    },
  })
  .get('/StopPoint/ServiceTypes', ({ query }) => { throw new Error('Not implemented') }, {
    query: StoppointModel.StopPoint_GetServiceTypesQuery,
    response: { 200: StoppointModel.StopPoint_GetServiceTypesResponse200 },
    detail: {
      tags: ['StopPoint'],
      summary: 'Gets the service types for a given stoppoint',
      operationId: 'StopPoint_GetServiceTypes',
    },
  })
  .get('/StopPoint/Sms/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StoppointModel.StopPoint_GetBySmsParams,
    query: StoppointModel.StopPoint_GetBySmsQuery,
    response: { 200: 'SystemObject' },
    detail: {
      tags: ['StopPoint'],
      summary: 'Gets a StopPoint for a given sms code.',
      operationId: 'StopPoint_GetBySms',
    },
  })
  .get('/StopPoint/Type/:types', ({ params }) => { throw new Error('Not implemented') }, {
    params: StoppointModel.StopPoint_GetByTypeParams,
    response: { 200: StoppointModel.StopPoint_GetByTypeResponse200 },
    detail: {
      tags: ['StopPoint'],
      summary: 'Gets all stop points of a given type',
      operationId: 'StopPoint_GetByType',
    },
  })
  .get('/StopPoint/Type/:types/page/:page', ({ params }) => { throw new Error('Not implemented') }, {
    params: StoppointModel.StopPoint_GetByTypeWithPaginationParams,
    response: { 200: StoppointModel.StopPoint_GetByTypeWithPaginationResponse200 },
    detail: {
      tags: ['StopPoint'],
      summary: 'Gets all the stop points of given type(s) with a page number',
      operationId: 'StopPoint_GetByTypeWithPagination',
    },
  })
  .get('/StopPoint/:stopPointId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StoppointModel.StopPoint_GetParams,
    query: StoppointModel.StopPoint_GetQuery,
    response: { 200: StoppointModel.StopPoint_GetResponse200 },
    detail: {
      tags: ['StopPoint'],
      summary: 'Gets a list of StopPoints corresponding to the given list of stop ids.',
      operationId: 'StopPoint_Get',
    },
  })
  .get('/StopPoint/:stopPointId/Disruption', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StoppointModel.StopPoint_DisruptionParams,
    query: StoppointModel.StopPoint_DisruptionQuery,
    response: { 200: StoppointModel.StopPoint_DisruptionResponse200 },
    detail: {
      tags: ['StopPoint'],
      summary:
        'Gets all disruptions for the specified StopPointId, plus disruptions for any child Naptan records it may have.',
      operationId: 'StopPoint_Disruption',
    },
  })
  .get('/StopPoint/:stopPointId/ArrivalDepartures', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StoppointModel.StopPoint_ArrivalDeparturesParams,
    query: StoppointModel.StopPoint_ArrivalDeparturesQuery,
    response: { 200: StoppointModel.StopPoint_ArrivalDeparturesResponse200 },
    detail: {
      tags: ['StopPoint'],
      summary:
        'Gets the list of arrival and departure predictions for the given stop point id (overground, Elizabeth line and thameslink only)',
      operationId: 'StopPoint_ArrivalDepartures',
    },
  })
  .get('/StopPoint/:stopPointId/Arrivals', ({ params }) => { throw new Error('Not implemented') }, {
    params: StoppointModel.StopPoint_ArrivalsParams,
    response: { 200: StoppointModel.StopPoint_ArrivalsResponse200 },
    detail: {
      tags: ['StopPoint'],
      summary: 'Gets the list of arrival predictions for the given stop point id',
      operationId: 'StopPoint_Arrivals',
    },
  })
  .get('/StopPoint/:stopPointId/CanReachOnLine/:lineId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StoppointModel.StopPoint_ReachableFromParams,
    query: StoppointModel.StopPoint_ReachableFromQuery,
    response: { 200: StoppointModel.StopPoint_ReachableFromResponse200 },
    detail: {
      tags: ['StopPoint'],
      summary: 'Gets Stopoints that are reachable from a station/line combination.',
      operationId: 'StopPoint_ReachableFrom',
    },
  })
  .get('/StopPoint/:stopPointId/Crowding/:line', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StoppointModel.StopPoint_CrowdingParams,
    query: StoppointModel.StopPoint_CrowdingQuery,
    response: { 200: StoppointModel.StopPoint_CrowdingResponse200 },
    detail: {
      tags: ['StopPoint'],
      summary:
        'Gets all the Crowding data (static) for the StopPointId, plus crowding data for a given line and optionally a particular direction.',
      operationId: 'StopPoint_Crowding',
    },
  })
  .get('/StopPoint/:stopPointId/DirectionTo/:toStopPointId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StoppointModel.StopPoint_DirectionParams,
    query: StoppointModel.StopPoint_DirectionQuery,
    response: { 200: StoppointModel.StopPoint_DirectionResponse200 },
    detail: {
      tags: ['StopPoint'],
      summary:
        'Returns the canonical direction, "inbound" or "outbound", for a given pair of stop point Ids in the direction from -&gt; to.',
      operationId: 'StopPoint_Direction',
    },
  })
  .get('/StopPoint/:stopPointId/Route', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StoppointModel.StopPoint_RouteParams,
    query: StoppointModel.StopPoint_RouteQuery,
    response: { 200: StoppointModel.StopPoint_RouteResponse200 },
    detail: {
      tags: ['StopPoint'],
      summary: 'Returns the route sections for all the lines that service the given stop point ids',
      operationId: 'StopPoint_Route',
    },
  })
  .get('/StopPoint/:stopPointId/placeTypes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StoppointModel.getStopPointByStopPointIdPlaceTypesParams,
    query: StoppointModel.getStopPointByStopPointIdPlaceTypesQuery,
    response: { 200: StoppointModel.getStopPointByStopPointIdPlaceTypesResponse200 },
    detail: {
      tags: ['StopPoint'],
      summary: 'Get a list of places corresponding to a given id and place types.',
      operationId: 'getStopPointByStopPointIdPlaceTypes',
    },
  })
  .get('/StopPoint/:stopPointId/CarParks', ({ params }) => { throw new Error('Not implemented') }, {
    params: StoppointModel.StopPoint_GetCarParksByIdParams,
    response: { 200: StoppointModel.StopPoint_GetCarParksByIdResponse200 },
    detail: {
      tags: ['StopPoint'],
      summary: 'Get car parks corresponding to the given stop point id.',
      operationId: 'StopPoint_GetCarParksById',
    },
  })
  .get('/StopPoint/:stopPointId/TaxiRanks', ({ params }) => { throw new Error('Not implemented') }, {
    params: StoppointModel.StopPoint_GetTaxiRanksByIdsParams,
    response: { 200: StoppointModel.StopPoint_GetTaxiRanksByIdsResponse200 },
    detail: {
      tags: ['StopPoint'],
      summary: 'Gets a list of taxi ranks corresponding to the given stop point id.',
      operationId: 'StopPoint_GetTaxiRanksByIds',
    },
  })

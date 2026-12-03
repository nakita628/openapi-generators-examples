import { Elysia } from 'elysia'
import {
  TflApiPresentationEntitiesAdditionalPropertiesSchema,
  TflApiPresentationEntitiesCrowdingSchema,
  TflApiPresentationEntitiesDisruptedRouteSchema,
  TflApiPresentationEntitiesDisruptionSchema,
  TflApiPresentationEntitiesIdentifierSchema,
  TflApiPresentationEntitiesIntervalSchema,
  TflApiPresentationEntitiesKnownJourneySchema,
  TflApiPresentationEntitiesLineSchema,
  TflApiPresentationEntitiesLineGroupSchema,
  TflApiPresentationEntitiesLineModeGroupSchema,
  TflApiPresentationEntitiesLineRouteSectionSchema,
  TflApiPresentationEntitiesLineServiceTypeInfoSchema,
  TflApiPresentationEntitiesLineStatusSchema,
  TflApiPresentationEntitiesMatchedRouteSchema,
  TflApiPresentationEntitiesMatchedRouteSectionsSchema,
  TflApiPresentationEntitiesMatchedStopSchema,
  TflApiPresentationEntitiesModeSchema,
  TflApiPresentationEntitiesOrderedRouteSchema,
  TflApiPresentationEntitiesPassengerFlowSchema,
  TflApiPresentationEntitiesPeriodSchema,
  TflApiPresentationEntitiesPlaceSchema,
  TflApiPresentationEntitiesPredictionSchema,
  TflApiPresentationEntitiesPredictionTimingSchema,
  TflApiPresentationEntitiesRouteSearchMatchSchema,
  TflApiPresentationEntitiesRouteSearchResponseSchema,
  TflApiPresentationEntitiesRouteSectionNaptanEntrySequenceSchema,
  TflApiPresentationEntitiesRouteSequenceSchema,
  TflApiPresentationEntitiesScheduleSchema,
  TflApiPresentationEntitiesServiceFrequencySchema,
  TflApiPresentationEntitiesStationIntervalSchema,
  TflApiPresentationEntitiesStatusSeveritySchema,
  TflApiPresentationEntitiesStopPointSchema,
  TflApiPresentationEntitiesStopPointSequenceSchema,
  TflApiPresentationEntitiesTimetableSchema,
  TflApiPresentationEntitiesTimetableResponseSchema,
  TflApiPresentationEntitiesTimetableRouteSchema,
  TflApiPresentationEntitiesTimetablesDisambiguationSchema,
  TflApiPresentationEntitiesTimetablesDisambiguationOptionSchema,
  TflApiPresentationEntitiesTrainLoadingSchema,
  TflApiPresentationEntitiesTwentyFourHourClockTimeSchema,
  TflApiPresentationEntitiesValidityPeriodSchema,
} from '../../components/schemas'
import { LineModel } from './model'

export const line = new Elysia()
  .model({
    TflApiPresentationEntitiesAdditionalProperties:
      TflApiPresentationEntitiesAdditionalPropertiesSchema,
    TflApiPresentationEntitiesCrowding: TflApiPresentationEntitiesCrowdingSchema,
    TflApiPresentationEntitiesDisruptedRoute: TflApiPresentationEntitiesDisruptedRouteSchema,
    TflApiPresentationEntitiesDisruption: TflApiPresentationEntitiesDisruptionSchema,
    TflApiPresentationEntitiesIdentifier: TflApiPresentationEntitiesIdentifierSchema,
    TflApiPresentationEntitiesInterval: TflApiPresentationEntitiesIntervalSchema,
    TflApiPresentationEntitiesKnownJourney: TflApiPresentationEntitiesKnownJourneySchema,
    TflApiPresentationEntitiesLine: TflApiPresentationEntitiesLineSchema,
    TflApiPresentationEntitiesLineGroup: TflApiPresentationEntitiesLineGroupSchema,
    TflApiPresentationEntitiesLineModeGroup: TflApiPresentationEntitiesLineModeGroupSchema,
    TflApiPresentationEntitiesLineRouteSection: TflApiPresentationEntitiesLineRouteSectionSchema,
    TflApiPresentationEntitiesLineServiceTypeInfo:
      TflApiPresentationEntitiesLineServiceTypeInfoSchema,
    TflApiPresentationEntitiesLineStatus: TflApiPresentationEntitiesLineStatusSchema,
    TflApiPresentationEntitiesMatchedRoute: TflApiPresentationEntitiesMatchedRouteSchema,
    TflApiPresentationEntitiesMatchedRouteSections:
      TflApiPresentationEntitiesMatchedRouteSectionsSchema,
    TflApiPresentationEntitiesMatchedStop: TflApiPresentationEntitiesMatchedStopSchema,
    TflApiPresentationEntitiesMode: TflApiPresentationEntitiesModeSchema,
    TflApiPresentationEntitiesOrderedRoute: TflApiPresentationEntitiesOrderedRouteSchema,
    TflApiPresentationEntitiesPassengerFlow: TflApiPresentationEntitiesPassengerFlowSchema,
    TflApiPresentationEntitiesPeriod: TflApiPresentationEntitiesPeriodSchema,
    TflApiPresentationEntitiesPlace: TflApiPresentationEntitiesPlaceSchema,
    TflApiPresentationEntitiesPrediction: TflApiPresentationEntitiesPredictionSchema,
    TflApiPresentationEntitiesPredictionTiming: TflApiPresentationEntitiesPredictionTimingSchema,
    TflApiPresentationEntitiesRouteSearchMatch: TflApiPresentationEntitiesRouteSearchMatchSchema,
    TflApiPresentationEntitiesRouteSearchResponse:
      TflApiPresentationEntitiesRouteSearchResponseSchema,
    TflApiPresentationEntitiesRouteSectionNaptanEntrySequence:
      TflApiPresentationEntitiesRouteSectionNaptanEntrySequenceSchema,
    TflApiPresentationEntitiesRouteSequence: TflApiPresentationEntitiesRouteSequenceSchema,
    TflApiPresentationEntitiesSchedule: TflApiPresentationEntitiesScheduleSchema,
    TflApiPresentationEntitiesServiceFrequency: TflApiPresentationEntitiesServiceFrequencySchema,
    TflApiPresentationEntitiesStationInterval: TflApiPresentationEntitiesStationIntervalSchema,
    TflApiPresentationEntitiesStatusSeverity: TflApiPresentationEntitiesStatusSeveritySchema,
    TflApiPresentationEntitiesStopPoint: TflApiPresentationEntitiesStopPointSchema,
    TflApiPresentationEntitiesStopPointSequence: TflApiPresentationEntitiesStopPointSequenceSchema,
    TflApiPresentationEntitiesTimetable: TflApiPresentationEntitiesTimetableSchema,
    TflApiPresentationEntitiesTimetableResponse: TflApiPresentationEntitiesTimetableResponseSchema,
    TflApiPresentationEntitiesTimetableRoute: TflApiPresentationEntitiesTimetableRouteSchema,
    TflApiPresentationEntitiesTimetablesDisambiguation:
      TflApiPresentationEntitiesTimetablesDisambiguationSchema,
    TflApiPresentationEntitiesTimetablesDisambiguationOption:
      TflApiPresentationEntitiesTimetablesDisambiguationOptionSchema,
    TflApiPresentationEntitiesTrainLoading: TflApiPresentationEntitiesTrainLoadingSchema,
    TflApiPresentationEntitiesTwentyFourHourClockTime:
      TflApiPresentationEntitiesTwentyFourHourClockTimeSchema,
    TflApiPresentationEntitiesValidityPeriod: TflApiPresentationEntitiesValidityPeriodSchema,
  })
  .get('/Line/Meta/DisruptionCategories', () => { throw new Error('Not implemented') }, {
    response: { 200: LineModel.Line_MetaDisruptionCategoriesResponse200 },
    detail: {
      tags: ['Line'],
      summary: 'Gets a list of valid disruption categories',
      operationId: 'Line_MetaDisruptionCategories',
    },
  })
  .get('/Line/Meta/Modes', () => { throw new Error('Not implemented') }, {
    response: { 200: LineModel.Line_MetaModesResponse200 },
    detail: {
      tags: ['Line'],
      summary: 'Gets a list of valid modes',
      operationId: 'Line_MetaModes',
    },
  })
  .get('/Line/Meta/ServiceTypes', () => { throw new Error('Not implemented') }, {
    response: { 200: LineModel.Line_MetaServiceTypesResponse200 },
    detail: {
      tags: ['Line'],
      summary: 'Gets a list of valid ServiceTypes to filter on',
      operationId: 'Line_MetaServiceTypes',
    },
  })
  .get('/Line/Meta/Severity', () => { throw new Error('Not implemented') }, {
    response: { 200: LineModel.Line_MetaSeverityResponse200 },
    detail: {
      tags: ['Line'],
      summary: 'Gets a list of valid severity codes',
      operationId: 'Line_MetaSeverity',
    },
  })
  .get('/Line/Mode/:modes', ({ params }) => { throw new Error('Not implemented') }, {
    params: LineModel.Line_GetByModeParams,
    response: { 200: LineModel.Line_GetByModeResponse200 },
    detail: {
      tags: ['Line'],
      summary: 'Gets lines that serve the given modes.',
      operationId: 'Line_GetByMode',
    },
  })
  .get('/Line/Mode/:modes/Disruption', ({ params }) => { throw new Error('Not implemented') }, {
    params: LineModel.Line_DisruptionByModeParams,
    response: { 200: LineModel.Line_DisruptionByModeResponse200 },
    detail: {
      tags: ['Line'],
      summary: 'Get disruptions for all lines of the given modes.',
      operationId: 'Line_DisruptionByMode',
    },
  })
  .get('/Line/Mode/:modes/Route', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LineModel.Line_RouteByModeParams,
    query: LineModel.Line_RouteByModeQuery,
    response: { 200: LineModel.Line_RouteByModeResponse200 },
    detail: {
      tags: ['Line'],
      summary:
        'Gets all lines and their valid routes for given modes, including the name and id of the originating and terminating stops for each route',
      operationId: 'Line_RouteByMode',
    },
  })
  .get('/Line/Mode/:modes/Status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LineModel.Line_StatusByModeParams,
    query: LineModel.Line_StatusByModeQuery,
    response: { 200: LineModel.Line_StatusByModeResponse200 },
    detail: {
      tags: ['Line'],
      summary: 'Gets the line status of for all lines for the given modes',
      operationId: 'Line_StatusByMode',
    },
  })
  .get('/Line/Route', ({ query }) => { throw new Error('Not implemented') }, {
    query: LineModel.Line_RouteQuery,
    response: { 200: LineModel.Line_RouteResponse200 },
    detail: {
      tags: ['Line'],
      summary:
        'Get all valid routes for all lines, including the name and id of the originating and terminating stops for each route.',
      operationId: 'Line_Route',
    },
  })
  .get('/Line/Search/:query', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LineModel.Line_SearchParams,
    query: LineModel.Line_SearchQuery,
    response: { 200: 'TflApiPresentationEntitiesRouteSearchResponse' },
    detail: {
      tags: ['Line'],
      summary: 'Search for lines or routes matching the query string',
      operationId: 'Line_Search',
    },
  })
  .get('/Line/Status/:severity', ({ params }) => { throw new Error('Not implemented') }, {
    params: LineModel.Line_StatusBySeverityParams,
    response: { 200: LineModel.Line_StatusBySeverityResponse200 },
    detail: {
      tags: ['Line'],
      summary:
        'Gets the line status for all lines with a given severity\r\n            A list of valid severity codes can be obtained from a call to Line/Meta/Severity',
      operationId: 'Line_StatusBySeverity',
    },
  })
  .get('/Line/:ids', ({ params }) => { throw new Error('Not implemented') }, {
    params: LineModel.Line_GetParams,
    response: { 200: LineModel.Line_GetResponse200 },
    detail: {
      tags: ['Line'],
      summary: 'Gets lines that match the specified line ids.',
      operationId: 'Line_Get',
    },
  })
  .get('/Line/:ids/Arrivals/:stopPointId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LineModel.Line_ArrivalsParams,
    query: LineModel.Line_ArrivalsQuery,
    response: { 200: LineModel.Line_ArrivalsResponse200 },
    detail: {
      tags: ['Line'],
      summary: 'Get the list of arrival predictions for given line ids based at the given stop',
      operationId: 'Line_Arrivals',
    },
  })
  .get('/Line/:ids/Disruption', ({ params }) => { throw new Error('Not implemented') }, {
    params: LineModel.Line_DisruptionParams,
    response: { 200: LineModel.Line_DisruptionResponse200 },
    detail: {
      tags: ['Line'],
      summary: 'Get disruptions for the given line ids',
      operationId: 'Line_Disruption',
    },
  })
  .get('/Line/:ids/Route', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LineModel.Line_LineRoutesByIdsParams,
    query: LineModel.Line_LineRoutesByIdsQuery,
    response: { 200: LineModel.Line_LineRoutesByIdsResponse200 },
    detail: {
      tags: ['Line'],
      summary:
        'Get all valid routes for given line ids, including the name and id of the originating and terminating stops for each route.',
      operationId: 'Line_LineRoutesByIds',
    },
  })
  .get('/Line/:ids/Status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LineModel.Line_StatusByIdsParams,
    query: LineModel.Line_StatusByIdsQuery,
    response: { 200: LineModel.Line_StatusByIdsResponse200 },
    detail: {
      tags: ['Line'],
      summary: 'Gets the line status of for given line ids e.g Minor Delays',
      operationId: 'Line_StatusByIds',
    },
  })
  .get('/Line/:ids/Status/:StartDate/to/:EndDate', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LineModel.Line_StatusParams,
    query: LineModel.Line_StatusQuery,
    response: { 200: LineModel.Line_StatusResponse200 },
    detail: {
      tags: ['Line'],
      summary: 'Gets the line status for given line ids during the provided dates e.g Minor Delays',
      operationId: 'Line_Status',
    },
  })
  .get('/Line/:ids/Route/Sequence/:direction', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LineModel.Line_RouteSequenceParams,
    query: LineModel.Line_RouteSequenceQuery,
    response: { 200: 'TflApiPresentationEntitiesRouteSequence' },
    detail: {
      tags: ['Line'],
      summary:
        'Gets all valid routes for given line id, including the sequence of stops on each route.',
      operationId: 'Line_RouteSequence',
    },
  })
  .get('/Line/:ids/StopPoints', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LineModel.Line_StopPointsParams,
    query: LineModel.Line_StopPointsQuery,
    response: { 200: LineModel.Line_StopPointsResponse200 },
    detail: {
      tags: ['Line'],
      summary: 'Gets a list of the stations that serve the given line id',
      operationId: 'Line_StopPoints',
    },
  })
  .get('/Line/:ids/Timetable/:fromStopPointId', ({ params }) => { throw new Error('Not implemented') }, {
    params: LineModel.Line_TimetableParams,
    response: { 200: 'TflApiPresentationEntitiesTimetableResponse' },
    detail: {
      tags: ['Line'],
      summary: 'Gets the timetable for a specified station on the give line',
      operationId: 'Line_Timetable',
    },
  })
  .get('/Line/:ids/Timetable/:fromStopPointId/to/:toStopPointId', ({ params }) => { throw new Error('Not implemented') }, {
    params: LineModel.Line_TimetableToParams,
    response: { 200: 'TflApiPresentationEntitiesTimetableResponse' },
    detail: {
      tags: ['Line'],
      summary:
        'Gets the timetable for a specified station on the give line with specified destination',
      operationId: 'Line_TimetableTo',
    },
  })

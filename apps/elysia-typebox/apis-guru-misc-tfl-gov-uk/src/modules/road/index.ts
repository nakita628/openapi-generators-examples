import { Elysia } from 'elysia'
import {
  SystemDataSpatialDbGeographySchema,
  SystemDataSpatialDbGeographyWellKnownValueSchema,
  SystemObjectSchema,
  TflApiPresentationEntitiesRoadCorridorSchema,
  TflApiPresentationEntitiesRoadDisruptionSchema,
  TflApiPresentationEntitiesRoadDisruptionImpactAreaSchema,
  TflApiPresentationEntitiesRoadDisruptionLineSchema,
  TflApiPresentationEntitiesRoadDisruptionScheduleSchema,
  TflApiPresentationEntitiesRoadProjectSchema,
  TflApiPresentationEntitiesStatusSeveritySchema,
  TflApiPresentationEntitiesStreetSchema,
  TflApiPresentationEntitiesStreetSegmentSchema,
} from '../../components/schemas'
import { RoadModel } from './model'

export const road = new Elysia()
  .model({
    SystemDataSpatialDbGeography: SystemDataSpatialDbGeographySchema,
    SystemDataSpatialDbGeographyWellKnownValue: SystemDataSpatialDbGeographyWellKnownValueSchema,
    SystemObject: SystemObjectSchema,
    TflApiPresentationEntitiesRoadCorridor: TflApiPresentationEntitiesRoadCorridorSchema,
    TflApiPresentationEntitiesRoadDisruption: TflApiPresentationEntitiesRoadDisruptionSchema,
    TflApiPresentationEntitiesRoadDisruptionImpactArea:
      TflApiPresentationEntitiesRoadDisruptionImpactAreaSchema,
    TflApiPresentationEntitiesRoadDisruptionLine:
      TflApiPresentationEntitiesRoadDisruptionLineSchema,
    TflApiPresentationEntitiesRoadDisruptionSchedule:
      TflApiPresentationEntitiesRoadDisruptionScheduleSchema,
    TflApiPresentationEntitiesRoadProject: TflApiPresentationEntitiesRoadProjectSchema,
    TflApiPresentationEntitiesStatusSeverity: TflApiPresentationEntitiesStatusSeveritySchema,
    TflApiPresentationEntitiesStreet: TflApiPresentationEntitiesStreetSchema,
    TflApiPresentationEntitiesStreetSegment: TflApiPresentationEntitiesStreetSegmentSchema,
  })
  .get('/Road', () => { throw new Error('Not implemented') }, {
    response: { 200: RoadModel.Road_GetResponse200 },
    detail: { tags: ['Road'], summary: 'Gets all roads managed by TfL', operationId: 'Road_Get' },
  })
  .get('/Road/Meta/Categories', () => { throw new Error('Not implemented') }, {
    response: { 200: RoadModel.Road_MetaCategoriesResponse200 },
    detail: {
      tags: ['Road'],
      summary: 'Gets a list of valid RoadDisruption categories',
      operationId: 'Road_MetaCategories',
    },
  })
  .get('/Road/Meta/Severities', () => { throw new Error('Not implemented') }, {
    response: { 200: RoadModel.Road_MetaSeveritiesResponse200 },
    detail: {
      tags: ['Road'],
      summary: 'Gets a list of valid RoadDisruption severity codes',
      operationId: 'Road_MetaSeverities',
    },
  })
  .get('/Road/all/Disruption/:disruptionIds', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RoadModel.Road_DisruptionByIdParams,
    query: RoadModel.Road_DisruptionByIdQuery,
    response: { 200: 'TflApiPresentationEntitiesRoadDisruption' },
    detail: {
      tags: ['Road'],
      summary: 'Gets a list of active disruptions filtered by disruption Ids.',
      operationId: 'Road_DisruptionById',
    },
  })
  .get('/Road/all/Street/Disruption', ({ query }) => { throw new Error('Not implemented') }, {
    query: RoadModel.Road_DisruptedStreetsQuery,
    response: { 200: 'SystemObject' },
    detail: {
      tags: ['Road'],
      summary:
        'Gets a list of disrupted streets. If no date filters are provided, current disruptions are returned.',
      operationId: 'Road_DisruptedStreets',
    },
  })
  .get('/Road/:ids', ({ params }) => { throw new Error('Not implemented') }, {
    params: RoadModel.getRoadByIdsParams,
    response: { 200: RoadModel.getRoadByIdsResponse200 },
    detail: {
      tags: ['Road'],
      summary: 'Gets the road with the specified id (e.g. A1)',
      operationId: 'getRoadByIds',
    },
  })
  .get('/Road/:ids/Disruption', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RoadModel.Road_DisruptionParams,
    query: RoadModel.Road_DisruptionQuery,
    response: { 200: RoadModel.Road_DisruptionResponse200 },
    detail: {
      tags: ['Road'],
      summary: 'Get active disruptions, filtered by road ids',
      operationId: 'Road_Disruption',
    },
  })
  .get('/Road/:ids/Status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RoadModel.Road_StatusParams,
    query: RoadModel.Road_StatusQuery,
    response: { 200: RoadModel.Road_StatusResponse200 },
    detail: {
      tags: ['Road'],
      summary:
        'Gets the specified roads with the status aggregated over the date range specified, or now until the end of today if no dates are passed.',
      operationId: 'Road_Status',
    },
  })

import { Elysia, t } from 'elysia'
import {
  CloseApproachDataSchema,
  EstimatedDiameterSchema,
  EstimatedDiameterContainerSchema,
  HashMapStringListNearEarthObjectSchema,
  MissDistanceSchema,
  NearEarthObjectSchema,
  NearEarthObjectListSchema,
  OrbitClassSchema,
  OrbitalDataSchema,
  PageMetaDataSchema,
  RelVelocitySchema,
  SentryImpactRiskObjectSchema,
  SentryObjectPagingDtoSchema,
  StatisticsSchema,
  URLSchema,
} from '../../components/schemas'
import { RestModel } from './model'

export const rest = new Elysia()
  .model({
    CloseApproachData: CloseApproachDataSchema,
    EstimatedDiameter: EstimatedDiameterSchema,
    EstimatedDiameterContainer: EstimatedDiameterContainerSchema,
    HashMapStringListNearEarthObject: HashMapStringListNearEarthObjectSchema,
    MissDistance: MissDistanceSchema,
    NearEarthObject: NearEarthObjectSchema,
    NearEarthObjectList: NearEarthObjectListSchema,
    OrbitClass: OrbitClassSchema,
    OrbitalData: OrbitalDataSchema,
    PageMetaData: PageMetaDataSchema,
    RelVelocity: RelVelocitySchema,
    SentryImpactRiskObject: SentryImpactRiskObjectSchema,
    SentryObjectPagingDto: SentryObjectPagingDtoSchema,
    Statistics: StatisticsSchema,
    URL: URLSchema,
  })
  .get('/rest/v1/feed', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.retrieveNearEarthObjectFeedQuery,
    response: { 200: 'NearEarthObjectList', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['feed'],
      summary: 'Find Near Earth Objects by date',
      description:
        'Get a list of Near Earth Objects within a date range, The max range in one query is 7 days',
      operationId: 'retrieveNearEarthObjectFeed',
    },
  })
  .get('/rest/v1/feed/today', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.retrieveNEOFeedTodayQuery,
    response: { 200: 'NearEarthObjectList', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['feed'],
      summary: 'Find Near Earth Objects for today',
      description: 'Get a list of Near Earth Objects for today',
      operationId: 'retrieveNEOFeedToday',
    },
  })
  .get('/rest/v1/neo/browse', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.browseNearEarthObjectsQuery,
    response: { 200: 'NearEarthObject', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['neo'],
      summary: 'Browse the Near Earth Objects service',
      description: 'Retieve a paginated list of Near Earth Objects',
      operationId: 'browseNearEarthObjects',
    },
  })
  .get('/rest/v1/neo/sentry', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.retrieveSentryRiskDataQuery,
    response: { 200: 'SentryObjectPagingDto', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['neosentry'],
      summary: 'Retrieve Sentry (Impact Risk ) Near Earth Objects',
      description: 'Retrieves Near Earth Objects listed in the NASA sentry data set',
      operationId: 'retrieveSentryRiskData',
    },
  })
  .get('/rest/v1/neo/sentry/:asteroid_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.retrieveSentryRiskDataByIdParams,
    response: { 200: 'SentryImpactRiskObject', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['neosentry'],
      summary: 'Retrieve Sentry (Impact Risk ) Near Earth Objectby ID ',
      description: 'Retrieves Sentry Near Earth Object by ID',
      operationId: 'retrieveSentryRiskDataById',
    },
  })
  .get('/rest/v1/neo/:asteroid_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.retrieveNearEarthObjectByIdParams,
    response: { 200: 'NearEarthObject', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['neo'],
      summary: 'Find Near Earth Objects by id',
      description: 'Retrieve a Near Earth Objects with a given id',
      operationId: 'retrieveNearEarthObjectById',
    },
  })
  .get('/rest/v1/stats', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Statistics', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['stats'],
      summary: 'Get the Near Earth Object data set totals',
      description: 'retrieveCurrentNeoStatistics',
      operationId: 'retrieveCurrentNeoStatistics',
    },
  })

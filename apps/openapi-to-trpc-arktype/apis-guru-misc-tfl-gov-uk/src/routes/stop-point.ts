import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  SystemObjectSchema,
  TflApiPresentationEntitiesArrivalDepartureSchema,
  TflApiPresentationEntitiesDisruptedPointSchema,
  TflApiPresentationEntitiesLineServiceTypeSchema,
  TflApiPresentationEntitiesModeSchema,
  TflApiPresentationEntitiesPlaceSchema,
  TflApiPresentationEntitiesPredictionSchema,
  TflApiPresentationEntitiesSearchResponseSchema,
  TflApiPresentationEntitiesStopPointCategorySchema,
  TflApiPresentationEntitiesStopPointRouteSectionSchema,
  TflApiPresentationEntitiesStopPointSchema,
  TflApiPresentationEntitiesStopPointsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const StopPointRouter = t.router({
  getStopPoint: t.procedure
    .input(
      type({
        stopTypes: 'string[]',
        'radius?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'useStopPointHierarchy?': 'boolean',
        'modes?': 'string[]',
        'categories?': 'string[]',
        'returnLines?': 'boolean',
        'location.lat': 'number',
        'location.lon': 'number',
      }),
    )
    .output(TflApiPresentationEntitiesStopPointsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointMetaCategories: t.procedure
    .output(type(TflApiPresentationEntitiesStopPointCategorySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointMetaModes: t.procedure
    .output(type(TflApiPresentationEntitiesModeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointMetaStopTypes: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStopPointModeModes: t.procedure
    .input(
      type({
        modes: 'string[]',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(TflApiPresentationEntitiesStopPointsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointModeModesDisruption: t.procedure
    .input(type({ modes: 'string[]', 'includeRouteBlockedStops?': 'boolean' }))
    .output(type(TflApiPresentationEntitiesDisruptedPointSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointSearch: t.procedure
    .input(
      type({
        query: 'string',
        'modes?': 'string[]',
        'faresOnly?': 'boolean',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'lines?': 'string[]',
        'includeHubs?': 'boolean',
        'tflOperatedNationalRailStationsOnly?': 'boolean',
      }),
    )
    .output(TflApiPresentationEntitiesSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointSearchQuery: t.procedure
    .input(
      type({
        query: 'string',
        'modes?': 'string[]',
        'faresOnly?': 'boolean',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'lines?': 'string[]',
        'includeHubs?': 'boolean',
        'tflOperatedNationalRailStationsOnly?': 'boolean',
      }),
    )
    .output(TflApiPresentationEntitiesSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointServiceTypes: t.procedure
    .input(type({ id: 'string', 'lineIds?': 'string[]', 'modes?': 'string[]' }))
    .output(type(TflApiPresentationEntitiesLineServiceTypeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointSmsId: t.procedure
    .input(type({ id: 'string', 'output?': 'string' }))
    .output(SystemObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointTypeTypes: t.procedure
    .input(type({ types: 'string[]' }))
    .output(type(TflApiPresentationEntitiesStopPointSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointTypeTypesPagePage: t.procedure
    .input(
      type({
        types: 'string[]',
        page: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(TflApiPresentationEntitiesStopPointSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointIds: t.procedure
    .input(type({ ids: 'string[]', 'includeCrowdingData?': 'boolean' }))
    .output(type(TflApiPresentationEntitiesStopPointSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointIdsDisruption: t.procedure
    .input(
      type({
        ids: 'string[]',
        'getFamily?': 'boolean',
        'includeRouteBlockedStops?': 'boolean',
        'flattenResponse?': 'boolean',
      }),
    )
    .output(type(TflApiPresentationEntitiesDisruptedPointSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointIdArrivalDepartures: t.procedure
    .input(type({ id: 'string', lineIds: 'string[]' }))
    .output(type(TflApiPresentationEntitiesArrivalDepartureSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointIdArrivals: t.procedure
    .input(type({ id: 'string' }))
    .output(type(TflApiPresentationEntitiesPredictionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointIdCanReachOnLineLineId: t.procedure
    .input(
      type({
        id: 'string',
        lineId: 'string',
        'serviceTypes?': type("'Regular' | 'Night'").array(),
      }),
    )
    .output(type(TflApiPresentationEntitiesStopPointSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointIdCrowdingLine: t.procedure
    .input(type({ id: 'string', line: 'string', direction: "'inbound' | 'outbound' | 'all'" }))
    .output(type(TflApiPresentationEntitiesStopPointSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointIdDirectionToToStopPointId: t.procedure
    .input(type({ id: 'string', toStopPointId: 'string', 'lineId?': 'string' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointIdRoute: t.procedure
    .input(type({ id: 'string', 'serviceTypes?': type("'Regular' | 'Night'").array() }))
    .output(type(TflApiPresentationEntitiesStopPointRouteSectionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointIdPlaceTypes: t.procedure
    .input(type({ id: 'string', placeTypes: 'string[]' }))
    .output(type(TflApiPresentationEntitiesPlaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointStopPointIdCarParks: t.procedure
    .input(type({ stopPointId: 'string' }))
    .output(type(TflApiPresentationEntitiesPlaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointStopPointIdTaxiRanks: t.procedure
    .input(type({ stopPointId: 'string' }))
    .output(type(TflApiPresentationEntitiesPlaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  TflApiPresentationEntitiesDisruptionSchema,
  TflApiPresentationEntitiesLineSchema,
  TflApiPresentationEntitiesModeSchema,
  TflApiPresentationEntitiesPredictionSchema,
  TflApiPresentationEntitiesRouteSearchResponseSchema,
  TflApiPresentationEntitiesRouteSequenceSchema,
  TflApiPresentationEntitiesStatusSeveritySchema,
  TflApiPresentationEntitiesStopPointSchema,
  TflApiPresentationEntitiesTimetableResponseSchema,
} from '../components'

const t = initTRPC.create()

export const LineRouter = t.router({
  getLineMetaDisruptionCategories: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLineMetaModes: t.procedure
    .output(type(TflApiPresentationEntitiesModeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineMetaServiceTypes: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLineMetaSeverity: t.procedure
    .output(type(TflApiPresentationEntitiesStatusSeveritySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineModeModes: t.procedure
    .input(type({ modes: 'string[]' }))
    .output(type(TflApiPresentationEntitiesLineSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineModeModesDisruption: t.procedure
    .input(type({ modes: 'string[]' }))
    .output(type(TflApiPresentationEntitiesDisruptionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineModeModesRoute: t.procedure
    .input(type({ modes: 'string[]', 'serviceTypes?': type("'Regular' | 'Night'").array() }))
    .output(type(TflApiPresentationEntitiesLineSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineModeModesStatus: t.procedure
    .input(type({ modes: 'string[]', 'detail?': 'boolean', 'severityLevel?': 'string' }))
    .output(type(TflApiPresentationEntitiesLineSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineRoute: t.procedure
    .input(type({ 'serviceTypes?': type("'Regular' | 'Night'").array() }))
    .output(type(TflApiPresentationEntitiesLineSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineSearchQuery: t.procedure
    .input(
      type({
        query: 'string',
        'modes?': 'string[]',
        'serviceTypes?': type("'Regular' | 'Night'").array(),
      }),
    )
    .output(TflApiPresentationEntitiesRouteSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineStatusSeverity: t.procedure
    .input(type({ severity: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(TflApiPresentationEntitiesLineSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIds: t.procedure
    .input(type({ ids: 'string[]' }))
    .output(type(TflApiPresentationEntitiesLineSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIdsArrivalsStopPointId: t.procedure
    .input(
      type({
        ids: 'string[]',
        stopPointId: 'string',
        'direction?': "'inbound' | 'outbound' | 'all'",
        'destinationStationId?': 'string',
      }),
    )
    .output(type(TflApiPresentationEntitiesPredictionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIdsDisruption: t.procedure
    .input(type({ ids: 'string[]' }))
    .output(type(TflApiPresentationEntitiesDisruptionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIdsRoute: t.procedure
    .input(type({ ids: 'string[]', 'serviceTypes?': type("'Regular' | 'Night'").array() }))
    .output(type(TflApiPresentationEntitiesLineSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIdsStatus: t.procedure
    .input(type({ ids: 'string[]', 'detail?': 'boolean' }))
    .output(type(TflApiPresentationEntitiesLineSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIdsStatusStartDateToEndDate: t.procedure
    .input(
      type({
        ids: 'string[]',
        'detail?': 'boolean',
        startDate: 'string',
        endDate: 'string',
        'dateRange.startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'dateRange.endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        StartDate: 'string',
        EndDate: 'string',
      }),
    )
    .output(type(TflApiPresentationEntitiesLineSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIdRouteSequenceDirection: t.procedure
    .input(
      type({
        id: 'string',
        direction: "'inbound' | 'outbound' | 'all'",
        'serviceTypes?': type("'Regular' | 'Night'").array(),
        'excludeCrowding?': 'boolean',
      }),
    )
    .output(TflApiPresentationEntitiesRouteSequenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIdStopPoints: t.procedure
    .input(type({ id: 'string', 'tflOperatedNationalRailStationsOnly?': 'boolean' }))
    .output(type(TflApiPresentationEntitiesStopPointSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIdTimetableFromStopPointId: t.procedure
    .input(type({ fromStopPointId: 'string', id: 'string' }))
    .output(TflApiPresentationEntitiesTimetableResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIdTimetableFromStopPointIdToToStopPointId: t.procedure
    .input(type({ fromStopPointId: 'string', id: 'string', toStopPointId: 'string' }))
    .output(TflApiPresentationEntitiesTimetableResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

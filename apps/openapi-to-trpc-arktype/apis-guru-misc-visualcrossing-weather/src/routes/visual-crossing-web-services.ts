import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const VisualCrossingWebServicesRouter = t.router({
  getVisualCrossingWebServicesRestServicesTimelineLocation: t.procedure
    .input(
      type({
        location: 'string',
        'contentType?': 'string',
        'unitGroup?': 'string',
        'include?': 'string',
        'lang?': 'string',
        key: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVisualCrossingWebServicesRestServicesTimelineLocationStartdate: t.procedure
    .input(
      type({
        location: 'string',
        startdate: 'string',
        'contentType?': 'string',
        'unitGroup?': 'string',
        'include?': 'string',
        'lang?': 'string',
        key: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVisualCrossingWebServicesRestServicesTimelineLocationStartdateEnddate: t.procedure
    .input(
      type({
        location: 'string',
        startdate: 'string',
        enddate: 'string',
        'contentType?': 'string',
        'unitGroup?': 'string',
        'include?': 'string',
        'lang?': 'string',
        key: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVisualCrossingWebServicesRestServicesWeatherdataForecast: t.procedure
    .input(
      type({
        'sendAsDatasource?': 'boolean',
        'allowAsynch?': 'boolean',
        'shortColumnNames?': 'boolean',
        'locations?': 'string',
        'aggregateHours?': 'string',
        'contentType?': 'string',
        'unitGroup?': 'string',
        'key?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVisualCrossingWebServicesRestServicesWeatherdataHistory: t.procedure
    .input(
      type({
        'maxDistance?': 'string',
        'shortColumnNames?': 'boolean',
        'endDateTime?': 'string',
        'aggregateHours?': 'string',
        'collectStationContributions?': 'boolean',
        'startDateTime?': 'string',
        'maxStations?': 'string',
        'allowAsynch?': 'boolean',
        'locations?': 'string',
        'includeNormals?': 'boolean',
        'contentType?': 'string',
        'unitGroup?': 'string',
        'key?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

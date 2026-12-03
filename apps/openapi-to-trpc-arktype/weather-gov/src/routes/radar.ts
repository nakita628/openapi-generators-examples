import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ISO8601DurationSchema, ISO8601IntervalSchema } from '../components'

const t = initTRPC.create()

export const radarRouter = t.router({
  getRadarServers: t.procedure
    .input(type({ 'reportingHost?': 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRadarServersId: t.procedure
    .input(type({ id: 'string', 'reportingHost?': 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRadarSpgds: t.procedure
    .input(type({ 'published?': ISO8601IntervalSchema }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRadarStations: t.procedure
    .input(
      type({
        'stationType?': type(type('string').and(/^[A-Za-z0-9-]+$/)).array(),
        'reportingHost?': 'string',
        'host?': 'string',
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRadarStationsStationId: t.procedure
    .input(type({ stationId: 'string', 'reportingHost?': 'string', 'host?': 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRadarStationsStationIdAlarms: t.procedure
    .input(type({ stationId: 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRadarQueuesHost: t.procedure
    .input(
      type({
        host: "'rds' | 'tds'",
        'limit?': 'number.integer >= 1 & number.integer <= 50000',
        'arrived?': ISO8601IntervalSchema,
        'created?': ISO8601IntervalSchema,
        'published?': ISO8601IntervalSchema,
        'station?': 'string',
        'type?': 'string',
        'feed?': 'string',
        'resolution?': 'number.integer >= 1',
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRadarProfilersStationId: t.procedure
    .input(
      type({
        stationId: 'string',
        'time?': ISO8601IntervalSchema,
        'interval?': ISO8601DurationSchema,
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

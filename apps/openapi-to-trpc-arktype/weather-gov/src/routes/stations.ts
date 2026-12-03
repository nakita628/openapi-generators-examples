import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AreaCodeSchema,
  DateSchema,
  ObservationCollectionGeoJsonSchema,
  ObservationGeoJsonSchema,
  ObservationStationCollectionGeoJsonSchema,
  ObservationStationGeoJsonSchema,
  TimeSchema,
} from '../components'

const t = initTRPC.create()

export const stationsRouter = t.router({
  getStationsStationIdObservations: t.procedure
    .input(
      type({
        stationId: 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'cursor?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
      }),
    )
    .output(ObservationCollectionGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStationsStationIdObservationsLatest: t.procedure
    .input(type({ stationId: 'string', 'require_qc?': 'boolean' }))
    .output(ObservationGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStationsStationIdObservationsTime: t.procedure
    .input(
      type({
        stationId: 'string',
        time: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(ObservationGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStationsStationIdTafs: t.procedure
    .input(type({ stationId: 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStationsStationIdTafsDateTime: t.procedure
    .input(type({ stationId: 'string', date: DateSchema, time: TimeSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStations: t.procedure
    .input(
      type({
        'id?': 'string[]',
        'state?': type(AreaCodeSchema).array(),
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'cursor?': 'string',
      }),
    )
    .output(ObservationStationCollectionGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStationsStationId: t.procedure
    .input(type({ stationId: 'string' }))
    .output(ObservationStationGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

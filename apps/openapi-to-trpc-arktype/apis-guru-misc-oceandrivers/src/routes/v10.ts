import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const v10Router = t.router({
  getV10CompareStationStationName: t.procedure.input(type({ stationName: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV10GetAemetStationStationNamePeriod: t.procedure
    .input(type({ stationName: 'string', period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV10GetEasyWindEasywindId: t.procedure
    .input(type({ easywindId: 'string', period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV10GetEventStationsEventId: t.procedure.input(type({ eventId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV10GetForecastPointsYatchclubidLanguageLanguage: t.procedure
    .input(type({ yatchclubid: 'string', language: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV10GetForecastTimeSeriesLatitudeLongitude: t.procedure
    .input(
      type({
        latitude: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        longitude: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'inittime?': 'string',
        'endtime?': 'string',
        'days?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'hours?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        weather: 'string',
        'wave?': 'string',
        'entryid?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV10GetForecastTimeSeriesWrfLatitudeLongitude: t.procedure
    .input(
      type({
        latitude: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        longitude: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'inittime?': 'string',
        'endtime?': 'string',
        'days?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'hours?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        weather: 'string',
        'wave?': 'string',
        'entryid?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV10GetSocibWeatherStationStationNamePeriod: t.procedure
    .input(type({ stationName: 'string', period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV10GetWeatherDisplayStationName: t.procedure
    .input(type({ stationName: 'string', period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV10GetWebCams: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

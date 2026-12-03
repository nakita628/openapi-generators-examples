import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  Gridpoint12hForecastGeoJsonSchema,
  GridpointForecastUnitsSchema,
  GridpointGeoJsonSchema,
  GridpointHourlyForecastGeoJsonSchema,
  NWSForecastOfficeIdSchema,
  ObservationStationCollectionGeoJsonSchema,
} from '../components'

const t = initTRPC.create()

export const gridpointsRouter = t.router({
  getGridpointsWfoXY: t.procedure
    .input(
      type({ wfo: NWSForecastOfficeIdSchema, x: 'number.integer >= 0', y: 'number.integer >= 0' }),
    )
    .output(GridpointGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGridpointsWfoXYForecast: t.procedure
    .input(
      type({
        wfo: NWSForecastOfficeIdSchema,
        x: 'number.integer >= 0',
        y: 'number.integer >= 0',
        'units?': GridpointForecastUnitsSchema,
      }),
    )
    .output(Gridpoint12hForecastGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGridpointsWfoXYForecastHourly: t.procedure
    .input(
      type({
        wfo: NWSForecastOfficeIdSchema,
        x: 'number.integer >= 0',
        y: 'number.integer >= 0',
        'units?': GridpointForecastUnitsSchema,
      }),
    )
    .output(GridpointHourlyForecastGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGridpointsWfoXYStations: t.procedure
    .input(
      type({
        wfo: NWSForecastOfficeIdSchema,
        x: 'number.integer >= 0',
        y: 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
      }),
    )
    .output(ObservationStationCollectionGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ForecastResultSchema } from '../components'

const t = initTRPC.create()

export const forecastRouter = t.router({
  getForecast: t.procedure
    .input(
      type({
        lat: type('number').describe('latitude, from -90.00 to 90.00'),
        lng: type('number').describe('longitude, from -180.00 to 180.00'),
        'alt?': type('number').describe(
          'Altitude in meters, from 0 to 10000m, 0m by default. If provided the altitude correction factor will be applied to clear sky sea level UV Index value.',
        ),
        'ozone?': type('number').describe(
          'Ozone in du (Dobson Units), from 100 to 550du, the latest forecast from OMI dataset is used by default.',
        ),
        'dt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'UTC datetime in ISO-8601 format, now by default. Use that parameter to get UV Index Forecast for any point in time.',
        ),
      }),
    )
    .output(type(ForecastResultSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

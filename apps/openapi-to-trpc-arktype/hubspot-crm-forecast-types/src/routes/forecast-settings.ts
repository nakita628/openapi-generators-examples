import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ForecastTypeSettingPublicResponseSchema } from '../components'

const t = initTRPC.create()

export const forecastSettingsRouter = t.router({
  getForecastSettings202609ForecastTypes: t.procedure
    .output(ForecastTypeSettingPublicResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getForecastSettings202609ForecastTypesForecastTypeId: t.procedure
    .input(
      type({
        forecastTypeId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ForecastTypeSettingPublicResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateWhatIfForecastRequestSchema,
  CreateWhatIfForecastResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastCreateWhatIfForecastRouter = t.router({
  postXAmzTargetAmazonForecastCreateWhatIfForecast: t.procedure
    .input(CreateWhatIfForecastRequestSchema)
    .output(CreateWhatIfForecastResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

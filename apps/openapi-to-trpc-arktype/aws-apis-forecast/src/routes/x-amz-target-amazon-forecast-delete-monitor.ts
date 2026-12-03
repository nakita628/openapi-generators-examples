import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteMonitorRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDeleteMonitorRouter = t.router({
  postXAmzTargetAmazonForecastDeleteMonitor: t.procedure
    .input(DeleteMonitorRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

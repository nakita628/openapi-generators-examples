import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteCollectorRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DeleteFleetAdvisorCollectorRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorCollector: t.procedure
    .input(DeleteCollectorRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

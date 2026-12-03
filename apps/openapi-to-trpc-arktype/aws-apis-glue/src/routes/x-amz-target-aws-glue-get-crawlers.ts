import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetCrawlersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetCrawlersRouter = t.router({
  postXAmzTargetAWSGlueGetCrawlers: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(GetCrawlersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

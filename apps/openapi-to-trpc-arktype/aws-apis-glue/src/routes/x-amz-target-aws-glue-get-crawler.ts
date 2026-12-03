import { initTRPC, TRPCError } from '@trpc/server'
import { GetCrawlerRequestSchema, GetCrawlerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetCrawlerRouter = t.router({
  postXAmzTargetAWSGlueGetCrawler: t.procedure
    .input(GetCrawlerRequestSchema)
    .output(GetCrawlerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

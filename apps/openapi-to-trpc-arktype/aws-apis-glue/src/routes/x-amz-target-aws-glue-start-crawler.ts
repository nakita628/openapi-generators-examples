import { initTRPC, TRPCError } from '@trpc/server'
import { StartCrawlerRequestSchema, StartCrawlerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueStartCrawlerRouter = t.router({
  postXAmzTargetAWSGlueStartCrawler: t.procedure
    .input(StartCrawlerRequestSchema)
    .output(StartCrawlerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

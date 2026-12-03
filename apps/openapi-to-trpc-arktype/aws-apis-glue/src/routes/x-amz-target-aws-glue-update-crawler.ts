import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateCrawlerRequestSchema, UpdateCrawlerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateCrawlerRouter = t.router({
  postXAmzTargetAWSGlueUpdateCrawler: t.procedure
    .input(UpdateCrawlerRequestSchema)
    .output(UpdateCrawlerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

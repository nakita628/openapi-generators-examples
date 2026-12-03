import { initTRPC, TRPCError } from '@trpc/server'
import { CreateBucketRequestSchema, CreateBucketResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateBucketRouter = t.router({
  postXAmzTargetLightsail20161128CreateBucket: t.procedure
    .input(CreateBucketRequestSchema)
    .output(CreateBucketResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

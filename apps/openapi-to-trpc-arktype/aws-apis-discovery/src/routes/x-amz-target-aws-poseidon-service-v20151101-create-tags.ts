import { initTRPC, TRPCError } from '@trpc/server'
import { CreateTagsRequestSchema, CreateTagsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101CreateTagsRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101CreateTags: t.procedure
    .input(CreateTagsRequestSchema)
    .output(CreateTagsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

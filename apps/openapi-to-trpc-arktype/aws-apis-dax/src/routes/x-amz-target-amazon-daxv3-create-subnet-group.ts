import { initTRPC, TRPCError } from '@trpc/server'
import { CreateSubnetGroupRequestSchema, CreateSubnetGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDAXV3CreateSubnetGroupRouter = t.router({
  postXAmzTargetAmazonDAXV3CreateSubnetGroup: t.procedure
    .input(CreateSubnetGroupRequestSchema)
    .output(CreateSubnetGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

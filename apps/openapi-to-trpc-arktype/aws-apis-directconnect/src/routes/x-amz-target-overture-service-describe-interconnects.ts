import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeInterconnectsRequestSchema, InterconnectsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDescribeInterconnectsRouter = t.router({
  postXAmzTargetOvertureServiceDescribeInterconnects: t.procedure
    .input(DescribeInterconnectsRequestSchema)
    .output(InterconnectsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

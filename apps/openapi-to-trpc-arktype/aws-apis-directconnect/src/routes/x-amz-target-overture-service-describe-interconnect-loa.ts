import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeInterconnectLoaRequestSchema,
  DescribeInterconnectLoaResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDescribeInterconnectLoaRouter = t.router({
  postXAmzTargetOvertureServiceDescribeInterconnectLoa: t.procedure
    .input(DescribeInterconnectLoaRequestSchema)
    .output(DescribeInterconnectLoaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeNodeAssociationStatusRequestSchema,
  DescribeNodeAssociationStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorksCMV20161101DescribeNodeAssociationStatusRouter = t.router({
  postXAmzTargetOpsWorksCMV20161101DescribeNodeAssociationStatus: t.procedure
    .input(DescribeNodeAssociationStatusRequestSchema)
    .output(DescribeNodeAssociationStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

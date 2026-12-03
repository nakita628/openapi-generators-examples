import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeAgreementRequestSchema, DescribeAgreementResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDescribeAgreementRouter = t.router({
  postXAmzTargetTransferServiceDescribeAgreement: t.procedure
    .input(DescribeAgreementRequestSchema)
    .output(DescribeAgreementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

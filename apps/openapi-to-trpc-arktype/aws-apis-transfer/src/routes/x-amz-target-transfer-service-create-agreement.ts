import { initTRPC, TRPCError } from '@trpc/server'
import { CreateAgreementRequestSchema, CreateAgreementResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceCreateAgreementRouter = t.router({
  postXAmzTargetTransferServiceCreateAgreement: t.procedure
    .input(CreateAgreementRequestSchema)
    .output(CreateAgreementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

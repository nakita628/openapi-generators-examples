import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateAgreementRequestSchema, UpdateAgreementResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceUpdateAgreementRouter = t.router({
  postXAmzTargetTransferServiceUpdateAgreement: t.procedure
    .input(UpdateAgreementRequestSchema)
    .output(UpdateAgreementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

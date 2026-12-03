import { initTRPC, TRPCError } from '@trpc/server'
import {
  AcceptDomainTransferFromAnotherAwsAccountRequestSchema,
  AcceptDomainTransferFromAnotherAwsAccountResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515AcceptDomainTransferFromAnotherAwsAccountRouter =
  t.router({
    postXAmzTargetRoute53DomainsV20140515AcceptDomainTransferFromAnotherAwsAccount: t.procedure
      .input(AcceptDomainTransferFromAnotherAwsAccountRequestSchema)
      .output(AcceptDomainTransferFromAnotherAwsAccountResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })

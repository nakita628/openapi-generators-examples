import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeSMBFileSharesInputSchema, DescribeSMBFileSharesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeSMBFileSharesRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeSMBFileShares: t.procedure
    .input(DescribeSMBFileSharesInputSchema)
    .output(DescribeSMBFileSharesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

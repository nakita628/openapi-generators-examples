import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListCertificatesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceListCertificatesRouter = t.router({
  postXAmzTargetTransferServiceListCertificates: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListCertificatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

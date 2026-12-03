import { initTRPC, TRPCError } from '@trpc/server'
import { ResolveCustomerRequestSchema, ResolveCustomerResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMPMeteringServiceResolveCustomerRouter = t.router({
  postXAmzTargetAWSMPMeteringServiceResolveCustomer: t.procedure
    .input(ResolveCustomerRequestSchema)
    .output(ResolveCustomerResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

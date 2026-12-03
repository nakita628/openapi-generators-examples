import { initTRPC, TRPCError } from '@trpc/server'
import { DisablePolicyTypeRequestSchema, DisablePolicyTypeResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128DisablePolicyTypeRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128DisablePolicyType: t.procedure
    .input(DisablePolicyTypeRequestSchema)
    .output(DisablePolicyTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

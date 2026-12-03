import { initTRPC, TRPCError } from '@trpc/server'
import {
  TestIdentityProviderRequestSchema,
  TestIdentityProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceTestIdentityProviderRouter = t.router({
  postXAmzTargetTransferServiceTestIdentityProvider: t.procedure
    .input(TestIdentityProviderRequestSchema)
    .output(TestIdentityProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

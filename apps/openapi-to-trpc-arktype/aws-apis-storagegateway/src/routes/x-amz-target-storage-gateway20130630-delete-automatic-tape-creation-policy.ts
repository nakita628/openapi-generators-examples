import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteAutomaticTapeCreationPolicyInputSchema,
  DeleteAutomaticTapeCreationPolicyOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DeleteAutomaticTapeCreationPolicyRouter = t.router({
  postXAmzTargetStorageGateway20130630DeleteAutomaticTapeCreationPolicy: t.procedure
    .input(DeleteAutomaticTapeCreationPolicyInputSchema)
    .output(DeleteAutomaticTapeCreationPolicyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

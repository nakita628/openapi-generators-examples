import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateAutomaticTapeCreationPolicyInputSchema,
  UpdateAutomaticTapeCreationPolicyOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630UpdateAutomaticTapeCreationPolicyRouter = t.router({
  postXAmzTargetStorageGateway20130630UpdateAutomaticTapeCreationPolicy: t.procedure
    .input(UpdateAutomaticTapeCreationPolicyInputSchema)
    .output(UpdateAutomaticTapeCreationPolicyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

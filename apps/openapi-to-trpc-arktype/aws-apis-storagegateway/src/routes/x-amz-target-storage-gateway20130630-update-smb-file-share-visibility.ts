import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateSMBFileShareVisibilityInputSchema,
  UpdateSMBFileShareVisibilityOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630UpdateSMBFileShareVisibilityRouter = t.router({
  postXAmzTargetStorageGateway20130630UpdateSMBFileShareVisibility: t.procedure
    .input(UpdateSMBFileShareVisibilityInputSchema)
    .output(UpdateSMBFileShareVisibilityOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

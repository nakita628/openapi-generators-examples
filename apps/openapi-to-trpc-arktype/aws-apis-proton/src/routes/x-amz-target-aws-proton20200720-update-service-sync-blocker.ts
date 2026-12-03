import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateServiceSyncBlockerInputSchema,
  UpdateServiceSyncBlockerOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720UpdateServiceSyncBlockerRouter = t.router({
  postXAmzTargetAwsProton20200720UpdateServiceSyncBlocker: t.procedure
    .input(UpdateServiceSyncBlockerInputSchema)
    .output(UpdateServiceSyncBlockerOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

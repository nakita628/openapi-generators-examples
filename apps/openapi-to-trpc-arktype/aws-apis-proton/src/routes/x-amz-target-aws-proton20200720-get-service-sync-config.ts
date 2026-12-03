import { initTRPC, TRPCError } from '@trpc/server'
import { GetServiceSyncConfigInputSchema, GetServiceSyncConfigOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720GetServiceSyncConfigRouter = t.router({
  postXAmzTargetAwsProton20200720GetServiceSyncConfig: t.procedure
    .input(GetServiceSyncConfigInputSchema)
    .output(GetServiceSyncConfigOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

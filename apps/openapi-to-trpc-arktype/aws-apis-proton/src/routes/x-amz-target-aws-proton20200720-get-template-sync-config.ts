import { initTRPC, TRPCError } from '@trpc/server'
import { GetTemplateSyncConfigInputSchema, GetTemplateSyncConfigOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720GetTemplateSyncConfigRouter = t.router({
  postXAmzTargetAwsProton20200720GetTemplateSyncConfig: t.procedure
    .input(GetTemplateSyncConfigInputSchema)
    .output(GetTemplateSyncConfigOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

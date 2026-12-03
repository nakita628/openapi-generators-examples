import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateTemplateSyncConfigInputSchema,
  UpdateTemplateSyncConfigOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720UpdateTemplateSyncConfigRouter = t.router({
  postXAmzTargetAwsProton20200720UpdateTemplateSyncConfig: t.procedure
    .input(UpdateTemplateSyncConfigInputSchema)
    .output(UpdateTemplateSyncConfigOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

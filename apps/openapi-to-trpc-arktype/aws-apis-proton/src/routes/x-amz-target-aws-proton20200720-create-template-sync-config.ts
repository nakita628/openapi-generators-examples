import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateTemplateSyncConfigInputSchema,
  CreateTemplateSyncConfigOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720CreateTemplateSyncConfigRouter = t.router({
  postXAmzTargetAwsProton20200720CreateTemplateSyncConfig: t.procedure
    .input(CreateTemplateSyncConfigInputSchema)
    .output(CreateTemplateSyncConfigOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

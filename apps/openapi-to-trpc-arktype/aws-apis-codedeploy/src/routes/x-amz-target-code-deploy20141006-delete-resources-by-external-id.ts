import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteResourcesByExternalIdInputSchema,
  DeleteResourcesByExternalIdOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006DeleteResourcesByExternalIdRouter = t.router({
  postXAmzTargetCodeDeploy20141006DeleteResourcesByExternalId: t.procedure
    .input(DeleteResourcesByExternalIdInputSchema)
    .output(DeleteResourcesByExternalIdOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

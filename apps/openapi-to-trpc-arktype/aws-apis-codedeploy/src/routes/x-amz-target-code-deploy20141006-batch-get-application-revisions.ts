import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchGetApplicationRevisionsInputSchema,
  BatchGetApplicationRevisionsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006BatchGetApplicationRevisionsRouter = t.router({
  postXAmzTargetCodeDeploy20141006BatchGetApplicationRevisions: t.procedure
    .input(BatchGetApplicationRevisionsInputSchema)
    .output(BatchGetApplicationRevisionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

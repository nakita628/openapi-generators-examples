import { initTRPC, TRPCError } from '@trpc/server'
import { ImportNotebookInputSchema, ImportNotebookOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaImportNotebookRouter = t.router({
  postXAmzTargetAmazonAthenaImportNotebook: t.procedure
    .input(ImportNotebookInputSchema)
    .output(ImportNotebookOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteNotebookInstanceInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteNotebookInstanceRouter = t.router({
  postXAmzTargetSageMakerDeleteNotebookInstance: t.procedure
    .input(DeleteNotebookInstanceInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

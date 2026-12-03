import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateNotebookInstanceInputSchema,
  UpdateNotebookInstanceOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateNotebookInstanceRouter = t.router({
  postXAmzTargetSageMakerUpdateNotebookInstance: t.procedure
    .input(UpdateNotebookInstanceInputSchema)
    .output(UpdateNotebookInstanceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

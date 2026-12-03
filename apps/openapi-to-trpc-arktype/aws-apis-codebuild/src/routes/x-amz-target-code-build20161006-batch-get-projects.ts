import { initTRPC, TRPCError } from '@trpc/server'
import { BatchGetProjectsInputSchema, BatchGetProjectsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006BatchGetProjectsRouter = t.router({
  postXAmzTargetCodeBuild20161006BatchGetProjects: t.procedure
    .input(BatchGetProjectsInputSchema)
    .output(BatchGetProjectsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

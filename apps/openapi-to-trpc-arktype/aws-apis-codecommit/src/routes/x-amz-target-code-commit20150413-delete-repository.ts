import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteRepositoryInputSchema, DeleteRepositoryOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413DeleteRepositoryRouter = t.router({
  postXAmzTargetCodeCommit20150413DeleteRepository: t.procedure
    .input(DeleteRepositoryInputSchema)
    .output(DeleteRepositoryOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

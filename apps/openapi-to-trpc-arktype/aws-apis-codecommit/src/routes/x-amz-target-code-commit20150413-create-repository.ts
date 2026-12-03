import { initTRPC, TRPCError } from '@trpc/server'
import { CreateRepositoryInputSchema, CreateRepositoryOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413CreateRepositoryRouter = t.router({
  postXAmzTargetCodeCommit20150413CreateRepository: t.procedure
    .input(CreateRepositoryInputSchema)
    .output(CreateRepositoryOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

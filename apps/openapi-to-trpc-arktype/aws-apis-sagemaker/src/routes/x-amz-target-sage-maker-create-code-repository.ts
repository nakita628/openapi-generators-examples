import { initTRPC, TRPCError } from '@trpc/server'
import { CreateCodeRepositoryInputSchema, CreateCodeRepositoryOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateCodeRepositoryRouter = t.router({
  postXAmzTargetSageMakerCreateCodeRepository: t.procedure
    .input(CreateCodeRepositoryInputSchema)
    .output(CreateCodeRepositoryOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

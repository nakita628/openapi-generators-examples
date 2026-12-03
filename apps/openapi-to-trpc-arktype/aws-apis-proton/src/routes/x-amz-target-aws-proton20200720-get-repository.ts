import { initTRPC, TRPCError } from '@trpc/server'
import { GetRepositoryInputSchema, GetRepositoryOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720GetRepositoryRouter = t.router({
  postXAmzTargetAwsProton20200720GetRepository: t.procedure
    .input(GetRepositoryInputSchema)
    .output(GetRepositoryOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

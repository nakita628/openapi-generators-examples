import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeCodeRepositoryInputSchema,
  DescribeCodeRepositoryOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeCodeRepositoryRouter = t.router({
  postXAmzTargetSageMakerDescribeCodeRepository: t.procedure
    .input(DescribeCodeRepositoryInputSchema)
    .output(DescribeCodeRepositoryOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

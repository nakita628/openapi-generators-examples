import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListBranchesOutputSchema, RepositoryNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413ListBranchesRouter = t.router({
  postXAmzTargetCodeCommit20150413ListBranches: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        repositoryName: type(RepositoryNameSchema).and(
          type('unknown').describe('The name of the repository that contains the branches.'),
        ),
      }),
    )
    .output(ListBranchesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

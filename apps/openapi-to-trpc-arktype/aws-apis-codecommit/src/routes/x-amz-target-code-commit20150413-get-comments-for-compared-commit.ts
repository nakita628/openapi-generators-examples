import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CommitIdSchema,
  GetCommentsForComparedCommitOutputSchema,
  RepositoryNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413GetCommentsForComparedCommitRouter = t.router({
  postXAmzTargetCodeCommit20150413GetCommentsForComparedCommit: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        repositoryName: type(RepositoryNameSchema).and(
          type('unknown').describe('The name of the repository where you want to compare commits.'),
        ),
        'beforeCommitId?': type(CommitIdSchema).and(
          type('unknown').describe(
            'To establish the directionality of the comparison, the full commit ID of the before commit.',
          ),
        ),
        afterCommitId: type(CommitIdSchema).and(
          type('unknown').describe(
            'To establish the directionality of the comparison, the full commit ID of the after commit.',
          ),
        ),
      }),
    )
    .output(GetCommentsForComparedCommitOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CommitIdSchema,
  GetCommentsForPullRequestOutputSchema,
  PullRequestIdSchema,
  RepositoryNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413GetCommentsForPullRequestRouter = t.router({
  postXAmzTargetCodeCommit20150413GetCommentsForPullRequest: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        pullRequestId: type(PullRequestIdSchema).and(
          type('unknown').describe(
            'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
          ),
        ),
        'repositoryName?': type(RepositoryNameSchema).and(
          type('unknown').describe('The name of the repository that contains the pull request.'),
        ),
        'beforeCommitId?': type(CommitIdSchema).and(
          type('unknown').describe(
            'The full commit ID of the commit in the destination branch that was the tip of the branch at the time the pull request was created.',
          ),
        ),
        'afterCommitId?': type(CommitIdSchema).and(
          type('unknown').describe(
            'The full commit ID of the commit in the source branch that was the tip of the branch at the time the comment was made.',
          ),
        ),
      }),
    )
    .output(GetCommentsForPullRequestOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

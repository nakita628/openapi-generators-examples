import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ArnSchema,
  ListPullRequestsOutputSchema,
  PullRequestStatusEnumSchema,
  RepositoryNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413ListPullRequestsRouter = t.router({
  postXAmzTargetCodeCommit20150413ListPullRequests: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        repositoryName: type(RepositoryNameSchema).and(
          type('unknown').describe(
            'The name of the repository for which you want to list pull requests.',
          ),
        ),
        'authorArn?': type(ArnSchema).and(
          type('unknown').describe(
            'Optional. The Amazon Resource Name (ARN) of the user who created the pull request. If used, this filters the results to pull requests created by that user.',
          ),
        ),
        'pullRequestStatus?': type(PullRequestStatusEnumSchema).and(
          type('unknown').describe(
            'Optional. The status of the pull request. If used, this refines the results to the pull requests that match the specified status.',
          ),
        ),
      }),
    )
    .output(ListPullRequestsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

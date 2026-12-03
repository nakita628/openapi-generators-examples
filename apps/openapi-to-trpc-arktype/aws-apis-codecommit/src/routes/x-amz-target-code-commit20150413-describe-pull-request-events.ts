import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ArnSchema,
  DescribePullRequestEventsOutputSchema,
  PullRequestEventTypeSchema,
  PullRequestIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413DescribePullRequestEventsRouter = t.router({
  postXAmzTargetCodeCommit20150413DescribePullRequestEvents: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        pullRequestId: type(PullRequestIdSchema).and(
          type('unknown').describe(
            'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
          ),
        ),
        'pullRequestEventType?': type(PullRequestEventTypeSchema).and(
          type('unknown').describe(
            'Optional. The pull request event type about which you want to return information.',
          ),
        ),
        'actorArn?': type(ArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the user whose actions resulted in the event. Examples include updating the pull request with more commits or changing the status of a pull request.',
          ),
        ),
      }),
    )
    .output(DescribePullRequestEventsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

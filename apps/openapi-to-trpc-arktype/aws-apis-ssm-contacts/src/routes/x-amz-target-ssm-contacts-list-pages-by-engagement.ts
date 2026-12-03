import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListPagesByEngagementResultSchema, SsmContactsArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsListPagesByEngagementRouter = t.router({
  postXAmzTargetSSMContactsListPagesByEngagement: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        EngagementId: type(SsmContactsArnSchema).and(
          type('unknown').describe('The Amazon Resource Name (ARN) of the engagement.'),
        ),
      }),
    )
    .output(ListPagesByEngagementResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

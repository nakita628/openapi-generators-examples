import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BooleanSchema,
  EntityIdSchema,
  ListReviewPolicyResultsForHITResponseSchema,
  ReviewPolicyLevelListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117ListReviewPolicyResultsForHITRouter = t.router(
  {
    postXAmzTargetMTurkRequesterServiceV20170117ListReviewPolicyResultsForHIT: t.procedure
      .input(
        type({
          'MaxResults?': 'string',
          'NextToken?': 'string',
          HITId: type(EntityIdSchema).and(
            type('unknown').describe(
              'The unique identifier of the HIT to retrieve review results for.',
            ),
          ),
          'PolicyLevels?': type(ReviewPolicyLevelListSchema).and(
            type('unknown').describe(
              ' The Policy Level(s) to retrieve review results for - HIT or Assignment. If omitted, the default behavior is to retrieve all data for both policy levels. For a list of all the described policies, see Review Policies. ',
            ),
          ),
          'RetrieveActions?': type(BooleanSchema).and(
            type('unknown').describe(
              ' Specify if the operation should retrieve a list of the actions taken executing the Review Policies and their outcomes. ',
            ),
          ),
          'RetrieveResults?': type(BooleanSchema).and(
            type('unknown').describe(
              ' Specify if the operation should retrieve a list of the results computed by the Review Policies. ',
            ),
          ),
        }),
      )
      .output(ListReviewPolicyResultsForHITResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)

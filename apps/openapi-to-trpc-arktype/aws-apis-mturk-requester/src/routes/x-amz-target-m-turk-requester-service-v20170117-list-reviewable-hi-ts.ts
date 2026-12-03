import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EntityIdSchema,
  ListReviewableHITsResponseSchema,
  ReviewableHITStatusSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117ListReviewableHITsRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117ListReviewableHITs: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'HITTypeId?': type(EntityIdSchema).and(
          type('unknown').describe(
            ' The ID of the HIT type of the HITs to consider for the query. If not specified, all HITs for the Reviewer are considered ',
          ),
        ),
        'Status?': type(ReviewableHITStatusSchema).and(
          type('unknown').describe(
            ' Can be either <code>Reviewable</code> or <code>Reviewing</code>. Reviewable is the default value. ',
          ),
        ),
      }),
    )
    .output(ListReviewableHITsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

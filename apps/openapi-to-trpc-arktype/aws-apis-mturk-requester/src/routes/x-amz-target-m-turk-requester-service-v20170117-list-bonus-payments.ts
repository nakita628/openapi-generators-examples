import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EntityIdSchema, ListBonusPaymentsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117ListBonusPaymentsRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117ListBonusPayments: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'HITId?': type(EntityIdSchema).and(
          type('unknown').describe(
            'The ID of the HIT associated with the bonus payments to retrieve. If not specified, all bonus payments for all assignments for the given HIT are returned. Either the HITId parameter or the AssignmentId parameter must be specified',
          ),
        ),
        'AssignmentId?': type(EntityIdSchema).and(
          type('unknown').describe(
            'The ID of the assignment associated with the bonus payments to retrieve. If specified, only bonus payments for the given assignment are returned. Either the HITId parameter or the AssignmentId parameter must be specified',
          ),
        ),
      }),
    )
    .output(ListBonusPaymentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

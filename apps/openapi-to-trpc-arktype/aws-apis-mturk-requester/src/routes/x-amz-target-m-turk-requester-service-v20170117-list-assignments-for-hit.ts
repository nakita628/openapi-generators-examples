import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssignmentStatusListSchema,
  EntityIdSchema,
  ListAssignmentsForHITResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117ListAssignmentsForHITRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117ListAssignmentsForHIT: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        HITId: type(EntityIdSchema).and(type('unknown').describe('The ID of the HIT.')),
        'AssignmentStatuses?': type(AssignmentStatusListSchema).and(
          type('unknown').describe(
            'The status of the assignments to return: Submitted | Approved | Rejected',
          ),
        ),
      }),
    )
    .output(ListAssignmentsForHITResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

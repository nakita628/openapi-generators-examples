import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EntityIdSchema, ListQualificationRequestsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117ListQualificationRequestsRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117ListQualificationRequests: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'QualificationTypeId?': type(EntityIdSchema).and(
          type('unknown').describe('The ID of the QualificationType.'),
        ),
      }),
    )
    .output(ListQualificationRequestsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

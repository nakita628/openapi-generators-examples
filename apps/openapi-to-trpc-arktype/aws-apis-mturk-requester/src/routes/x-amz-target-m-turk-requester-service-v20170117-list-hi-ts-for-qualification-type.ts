import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EntityIdSchema, ListHITsForQualificationTypeResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117ListHITsForQualificationTypeRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117ListHITsForQualificationType: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        QualificationTypeId: type(EntityIdSchema).and(
          type('unknown').describe(' The ID of the Qualification type to use when querying HITs. '),
        ),
      }),
    )
    .output(ListHITsForQualificationTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

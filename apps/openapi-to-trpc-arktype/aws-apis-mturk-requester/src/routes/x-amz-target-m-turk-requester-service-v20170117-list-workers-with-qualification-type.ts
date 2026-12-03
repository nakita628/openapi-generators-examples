import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EntityIdSchema,
  ListWorkersWithQualificationTypeResponseSchema,
  QualificationStatusSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117ListWorkersWithQualificationTypeRouter =
  t.router({
    postXAmzTargetMTurkRequesterServiceV20170117ListWorkersWithQualificationType: t.procedure
      .input(
        type({
          'MaxResults?': 'string',
          'NextToken?': 'string',
          QualificationTypeId: type(EntityIdSchema).and(
            type('unknown').describe(
              'The ID of the Qualification type of the Qualifications to return.',
            ),
          ),
          'Status?': type(QualificationStatusSchema).and(
            type('unknown').describe(
              ' The status of the Qualifications to return. Can be <code>Granted | Revoked</code>. ',
            ),
          ),
        }),
      )
      .output(ListWorkersWithQualificationTypeResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })

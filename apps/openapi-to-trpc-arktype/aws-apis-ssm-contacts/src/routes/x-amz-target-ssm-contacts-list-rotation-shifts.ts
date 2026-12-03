import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DateTimeSchema, ListRotationShiftsResultSchema, SsmContactsArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsListRotationShiftsRouter = t.router({
  postXAmzTargetSSMContactsListRotationShifts: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        RotationId: type(SsmContactsArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the rotation to retrieve shift information about. ',
          ),
        ),
        'StartTime?': type(DateTimeSchema).and(
          type('unknown').describe(
            'The date and time for the beginning of the time range to list shifts for.',
          ),
        ),
        EndTime: type(DateTimeSchema).and(
          type('unknown').describe(
            'The date and time for the end of the time range to list shifts for.',
          ),
        ),
      }),
    )
    .output(ListRotationShiftsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

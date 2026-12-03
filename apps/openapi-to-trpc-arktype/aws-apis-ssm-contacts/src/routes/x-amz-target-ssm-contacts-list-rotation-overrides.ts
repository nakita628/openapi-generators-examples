import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DateTimeSchema,
  ListRotationOverridesResultSchema,
  SsmContactsArnSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsListRotationOverridesRouter = t.router({
  postXAmzTargetSSMContactsListRotationOverrides: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        RotationId: type(SsmContactsArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the rotation to retrieve information about.',
          ),
        ),
        StartTime: type(DateTimeSchema).and(
          type('unknown').describe(
            'The date and time for the beginning of a time range for listing overrides.',
          ),
        ),
        EndTime: type(DateTimeSchema).and(
          type('unknown').describe(
            'The date and time for the end of a time range for listing overrides.',
          ),
        ),
      }),
    )
    .output(ListRotationOverridesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FlywheelFilterSchema, ListFlywheelsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ListFlywheelsRouter = t.router({
  postXAmzTargetComprehend20171127ListFlywheels: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filter?': type(FlywheelFilterSchema).and(
          type('unknown').describe(
            'Filters the flywheels that are returned. You can filter flywheels on their status, or the date and time that they were submitted. You can only set one filter at a time. ',
          ),
        ),
      }),
    )
    .output(ListFlywheelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

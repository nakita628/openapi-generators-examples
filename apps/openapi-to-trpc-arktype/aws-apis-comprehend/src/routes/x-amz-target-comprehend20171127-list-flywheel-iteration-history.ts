import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ComprehendFlywheelArnSchema,
  FlywheelIterationFilterSchema,
  ListFlywheelIterationHistoryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ListFlywheelIterationHistoryRouter = t.router({
  postXAmzTargetComprehend20171127ListFlywheelIterationHistory: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        FlywheelArn: type(ComprehendFlywheelArnSchema).and(
          type('unknown').describe('The ARN of the flywheel.'),
        ),
        'Filter?': type(FlywheelIterationFilterSchema).and(
          type('unknown').describe('Filter the flywheel iteration history based on creation time.'),
        ),
      }),
    )
    .output(ListFlywheelIterationHistoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

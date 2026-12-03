import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ExpressionSchema, SelectResourceConfigResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceSelectResourceConfigRouter = t.router({
  postXAmzTargetStarlingDoveServiceSelectResourceConfig: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        Expression: type(ExpressionSchema).and(
          type('unknown').describe('The SQL query <code>SELECT</code> command.'),
        ),
      }),
    )
    .output(SelectResourceConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

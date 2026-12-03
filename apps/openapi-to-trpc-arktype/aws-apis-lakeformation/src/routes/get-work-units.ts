import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetWorkUnitsResponseSchema } from '../components'

const t = initTRPC.create()

export const GetWorkUnitsRouter = t.router({
  postGetWorkUnits: t.procedure
    .input(
      type({
        'PageSize?': 'string',
        'NextToken?': 'string',
        QueryId: type('string')
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
          .describe('The ID of the plan query operation.'),
      }),
    )
    .output(GetWorkUnitsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

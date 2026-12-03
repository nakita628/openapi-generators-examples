import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetQueryStateResponseSchema } from '../components'

const t = initTRPC.create()

export const GetQueryStateRouter = t.router({
  postGetQueryState: t.procedure
    .input(
      type({
        QueryId: type('string')
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
          .describe('The ID of the plan query operation.'),
      }),
    )
    .output(GetQueryStateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

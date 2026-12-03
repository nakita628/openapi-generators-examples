import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetQueryStatisticsResponseSchema } from '../components'

const t = initTRPC.create()

export const GetQueryStatisticsRouter = t.router({
  postGetQueryStatistics: t.procedure
    .input(
      type({
        QueryId: type('string')
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
          .describe('The ID of the plan query operation.'),
      }),
    )
    .output(GetQueryStatisticsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListAnomalousLogGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const listLogAnomaliesRouter = t.router({
  postListLogAnomalies: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        InsightId: type('string')
          .and(/^[\w-]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(' The ID of the insight containing the log groups. '),
      }),
    )
    .output(ListAnomalousLogGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

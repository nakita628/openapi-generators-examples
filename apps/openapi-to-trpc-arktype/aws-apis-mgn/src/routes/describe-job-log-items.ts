import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeJobLogItemsResponseSchema } from '../components'

const t = initTRPC.create()

export const DescribeJobLogItemsRouter = t.router({
  postDescribeJobLogItems: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        jobID: type('string')
          .and(/^mgnjob-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))
          .describe('Request to describe Job log job ID.'),
      }),
    )
    .output(DescribeJobLogItemsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

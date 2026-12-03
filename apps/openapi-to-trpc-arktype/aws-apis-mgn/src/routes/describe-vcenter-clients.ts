import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeVcenterClientsResponseSchema } from '../components'

const t = initTRPC.create()

export const DescribeVcenterClientsRouter = t.router({
  getDescribeVcenterClients: t.procedure
    .input(
      type({
        'maxResults?': 'number.integer >= 1 & number.integer <= 1000',
        'nextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      }),
    )
    .output(DescribeVcenterClientsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

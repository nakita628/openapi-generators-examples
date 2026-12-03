import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListOrdersOutputSchema } from '../components'

const t = initTRPC.create()

export const listOrdersRouter = t.router({
  getListOrders: t.procedure
    .input(
      type({
        'OutpostIdentifierFilter?': type('string')
          .and(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters')),
        'NextToken?': type('string')
          .and(/^(\d+)##(\S+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The pagination token.'),
        'MaxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'The maximum page size.',
        ),
      }),
    )
    .output(ListOrdersOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

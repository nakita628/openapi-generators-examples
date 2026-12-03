import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RoutingNumberListSchema } from '../components'

const t = initTRPC.create()

export const routingNumbersRouter = t.router({
  getRoutingNumbers: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('Return the page of entries after this one.'),
        'limit?': type('number.integer >= 0').describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
        routing_number: type('string')
          .narrow((data, ctx) => [...data].length === 9 || ctx.mustBe('exactly 9 characters'))
          .describe('Filter financial institutions by routing number.'),
      }),
    )
    .output(RoutingNumberListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

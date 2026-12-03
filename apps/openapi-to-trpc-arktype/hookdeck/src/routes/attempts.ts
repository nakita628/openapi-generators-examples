import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EventAttemptPaginatedResultSchema, EventAttemptSchema } from '../components'

const t = initTRPC.create()

export const attemptsRouter = t.router({
  getAttempts: t.procedure
    .input(
      type({
        'event_id?': type(
          type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Event ID'),
        )
          .or(
            type(
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Event ID'),
            ).array(),
          )
          .describe('Event the attempt is associated with'),
        'order_by?': type("'created_at'")
          .or(type("'created_at'[]").and(type('unknown[] == 2')))
          .describe('Sort key(s)'),
        'dir?': type("'asc' | 'desc'")
          .or(type(type("'asc' | 'desc'").array()).and(type('unknown[] == 2')))
          .describe('Sort direction(s)'),
        'limit?': type('number.integer >= 0 & number.integer <= 255').describe('Result set size'),
        'next?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID to provide in the query to get the next set of results'),
        'prev?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID to provide in the query to get the previous set of results'),
      }),
    )
    .output(EventAttemptPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttemptsId: t.procedure
    .input(type({ id: type('string').describe('Attempt ID') }))
    .output(EventAttemptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

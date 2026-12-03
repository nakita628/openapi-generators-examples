import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetSessionTokenRouter = t.router({
  getActionGetSessionToken: t.procedure
    .input(
      type({
        'DurationSeconds?': 'number.integer >= 900 & number.integer <= 129600',
        'SerialNumber?': type('string')
          .and(/[\w+=\/:,.@-]*/)
          .narrow((data, ctx) => [...data].length >= 9 || ctx.mustBe('at least 9 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'TokenCode?': type('string')
          .and(/[\d]*/)
          .narrow((data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters')),
        Action: "'GetSessionToken'",
        Version: "'2011-06-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetSessionToken: t.procedure
    .input(type({ Action: "'GetSessionToken'", Version: "'2011-06-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

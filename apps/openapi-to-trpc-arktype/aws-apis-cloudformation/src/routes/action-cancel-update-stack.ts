import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionCancelUpdateStackRouter = t.router({
  getActionCancelUpdateStack: t.procedure
    .input(
      type({
        StackName: 'string',
        'ClientRequestToken?': type('string')
          .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        Action: "'CancelUpdateStack'",
        Version: "'2010-05-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCancelUpdateStack: t.procedure
    .input(type({ Action: "'CancelUpdateStack'", Version: "'2010-05-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

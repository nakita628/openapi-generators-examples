import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDecodeAuthorizationMessageRouter = t.router({
  getActionDecodeAuthorizationMessage: t.procedure
    .input(
      type({
        EncodedMessage: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 10240 || ctx.mustBe('at most 10240 characters'),
          ),
        Action: "'DecodeAuthorizationMessage'",
        Version: "'2011-06-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDecodeAuthorizationMessage: t.procedure
    .input(type({ Action: "'DecodeAuthorizationMessage'", Version: "'2011-06-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteAccountAliasRouter = t.router({
  getActionDeleteAccountAlias: t.procedure
    .input(
      type({
        AccountAlias: type('string')
          .and(/^[a-z0-9]([a-z0-9]|-(?!-)){1,61}[a-z0-9]$/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        Action: "'DeleteAccountAlias'",
        Version: "'2010-05-08'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteAccountAlias: t.procedure
    .input(type({ Action: "'DeleteAccountAlias'", Version: "'2010-05-08'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

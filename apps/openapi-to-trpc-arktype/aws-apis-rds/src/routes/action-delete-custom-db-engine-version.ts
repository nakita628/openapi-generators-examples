import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteCustomDBEngineVersionRouter = t.router({
  getActionDeleteCustomDBEngineVersion: t.procedure
    .input(
      type({
        Engine: type('string')
          .and(/^[A-Za-z0-9-]{1,35}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters')),
        EngineVersion: type('string')
          .and(/^[a-z0-9_.-]{1,60}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters')),
        Action: "'DeleteCustomDBEngineVersion'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteCustomDBEngineVersion: t.procedure
    .input(type({ Action: "'DeleteCustomDBEngineVersion'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

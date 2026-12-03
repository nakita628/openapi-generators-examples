import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionModifyCustomDBEngineVersionRouter = t.router({
  getActionModifyCustomDBEngineVersion: t.procedure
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
        'Description?': type('string')
          .and(/.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
        'Status?': "'available' | 'inactive' | 'inactive-except-restore'",
        Action: "'ModifyCustomDBEngineVersion'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyCustomDBEngineVersion: t.procedure
    .input(type({ Action: "'ModifyCustomDBEngineVersion'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

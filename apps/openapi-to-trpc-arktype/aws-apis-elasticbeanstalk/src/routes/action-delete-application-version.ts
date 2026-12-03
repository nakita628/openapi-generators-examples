import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteApplicationVersionRouter = t.router({
  getActionDeleteApplicationVersion: t.procedure
    .input(
      type({
        ApplicationName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        VersionLabel: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'DeleteSourceBundle?': 'boolean',
        Action: "'DeleteApplicationVersion'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteApplicationVersion: t.procedure
    .input(type({ Action: "'DeleteApplicationVersion'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionRebuildEnvironmentRouter = t.router({
  getActionRebuildEnvironment: t.procedure
    .input(
      type({
        'EnvironmentId?': 'string',
        'EnvironmentName?': type('string')
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
        Action: "'RebuildEnvironment'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRebuildEnvironment: t.procedure
    .input(type({ Action: "'RebuildEnvironment'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

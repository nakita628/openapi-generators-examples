import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionRetrieveEnvironmentInfoRouter = t.router({
  getActionRetrieveEnvironmentInfo: t.procedure
    .input(
      type({
        'EnvironmentId?': 'string',
        'EnvironmentName?': type('string')
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
        InfoType: "'tail' | 'bundle'",
        Action: "'RetrieveEnvironmentInfo'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRetrieveEnvironmentInfo: t.procedure
    .input(type({ Action: "'RetrieveEnvironmentInfo'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

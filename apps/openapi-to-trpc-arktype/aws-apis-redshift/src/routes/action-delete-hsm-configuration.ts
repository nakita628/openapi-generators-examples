import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteHsmConfigurationRouter = t.router({
  getActionDeleteHsmConfiguration: t.procedure
    .input(
      type({
        HsmConfigurationIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: "'DeleteHsmConfiguration'",
        Version: "'2012-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteHsmConfiguration: t.procedure
    .input(type({ Action: "'DeleteHsmConfiguration'", Version: "'2012-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

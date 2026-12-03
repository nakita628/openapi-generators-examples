import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ParameterSchema } from '../components'

const t = initTRPC.create()

export const ActionResetClusterParameterGroupRouter = t.router({
  getActionResetClusterParameterGroup: t.procedure
    .input(
      type({
        ParameterGroupName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ResetAllParameters?': 'boolean',
        'Parameters?': type(type(ParameterSchema).and('unknown')).array(),
        Action: "'ResetClusterParameterGroup'",
        Version: "'2012-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionResetClusterParameterGroup: t.procedure
    .input(type({ Action: "'ResetClusterParameterGroup'", Version: "'2012-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

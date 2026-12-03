import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ParameterSchema } from '../components'

const t = initTRPC.create()

export const ActionResetDBClusterParameterGroupRouter = t.router({
  getActionResetDBClusterParameterGroup: t.procedure
    .input(
      type({
        DBClusterParameterGroupName: 'string',
        'ResetAllParameters?': 'boolean',
        'Parameters?': type(type(ParameterSchema).and('unknown')).array(),
        Action: "'ResetDBClusterParameterGroup'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionResetDBClusterParameterGroup: t.procedure
    .input(type({ Action: "'ResetDBClusterParameterGroup'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

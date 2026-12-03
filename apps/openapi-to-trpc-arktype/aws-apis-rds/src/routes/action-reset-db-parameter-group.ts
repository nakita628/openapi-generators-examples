import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ParameterSchema } from '../components'

const t = initTRPC.create()

export const ActionResetDBParameterGroupRouter = t.router({
  getActionResetDBParameterGroup: t.procedure
    .input(
      type({
        DBParameterGroupName: 'string',
        'ResetAllParameters?': 'boolean',
        'Parameters?': type(type(ParameterSchema).and('unknown')).array(),
        Action: "'ResetDBParameterGroup'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionResetDBParameterGroup: t.procedure
    .input(type({ Action: "'ResetDBParameterGroup'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

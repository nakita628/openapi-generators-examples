import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ParameterSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyDBClusterParameterGroupRouter = t.router({
  getActionModifyDBClusterParameterGroup: t.procedure
    .input(
      type({
        DBClusterParameterGroupName: 'string',
        Parameters: type(type(ParameterSchema).and('unknown')).array(),
        Action: "'ModifyDBClusterParameterGroup'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBClusterParameterGroup: t.procedure
    .input(type({ Action: "'ModifyDBClusterParameterGroup'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

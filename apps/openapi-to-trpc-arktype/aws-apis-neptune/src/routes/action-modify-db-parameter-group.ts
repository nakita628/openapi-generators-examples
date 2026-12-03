import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ParameterSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyDBParameterGroupRouter = t.router({
  getActionModifyDBParameterGroup: t.procedure
    .input(
      type({
        DBParameterGroupName: 'string',
        Parameters: type(type(ParameterSchema).and('unknown')).array(),
        Action: "'ModifyDBParameterGroup'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBParameterGroup: t.procedure
    .input(type({ Action: "'ModifyDBParameterGroup'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

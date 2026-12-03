import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionRegisterDBProxyTargetsRouter = t.router({
  getActionRegisterDBProxyTargets: t.procedure
    .input(
      type({
        DBProxyName: 'string',
        'TargetGroupName?': 'string',
        'DBInstanceIdentifiers?': type(StringSchema).array(),
        'DBClusterIdentifiers?': type(StringSchema).array(),
        Action: "'RegisterDBProxyTargets'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRegisterDBProxyTargets: t.procedure
    .input(type({ Action: "'RegisterDBProxyTargets'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDeregisterDBProxyTargetsRouter = t.router({
  getActionDeregisterDBProxyTargets: t.procedure
    .input(
      type({
        DBProxyName: 'string',
        'TargetGroupName?': 'string',
        'DBInstanceIdentifiers?': type(StringSchema).array(),
        'DBClusterIdentifiers?': type(StringSchema).array(),
        Action: "'DeregisterDBProxyTargets'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeregisterDBProxyTargets: t.procedure
    .input(type({ Action: "'DeregisterDBProxyTargets'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

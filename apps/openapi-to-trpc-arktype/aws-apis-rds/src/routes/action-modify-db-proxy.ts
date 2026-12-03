import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema, UserAuthConfigSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyDBProxyRouter = t.router({
  getActionModifyDBProxy: t.procedure
    .input(
      type({
        DBProxyName: 'string',
        'NewDBProxyName?': 'string',
        'Auth?': type(UserAuthConfigSchema).array(),
        'RequireTLS?': 'boolean',
        'IdleClientTimeout?': 'number.integer',
        'DebugLogging?': 'boolean',
        'RoleArn?': 'string',
        'SecurityGroups?': type(StringSchema).array(),
        Action: "'ModifyDBProxy'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBProxy: t.procedure
    .input(type({ Action: "'ModifyDBProxy'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

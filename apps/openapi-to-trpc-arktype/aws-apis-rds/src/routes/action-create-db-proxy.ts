import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema, TagSchema, UserAuthConfigSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateDBProxyRouter = t.router({
  getActionCreateDBProxy: t.procedure
    .input(
      type({
        DBProxyName: 'string',
        EngineFamily: "'MYSQL' | 'POSTGRESQL' | 'SQLSERVER'",
        Auth: type(UserAuthConfigSchema).array(),
        RoleArn: 'string',
        VpcSubnetIds: type(StringSchema).array(),
        'VpcSecurityGroupIds?': type(StringSchema).array(),
        'RequireTLS?': 'boolean',
        'IdleClientTimeout?': 'number.integer',
        'DebugLogging?': 'boolean',
        'Tags?': type(type(TagSchema).and('unknown'))
          .array()
          .describe(
            'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          ),
        Action: "'CreateDBProxy'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDBProxy: t.procedure
    .input(type({ Action: "'CreateDBProxy'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

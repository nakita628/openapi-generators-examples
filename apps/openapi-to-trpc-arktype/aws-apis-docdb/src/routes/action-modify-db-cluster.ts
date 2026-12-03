import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LogTypeListSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyDBClusterRouter = t.router({
  getActionModifyDBCluster: t.procedure
    .input(
      type({
        DBClusterIdentifier: 'string',
        'NewDBClusterIdentifier?': 'string',
        'ApplyImmediately?': 'boolean',
        'BackupRetentionPeriod?': 'number.integer',
        'DBClusterParameterGroupName?': 'string',
        'VpcSecurityGroupIds?': type(type(StringSchema).and('unknown')).array(),
        'Port?': 'number.integer',
        'MasterUserPassword?': 'string',
        'PreferredBackupWindow?': 'string',
        'PreferredMaintenanceWindow?': 'string',
        'CloudwatchLogsExportConfiguration?': type({
          'EnableLogTypes?': type(LogTypeListSchema).and(
            type('unknown').describe('The list of log types to enable.'),
          ),
          'DisableLogTypes?': type(LogTypeListSchema).and(
            type('unknown').describe('The list of log types to disable.'),
          ),
        }).describe(
          '<p>The configuration setting for the log types to be enabled for export to Amazon CloudWatch Logs for a specific instance or cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs are exported (or not exported) to CloudWatch Logs. The values within these arrays depend on the engine that is being used.</p>',
        ),
        'EngineVersion?': 'string',
        'DeletionProtection?': 'boolean',
        Action: "'ModifyDBCluster'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBCluster: t.procedure
    .input(type({ Action: "'ModifyDBCluster'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

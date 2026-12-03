import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DoubleOptionalSchema, LogTypeListSchema, StringSchema } from '../components'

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
        'OptionGroupName?': 'string',
        'PreferredBackupWindow?': 'string',
        'PreferredMaintenanceWindow?': 'string',
        'EnableIAMDatabaseAuthentication?': 'boolean',
        'CloudwatchLogsExportConfiguration?': type({
          'EnableLogTypes?': type(LogTypeListSchema).and(
            type('unknown').describe('The list of log types to enable.'),
          ),
          'DisableLogTypes?': type(LogTypeListSchema).and(
            type('unknown').describe('The list of log types to disable.'),
          ),
        }).describe(
          '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs will be exported (or not exported) to CloudWatch Logs.</p>',
        ),
        'EngineVersion?': 'string',
        'AllowMajorVersionUpgrade?': 'boolean',
        'DBInstanceParameterGroupName?': 'string',
        'DeletionProtection?': 'boolean',
        'CopyTagsToSnapshot?': 'boolean',
        'ServerlessV2ScalingConfiguration?': type({
          'MinCapacity?': type(DoubleOptionalSchema).and(
            type('unknown').describe(
              'The minimum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 8, 8.5, 9, and so on.',
            ),
          ),
          'MaxCapacity?': type(DoubleOptionalSchema).and(
            type('unknown').describe(
              'The maximum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 40, 40.5, 41, and so on.',
            ),
          ),
        }).describe(
          '<p>Contains the scaling configuration of a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
        ),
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

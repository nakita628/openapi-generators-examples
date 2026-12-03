import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LogTypeListSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyDBInstanceRouter = t.router({
  getActionModifyDBInstance: t.procedure
    .input(
      type({
        DBInstanceIdentifier: 'string',
        'AllocatedStorage?': 'number.integer',
        'DBInstanceClass?': 'string',
        'DBSubnetGroupName?': 'string',
        'DBSecurityGroups?': type(type(StringSchema).and('unknown')).array(),
        'VpcSecurityGroupIds?': type(type(StringSchema).and('unknown')).array(),
        'ApplyImmediately?': 'boolean',
        'MasterUserPassword?': 'string',
        'DBParameterGroupName?': 'string',
        'BackupRetentionPeriod?': 'number.integer',
        'PreferredBackupWindow?': 'string',
        'PreferredMaintenanceWindow?': 'string',
        'MultiAZ?': 'boolean',
        'EngineVersion?': 'string',
        'AllowMajorVersionUpgrade?': 'boolean',
        'AutoMinorVersionUpgrade?': 'boolean',
        'LicenseModel?': 'string',
        'Iops?': 'number.integer',
        'OptionGroupName?': 'string',
        'NewDBInstanceIdentifier?': 'string',
        'StorageType?': 'string',
        'TdeCredentialArn?': 'string',
        'TdeCredentialPassword?': 'string',
        'CACertificateIdentifier?': 'string',
        'Domain?': 'string',
        'CopyTagsToSnapshot?': 'boolean',
        'MonitoringInterval?': 'number.integer',
        'DBPortNumber?': 'number.integer',
        'PubliclyAccessible?': 'boolean',
        'MonitoringRoleArn?': 'string',
        'DomainIAMRoleName?': 'string',
        'PromotionTier?': 'number.integer',
        'EnableIAMDatabaseAuthentication?': 'boolean',
        'EnablePerformanceInsights?': 'boolean',
        'PerformanceInsightsKMSKeyId?': 'string',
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
        'DeletionProtection?': 'boolean',
        Action: "'ModifyDBInstance'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBInstance: t.procedure
    .input(type({ Action: "'ModifyDBInstance'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

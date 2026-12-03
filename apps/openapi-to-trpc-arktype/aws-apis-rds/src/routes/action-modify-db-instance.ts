import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LogTypeListSchema, ProcessorFeatureSchema, StringSchema } from '../components'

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
        'DomainFqdn?': 'string',
        'DomainOu?': 'string',
        'DomainAuthSecretArn?': 'string',
        'DomainDnsIps?': type(StringSchema).array(),
        'CopyTagsToSnapshot?': 'boolean',
        'MonitoringInterval?': 'number.integer',
        'DBPortNumber?': 'number.integer',
        'PubliclyAccessible?': 'boolean',
        'MonitoringRoleArn?': 'string',
        'DomainIAMRoleName?': 'string',
        'DisableDomain?': 'boolean',
        'PromotionTier?': 'number.integer',
        'EnableIAMDatabaseAuthentication?': 'boolean',
        'EnablePerformanceInsights?': 'boolean',
        'PerformanceInsightsKMSKeyId?': 'string',
        'PerformanceInsightsRetentionPeriod?': 'number.integer',
        'CloudwatchLogsExportConfiguration?': type({
          'EnableLogTypes?': type(LogTypeListSchema).and(
            type('unknown').describe('The list of log types to enable.'),
          ),
          'DisableLogTypes?': type(LogTypeListSchema).and(
            type('unknown').describe('The list of log types to disable.'),
          ),
        }).describe(
          '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs will be exported (or not exported) to CloudWatch Logs. The values within these arrays depend on the DB engine being used.</p> <p>For more information about exporting CloudWatch Logs for Amazon RDS DB instances, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs </a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about exporting CloudWatch Logs for Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon Aurora User Guide</i>.</p>',
        ),
        'ProcessorFeatures?': type(type(ProcessorFeatureSchema).and('unknown')).array(),
        'UseDefaultProcessorFeatures?': 'boolean',
        'DeletionProtection?': 'boolean',
        'MaxAllocatedStorage?': 'number.integer',
        'CertificateRotationRestart?': 'boolean',
        'ReplicaMode?': "'open-read-only' | 'mounted'",
        'EnableCustomerOwnedIp?': 'boolean',
        'AwsBackupRecoveryPointArn?': type('string')
          .and(
            /^arn:aws[a-z-]*:backup:[-a-z0-9]+:[0-9]{12}:[-a-z]+:([a-z0-9\-]+:)?[a-z][a-z0-9\-]{0,255}$/,
          )
          .narrow((data, ctx) => [...data].length >= 43 || ctx.mustBe('at least 43 characters'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters')),
        'AutomationMode?': "'full' | 'all-paused'",
        'ResumeFullAutomationModeMinutes?': 'number.integer',
        'NetworkType?': 'string',
        'StorageThroughput?': 'number.integer',
        'ManageMasterUserPassword?': 'boolean',
        'RotateMasterUserPassword?': 'boolean',
        'MasterUserSecretKmsKeyId?': 'string',
        'Engine?': 'string',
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

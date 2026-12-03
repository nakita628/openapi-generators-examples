import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateDBInstanceRouter = t.router({
  getActionCreateDBInstance: t.procedure
    .input(
      type({
        'DBName?': 'string',
        DBInstanceIdentifier: 'string',
        'AllocatedStorage?': 'number.integer',
        DBInstanceClass: 'string',
        Engine: 'string',
        'MasterUsername?': 'string',
        'MasterUserPassword?': 'string',
        'DBSecurityGroups?': type(type(StringSchema).and('unknown')).array(),
        'VpcSecurityGroupIds?': type(type(StringSchema).and('unknown')).array(),
        'AvailabilityZone?': 'string',
        'DBSubnetGroupName?': 'string',
        'PreferredMaintenanceWindow?': 'string',
        'DBParameterGroupName?': 'string',
        'BackupRetentionPeriod?': 'number.integer',
        'PreferredBackupWindow?': 'string',
        'Port?': 'number.integer',
        'MultiAZ?': 'boolean',
        'EngineVersion?': 'string',
        'AutoMinorVersionUpgrade?': 'boolean',
        'LicenseModel?': 'string',
        'Iops?': 'number.integer',
        'OptionGroupName?': 'string',
        'CharacterSetName?': 'string',
        'PubliclyAccessible?': 'boolean',
        'Tags?': type(type(TagSchema).and('unknown')).array(),
        DBClusterIdentifier: 'string',
        'StorageType?': 'string',
        'TdeCredentialArn?': 'string',
        'TdeCredentialPassword?': 'string',
        'StorageEncrypted?': 'boolean',
        'KmsKeyId?': 'string',
        'Domain?': 'string',
        'CopyTagsToSnapshot?': 'boolean',
        'MonitoringInterval?': 'number.integer',
        'MonitoringRoleArn?': 'string',
        'DomainIAMRoleName?': 'string',
        'PromotionTier?': 'number.integer',
        'Timezone?': 'string',
        'EnableIAMDatabaseAuthentication?': 'boolean',
        'EnablePerformanceInsights?': 'boolean',
        'PerformanceInsightsKMSKeyId?': 'string',
        'EnableCloudwatchLogsExports?': type(StringSchema).array(),
        'DeletionProtection?': 'boolean',
        Action: "'CreateDBInstance'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDBInstance: t.procedure
    .input(type({ Action: "'CreateDBInstance'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

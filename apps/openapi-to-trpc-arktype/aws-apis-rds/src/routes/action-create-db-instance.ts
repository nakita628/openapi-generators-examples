import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProcessorFeatureSchema, StringSchema, TagSchema } from '../components'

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
        'NcharCharacterSetName?': 'string',
        'PubliclyAccessible?': 'boolean',
        'Tags?': type(type(TagSchema).and('unknown'))
          .array()
          .describe(
            'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          ),
        'DBClusterIdentifier?': 'string',
        'StorageType?': 'string',
        'TdeCredentialArn?': 'string',
        'TdeCredentialPassword?': 'string',
        'StorageEncrypted?': 'boolean',
        'KmsKeyId?': 'string',
        'Domain?': 'string',
        'DomainFqdn?': 'string',
        'DomainOu?': 'string',
        'DomainAuthSecretArn?': 'string',
        'DomainDnsIps?': type(StringSchema).array(),
        'CopyTagsToSnapshot?': 'boolean',
        'MonitoringInterval?': 'number.integer',
        'MonitoringRoleArn?': 'string',
        'DomainIAMRoleName?': 'string',
        'PromotionTier?': 'number.integer',
        'Timezone?': 'string',
        'EnableIAMDatabaseAuthentication?': 'boolean',
        'EnablePerformanceInsights?': 'boolean',
        'PerformanceInsightsKMSKeyId?': 'string',
        'PerformanceInsightsRetentionPeriod?': 'number.integer',
        'EnableCloudwatchLogsExports?': type(StringSchema).array(),
        'ProcessorFeatures?': type(type(ProcessorFeatureSchema).and('unknown')).array(),
        'DeletionProtection?': 'boolean',
        'MaxAllocatedStorage?': 'number.integer',
        'EnableCustomerOwnedIp?': 'boolean',
        'CustomIamInstanceProfile?': 'string',
        'BackupTarget?': 'string',
        'NetworkType?': 'string',
        'StorageThroughput?': 'number.integer',
        'ManageMasterUserPassword?': 'boolean',
        'MasterUserSecretKmsKeyId?': 'string',
        'CACertificateIdentifier?': 'string',
        'DBSystemId?': 'string',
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

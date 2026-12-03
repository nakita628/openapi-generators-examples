import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProcessorFeatureSchema, StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionRestoreDBInstanceFromS3Router = t.router({
  getActionRestoreDBInstanceFromS3: t.procedure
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
        'PubliclyAccessible?': 'boolean',
        'Tags?': type(type(TagSchema).and('unknown'))
          .array()
          .describe(
            'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          ),
        'StorageType?': 'string',
        'StorageEncrypted?': 'boolean',
        'KmsKeyId?': 'string',
        'CopyTagsToSnapshot?': 'boolean',
        'MonitoringInterval?': 'number.integer',
        'MonitoringRoleArn?': 'string',
        'EnableIAMDatabaseAuthentication?': 'boolean',
        SourceEngine: 'string',
        SourceEngineVersion: 'string',
        S3BucketName: 'string',
        'S3Prefix?': 'string',
        S3IngestionRoleArn: 'string',
        'EnablePerformanceInsights?': 'boolean',
        'PerformanceInsightsKMSKeyId?': 'string',
        'PerformanceInsightsRetentionPeriod?': 'number.integer',
        'EnableCloudwatchLogsExports?': type(StringSchema).array(),
        'ProcessorFeatures?': type(type(ProcessorFeatureSchema).and('unknown')).array(),
        'UseDefaultProcessorFeatures?': 'boolean',
        'DeletionProtection?': 'boolean',
        'MaxAllocatedStorage?': 'number.integer',
        'NetworkType?': 'string',
        'StorageThroughput?': 'number.integer',
        'ManageMasterUserPassword?': 'boolean',
        'MasterUserSecretKmsKeyId?': 'string',
        Action: "'RestoreDBInstanceFromS3'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRestoreDBInstanceFromS3: t.procedure
    .input(type({ Action: "'RestoreDBInstanceFromS3'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

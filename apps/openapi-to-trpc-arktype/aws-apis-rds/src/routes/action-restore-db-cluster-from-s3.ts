import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DoubleOptionalSchema, StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionRestoreDBClusterFromS3Router = t.router({
  getActionRestoreDBClusterFromS3: t.procedure
    .input(
      type({
        'AvailabilityZones?': type(type(StringSchema).and('unknown')).array(),
        'BackupRetentionPeriod?': 'number.integer',
        'CharacterSetName?': 'string',
        'DatabaseName?': 'string',
        DBClusterIdentifier: 'string',
        'DBClusterParameterGroupName?': 'string',
        'VpcSecurityGroupIds?': type(type(StringSchema).and('unknown')).array(),
        'DBSubnetGroupName?': 'string',
        Engine: 'string',
        'EngineVersion?': 'string',
        'Port?': 'number.integer',
        MasterUsername: 'string',
        'MasterUserPassword?': 'string',
        'OptionGroupName?': 'string',
        'PreferredBackupWindow?': 'string',
        'PreferredMaintenanceWindow?': 'string',
        'Tags?': type(type(TagSchema).and('unknown'))
          .array()
          .describe(
            'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          ),
        'StorageEncrypted?': 'boolean',
        'KmsKeyId?': 'string',
        'EnableIAMDatabaseAuthentication?': 'boolean',
        SourceEngine: 'string',
        SourceEngineVersion: 'string',
        S3BucketName: 'string',
        'S3Prefix?': 'string',
        S3IngestionRoleArn: 'string',
        'BacktrackWindow?': 'number.integer',
        'EnableCloudwatchLogsExports?': type(StringSchema).array(),
        'DeletionProtection?': 'boolean',
        'CopyTagsToSnapshot?': 'boolean',
        'Domain?': 'string',
        'DomainIAMRoleName?': 'string',
        'ServerlessV2ScalingConfiguration?': type({
          'MinCapacity?': type(DoubleOptionalSchema).and(
            type('unknown').describe(
              'The minimum number of Aurora capacity units (ACUs) for a DB instance in an Aurora Serverless v2 cluster. You can specify ACU values in half-step increments, such as 8, 8.5, 9, and so on. The smallest value that you can use is 0.5.',
            ),
          ),
          'MaxCapacity?': type(DoubleOptionalSchema).and(
            type('unknown').describe(
              'The maximum number of Aurora capacity units (ACUs) for a DB instance in an Aurora Serverless v2 cluster. You can specify ACU values in half-step increments, such as 40, 40.5, 41, and so on. The largest value that you can use is 128.',
            ),
          ),
        }).describe(
          '<p>Contains the scaling configuration of an Aurora Serverless v2 DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2.html">Using Amazon Aurora Serverless v2</a> in the <i>Amazon Aurora User Guide</i>.</p>',
        ),
        'NetworkType?': 'string',
        'ManageMasterUserPassword?': 'boolean',
        'MasterUserSecretKmsKeyId?': 'string',
        'StorageType?': 'string',
        Action: "'RestoreDBClusterFromS3'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRestoreDBClusterFromS3: t.procedure
    .input(type({ Action: "'RestoreDBClusterFromS3'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

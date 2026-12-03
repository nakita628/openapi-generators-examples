import { t, type UnwrapSchema } from 'elysia'
import { DoubleOptionalSchema, TagSchema } from '../../components/schemas'

export const ActionRestoredbclusterfroms3Model = {
  GET_RestoreDBClusterFromS3Query: t.Object({
    AvailabilityZones: t.Optional(t.Array(t.String())),
    BackupRetentionPeriod: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    CharacterSetName: t.Optional(t.String()),
    DatabaseName: t.Optional(t.String()),
    DBClusterIdentifier: t.String(),
    DBClusterParameterGroupName: t.Optional(t.String()),
    VpcSecurityGroupIds: t.Optional(t.Array(t.String())),
    DBSubnetGroupName: t.Optional(t.String()),
    Engine: t.String(),
    EngineVersion: t.Optional(t.String()),
    Port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    MasterUsername: t.String(),
    MasterUserPassword: t.Optional(t.String()),
    OptionGroupName: t.Optional(t.String()),
    PreferredBackupWindow: t.Optional(t.String()),
    PreferredMaintenanceWindow: t.Optional(t.String()),
    Tags: t.Optional(
      t.Array(t.Intersect([TagSchema, t.Unknown()]), {
        description:
          'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
      }),
    ),
    StorageEncrypted: t.Optional(t.Boolean()),
    KmsKeyId: t.Optional(t.String()),
    EnableIAMDatabaseAuthentication: t.Optional(t.Boolean()),
    SourceEngine: t.String(),
    SourceEngineVersion: t.String(),
    S3BucketName: t.String(),
    S3Prefix: t.Optional(t.String()),
    S3IngestionRoleArn: t.String(),
    BacktrackWindow: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    EnableCloudwatchLogsExports: t.Optional(t.Array(t.String())),
    DeletionProtection: t.Optional(t.Boolean()),
    CopyTagsToSnapshot: t.Optional(t.Boolean()),
    Domain: t.Optional(t.String()),
    DomainIAMRoleName: t.Optional(t.String()),
    ServerlessV2ScalingConfiguration: t.Optional(
      t.ObjectString(
        {
          MinCapacity: t.Optional(t.Intersect([DoubleOptionalSchema, t.Unknown()])),
          MaxCapacity: t.Optional(t.Intersect([DoubleOptionalSchema, t.Unknown()])),
        },
        {
          description:
            '<p>Contains the scaling configuration of an Aurora Serverless v2 DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2.html">Using Amazon Aurora Serverless v2</a> in the <i>Amazon Aurora User Guide</i>.</p>',
        },
      ),
    ),
    NetworkType: t.Optional(t.String()),
    ManageMasterUserPassword: t.Optional(t.Boolean()),
    MasterUserSecretKmsKeyId: t.Optional(t.String()),
    StorageType: t.Optional(t.String()),
    Action: t.Literal('RestoreDBClusterFromS3'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_RestoreDBClusterFromS3Headers: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RestoreDBClusterFromS3Query: t.Object({
    Action: t.Literal('RestoreDBClusterFromS3'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_RestoreDBClusterFromS3Headers: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRestoredbclusterfroms3Model = {
  [k in keyof typeof ActionRestoredbclusterfroms3Model]: UnwrapSchema<
    (typeof ActionRestoredbclusterfroms3Model)[k]
  >
}

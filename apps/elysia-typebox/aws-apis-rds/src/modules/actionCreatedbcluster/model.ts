import { t, type UnwrapSchema } from 'elysia'
import {
  BooleanOptionalSchema,
  DoubleOptionalSchema,
  IntegerOptionalSchema,
  StringSchema,
  TagSchema,
} from '../../components/schemas'

export const ActionCreatedbclusterModel = {
  GET_CreateDBClusterQuery: t.Object({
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
    MasterUsername: t.Optional(t.String()),
    MasterUserPassword: t.Optional(t.String()),
    OptionGroupName: t.Optional(t.String()),
    PreferredBackupWindow: t.Optional(t.String()),
    PreferredMaintenanceWindow: t.Optional(t.String()),
    ReplicationSourceIdentifier: t.Optional(t.String()),
    Tags: t.Optional(
      t.Array(t.Intersect([TagSchema, t.Unknown()]), {
        description:
          'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
      }),
    ),
    StorageEncrypted: t.Optional(t.Boolean()),
    KmsKeyId: t.Optional(t.String()),
    PreSignedUrl: t.Optional(t.String()),
    EnableIAMDatabaseAuthentication: t.Optional(t.Boolean()),
    BacktrackWindow: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    EnableCloudwatchLogsExports: t.Optional(t.Array(t.String())),
    EngineMode: t.Optional(t.String()),
    ScalingConfiguration: t.Optional(
      t.ObjectString(
        {
          MinCapacity: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
          MaxCapacity: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
          AutoPause: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
          SecondsUntilAutoPause: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
          TimeoutAction: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          SecondsBeforeTimeout: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
        },
        {
          description:
            '<p>Contains the scaling configuration of an Aurora Serverless v1 DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless.html">Using Amazon Aurora Serverless v1</a> in the <i>Amazon Aurora User Guide</i>.</p>',
        },
      ),
    ),
    DeletionProtection: t.Optional(t.Boolean()),
    GlobalClusterIdentifier: t.Optional(t.String()),
    EnableHttpEndpoint: t.Optional(t.Boolean()),
    CopyTagsToSnapshot: t.Optional(t.Boolean()),
    Domain: t.Optional(t.String()),
    DomainIAMRoleName: t.Optional(t.String()),
    EnableGlobalWriteForwarding: t.Optional(t.Boolean()),
    DBClusterInstanceClass: t.Optional(t.String()),
    AllocatedStorage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    StorageType: t.Optional(t.String()),
    Iops: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    PubliclyAccessible: t.Optional(t.Boolean()),
    AutoMinorVersionUpgrade: t.Optional(t.Boolean()),
    MonitoringInterval: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    MonitoringRoleArn: t.Optional(t.String()),
    EnablePerformanceInsights: t.Optional(t.Boolean()),
    PerformanceInsightsKMSKeyId: t.Optional(t.String()),
    PerformanceInsightsRetentionPeriod: t.Optional(t.Integer({ maximum: 9007199254740991 })),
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
    DBSystemId: t.Optional(t.String()),
    ManageMasterUserPassword: t.Optional(t.Boolean()),
    MasterUserSecretKmsKeyId: t.Optional(t.String()),
    EnableLocalWriteForwarding: t.Optional(t.Boolean()),
    SourceRegion: t.Optional(t.String()),
    Action: t.Literal('CreateDBCluster'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_CreateDBClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateDBClusterQuery: t.Object({
    Action: t.Literal('CreateDBCluster'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_CreateDBClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatedbclusterModel = {
  [k in keyof typeof ActionCreatedbclusterModel]: UnwrapSchema<
    (typeof ActionCreatedbclusterModel)[k]
  >
}

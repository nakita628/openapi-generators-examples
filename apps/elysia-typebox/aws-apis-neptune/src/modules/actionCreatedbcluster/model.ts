import { t, type UnwrapSchema } from 'elysia'
import { DoubleOptionalSchema, TagSchema } from '../../components/schemas'

export const ActionCreatedbclusterModel = {
  GET_CreateDBClusterQuery: t.Object({
    AvailabilityZones: t.Optional(t.Array(t.String())),
    BackupRetentionPeriod: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    CharacterSetName: t.Optional(t.String()),
    CopyTagsToSnapshot: t.Optional(t.Boolean()),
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
    Tags: t.Optional(t.Array(t.Intersect([TagSchema, t.Unknown()]))),
    StorageEncrypted: t.Optional(t.Boolean()),
    KmsKeyId: t.Optional(t.String()),
    PreSignedUrl: t.Optional(t.String()),
    EnableIAMDatabaseAuthentication: t.Optional(t.Boolean()),
    EnableCloudwatchLogsExports: t.Optional(t.Array(t.String())),
    DeletionProtection: t.Optional(t.Boolean()),
    ServerlessV2ScalingConfiguration: t.Optional(
      t.ObjectString(
        {
          MinCapacity: t.Optional(t.Intersect([DoubleOptionalSchema, t.Unknown()])),
          MaxCapacity: t.Optional(t.Intersect([DoubleOptionalSchema, t.Unknown()])),
        },
        {
          description:
            '<p>Contains the scaling configuration of a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
        },
      ),
    ),
    GlobalClusterIdentifier: t.Optional(
      t.String({ pattern: '[A-Za-z][0-9A-Za-z-:._]*', minLength: 1, maxLength: 255 }),
    ),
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

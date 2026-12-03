import { t, type UnwrapSchema } from 'elysia'
import {
  BooleanOptionalSchema,
  DoubleOptionalSchema,
  IntegerOptionalSchema,
  StringSchema,
  TagSchema,
} from '../../components/schemas'

export const ActionRestoredbclusterfromsnapshotModel = {
  GET_RestoreDBClusterFromSnapshotQuery: t.Object({
    AvailabilityZones: t.Optional(t.Array(t.String())),
    DBClusterIdentifier: t.String(),
    SnapshotIdentifier: t.String(),
    Engine: t.String(),
    EngineVersion: t.Optional(t.String()),
    Port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    DBSubnetGroupName: t.Optional(t.String()),
    DatabaseName: t.Optional(t.String()),
    OptionGroupName: t.Optional(t.String()),
    VpcSecurityGroupIds: t.Optional(t.Array(t.String())),
    Tags: t.Optional(
      t.Array(t.Intersect([TagSchema, t.Unknown()]), {
        description:
          'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
      }),
    ),
    KmsKeyId: t.Optional(t.String()),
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
    DBClusterParameterGroupName: t.Optional(t.String()),
    DeletionProtection: t.Optional(t.Boolean()),
    CopyTagsToSnapshot: t.Optional(t.Boolean()),
    Domain: t.Optional(t.String()),
    DomainIAMRoleName: t.Optional(t.String()),
    DBClusterInstanceClass: t.Optional(t.String()),
    StorageType: t.Optional(t.String()),
    Iops: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    PubliclyAccessible: t.Optional(t.Boolean()),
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
    Action: t.Literal('RestoreDBClusterFromSnapshot'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_RestoreDBClusterFromSnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RestoreDBClusterFromSnapshotQuery: t.Object({
    Action: t.Literal('RestoreDBClusterFromSnapshot'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_RestoreDBClusterFromSnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRestoredbclusterfromsnapshotModel = {
  [k in keyof typeof ActionRestoredbclusterfromsnapshotModel]: UnwrapSchema<
    (typeof ActionRestoredbclusterfromsnapshotModel)[k]
  >
}

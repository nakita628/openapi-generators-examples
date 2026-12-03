import { t, type UnwrapSchema } from 'elysia'
import { DoubleOptionalSchema, TagSchema } from '../../components/schemas'

export const ActionRestoredbclustertopointintimeModel = {
  GET_RestoreDBClusterToPointInTimeQuery: t.Object({
    DBClusterIdentifier: t.String(),
    RestoreType: t.Optional(t.String()),
    SourceDBClusterIdentifier: t.String(),
    RestoreToTime: t.Optional(t.Date()),
    UseLatestRestorableTime: t.Optional(t.Boolean()),
    Port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    DBSubnetGroupName: t.Optional(t.String()),
    OptionGroupName: t.Optional(t.String()),
    VpcSecurityGroupIds: t.Optional(t.Array(t.String())),
    Tags: t.Optional(t.Array(t.Intersect([TagSchema, t.Unknown()]))),
    KmsKeyId: t.Optional(t.String()),
    EnableIAMDatabaseAuthentication: t.Optional(t.Boolean()),
    EnableCloudwatchLogsExports: t.Optional(t.Array(t.String())),
    DBClusterParameterGroupName: t.Optional(t.String()),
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
    Action: t.Literal('RestoreDBClusterToPointInTime'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_RestoreDBClusterToPointInTimeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RestoreDBClusterToPointInTimeQuery: t.Object({
    Action: t.Literal('RestoreDBClusterToPointInTime'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_RestoreDBClusterToPointInTimeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRestoredbclustertopointintimeModel = {
  [k in keyof typeof ActionRestoredbclustertopointintimeModel]: UnwrapSchema<
    (typeof ActionRestoredbclustertopointintimeModel)[k]
  >
}

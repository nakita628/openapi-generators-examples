import { t, type UnwrapSchema } from 'elysia'
import { DoubleOptionalSchema, LogTypeListSchema } from '../../components/schemas'

export const ActionModifydbclusterModel = {
  GET_ModifyDBClusterQuery: t.Object({
    DBClusterIdentifier: t.String(),
    NewDBClusterIdentifier: t.Optional(t.String()),
    ApplyImmediately: t.Optional(t.Boolean()),
    BackupRetentionPeriod: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    DBClusterParameterGroupName: t.Optional(t.String()),
    VpcSecurityGroupIds: t.Optional(t.Array(t.String())),
    Port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    MasterUserPassword: t.Optional(t.String()),
    OptionGroupName: t.Optional(t.String()),
    PreferredBackupWindow: t.Optional(t.String()),
    PreferredMaintenanceWindow: t.Optional(t.String()),
    EnableIAMDatabaseAuthentication: t.Optional(t.Boolean()),
    CloudwatchLogsExportConfiguration: t.Optional(
      t.ObjectString(
        {
          EnableLogTypes: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
          DisableLogTypes: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
        },
        {
          description:
            '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs will be exported (or not exported) to CloudWatch Logs.</p>',
        },
      ),
    ),
    EngineVersion: t.Optional(t.String()),
    AllowMajorVersionUpgrade: t.Optional(t.Boolean()),
    DBInstanceParameterGroupName: t.Optional(t.String()),
    DeletionProtection: t.Optional(t.Boolean()),
    CopyTagsToSnapshot: t.Optional(t.Boolean()),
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
    Action: t.Literal('ModifyDBCluster'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_ModifyDBClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyDBClusterQuery: t.Object({
    Action: t.Literal('ModifyDBCluster'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_ModifyDBClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifydbclusterModel = {
  [k in keyof typeof ActionModifydbclusterModel]: UnwrapSchema<
    (typeof ActionModifydbclusterModel)[k]
  >
}

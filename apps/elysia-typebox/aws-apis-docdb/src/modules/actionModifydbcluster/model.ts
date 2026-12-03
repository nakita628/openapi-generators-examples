import { t, type UnwrapSchema } from 'elysia'
import { LogTypeListSchema } from '../../components/schemas'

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
    PreferredBackupWindow: t.Optional(t.String()),
    PreferredMaintenanceWindow: t.Optional(t.String()),
    CloudwatchLogsExportConfiguration: t.Optional(
      t.ObjectString(
        {
          EnableLogTypes: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
          DisableLogTypes: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
        },
        {
          description:
            '<p>The configuration setting for the log types to be enabled for export to Amazon CloudWatch Logs for a specific instance or cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs are exported (or not exported) to CloudWatch Logs. The values within these arrays depend on the engine that is being used.</p>',
        },
      ),
    ),
    EngineVersion: t.Optional(t.String()),
    DeletionProtection: t.Optional(t.Boolean()),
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

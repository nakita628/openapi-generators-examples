import { t, type UnwrapSchema } from 'elysia'
import { LogTypeListSchema } from '../../components/schemas'

export const ActionModifydbinstanceModel = {
  GET_ModifyDBInstanceQuery: t.Object({
    DBInstanceIdentifier: t.String(),
    AllocatedStorage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    DBInstanceClass: t.Optional(t.String()),
    DBSubnetGroupName: t.Optional(t.String()),
    DBSecurityGroups: t.Optional(t.Array(t.String())),
    VpcSecurityGroupIds: t.Optional(t.Array(t.String())),
    ApplyImmediately: t.Optional(t.Boolean()),
    MasterUserPassword: t.Optional(t.String()),
    DBParameterGroupName: t.Optional(t.String()),
    BackupRetentionPeriod: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    PreferredBackupWindow: t.Optional(t.String()),
    PreferredMaintenanceWindow: t.Optional(t.String()),
    MultiAZ: t.Optional(t.Boolean()),
    EngineVersion: t.Optional(t.String()),
    AllowMajorVersionUpgrade: t.Optional(t.Boolean()),
    AutoMinorVersionUpgrade: t.Optional(t.Boolean()),
    LicenseModel: t.Optional(t.String()),
    Iops: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    OptionGroupName: t.Optional(t.String()),
    NewDBInstanceIdentifier: t.Optional(t.String()),
    StorageType: t.Optional(t.String()),
    TdeCredentialArn: t.Optional(t.String()),
    TdeCredentialPassword: t.Optional(t.String()),
    CACertificateIdentifier: t.Optional(t.String()),
    Domain: t.Optional(t.String()),
    CopyTagsToSnapshot: t.Optional(t.Boolean()),
    MonitoringInterval: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    DBPortNumber: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    PubliclyAccessible: t.Optional(t.Boolean()),
    MonitoringRoleArn: t.Optional(t.String()),
    DomainIAMRoleName: t.Optional(t.String()),
    PromotionTier: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    EnableIAMDatabaseAuthentication: t.Optional(t.Boolean()),
    EnablePerformanceInsights: t.Optional(t.Boolean()),
    PerformanceInsightsKMSKeyId: t.Optional(t.String()),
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
    DeletionProtection: t.Optional(t.Boolean()),
    Action: t.Literal('ModifyDBInstance'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_ModifyDBInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyDBInstanceQuery: t.Object({
    Action: t.Literal('ModifyDBInstance'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_ModifyDBInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifydbinstanceModel = {
  [k in keyof typeof ActionModifydbinstanceModel]: UnwrapSchema<
    (typeof ActionModifydbinstanceModel)[k]
  >
}

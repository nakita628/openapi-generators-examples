import { t, type UnwrapSchema } from 'elysia'
import { LogTypeListSchema, ProcessorFeatureSchema } from '../../components/schemas'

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
    DomainFqdn: t.Optional(t.String()),
    DomainOu: t.Optional(t.String()),
    DomainAuthSecretArn: t.Optional(t.String()),
    DomainDnsIps: t.Optional(t.Array(t.String())),
    CopyTagsToSnapshot: t.Optional(t.Boolean()),
    MonitoringInterval: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    DBPortNumber: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    PubliclyAccessible: t.Optional(t.Boolean()),
    MonitoringRoleArn: t.Optional(t.String()),
    DomainIAMRoleName: t.Optional(t.String()),
    DisableDomain: t.Optional(t.Boolean()),
    PromotionTier: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    EnableIAMDatabaseAuthentication: t.Optional(t.Boolean()),
    EnablePerformanceInsights: t.Optional(t.Boolean()),
    PerformanceInsightsKMSKeyId: t.Optional(t.String()),
    PerformanceInsightsRetentionPeriod: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    CloudwatchLogsExportConfiguration: t.Optional(
      t.ObjectString(
        {
          EnableLogTypes: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
          DisableLogTypes: t.Optional(t.Intersect([LogTypeListSchema, t.Unknown()])),
        },
        {
          description:
            '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs will be exported (or not exported) to CloudWatch Logs. The values within these arrays depend on the DB engine being used.</p> <p>For more information about exporting CloudWatch Logs for Amazon RDS DB instances, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs </a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about exporting CloudWatch Logs for Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon Aurora User Guide</i>.</p>',
        },
      ),
    ),
    ProcessorFeatures: t.Optional(t.Array(t.Intersect([ProcessorFeatureSchema, t.Unknown()]))),
    UseDefaultProcessorFeatures: t.Optional(t.Boolean()),
    DeletionProtection: t.Optional(t.Boolean()),
    MaxAllocatedStorage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    CertificateRotationRestart: t.Optional(t.Boolean()),
    ReplicaMode: t.Optional(t.UnionEnum(['open-read-only', 'mounted'], { default: undefined })),
    EnableCustomerOwnedIp: t.Optional(t.Boolean()),
    AwsBackupRecoveryPointArn: t.Optional(
      t.String({
        pattern:
          '^arn:aws[a-z-]*:backup:[-a-z0-9]+:[0-9]{12}:[-a-z]+:([a-z0-9\\-]+:)?[a-z][a-z0-9\\-]{0,255}$',
        minLength: 43,
        maxLength: 350,
      }),
    ),
    AutomationMode: t.Optional(t.UnionEnum(['full', 'all-paused'], { default: undefined })),
    ResumeFullAutomationModeMinutes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    NetworkType: t.Optional(t.String()),
    StorageThroughput: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ManageMasterUserPassword: t.Optional(t.Boolean()),
    RotateMasterUserPassword: t.Optional(t.Boolean()),
    MasterUserSecretKmsKeyId: t.Optional(t.String()),
    Engine: t.Optional(t.String()),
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

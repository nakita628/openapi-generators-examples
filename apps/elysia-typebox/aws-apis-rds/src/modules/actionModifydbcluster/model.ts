import { t, type UnwrapSchema } from 'elysia'
import {
  BooleanOptionalSchema,
  DoubleOptionalSchema,
  IntegerOptionalSchema,
  LogTypeListSchema,
  StringSchema,
} from '../../components/schemas'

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
    BacktrackWindow: t.Optional(t.Integer({ maximum: 9007199254740991 })),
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
    EngineVersion: t.Optional(t.String()),
    AllowMajorVersionUpgrade: t.Optional(t.Boolean()),
    DBInstanceParameterGroupName: t.Optional(t.String()),
    Domain: t.Optional(t.String()),
    DomainIAMRoleName: t.Optional(t.String()),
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
    EnableHttpEndpoint: t.Optional(t.Boolean()),
    CopyTagsToSnapshot: t.Optional(t.Boolean()),
    EnableGlobalWriteForwarding: t.Optional(t.Boolean()),
    DBClusterInstanceClass: t.Optional(t.String()),
    AllocatedStorage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    StorageType: t.Optional(t.String()),
    Iops: t.Optional(t.Integer({ maximum: 9007199254740991 })),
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
    ManageMasterUserPassword: t.Optional(t.Boolean()),
    RotateMasterUserPassword: t.Optional(t.Boolean()),
    MasterUserSecretKmsKeyId: t.Optional(t.String()),
    EngineMode: t.Optional(t.String()),
    AllowEngineModeChange: t.Optional(t.Boolean()),
    EnableLocalWriteForwarding: t.Optional(t.Boolean()),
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

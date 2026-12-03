import { t, type UnwrapSchema } from 'elysia'
import { ProcessorFeatureSchema, TagSchema } from '../../components/schemas'

export const ActionRestoredbinstancefroms3Model = {
  GET_RestoreDBInstanceFromS3Query: t.Object({
    DBName: t.Optional(t.String()),
    DBInstanceIdentifier: t.String(),
    AllocatedStorage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    DBInstanceClass: t.String(),
    Engine: t.String(),
    MasterUsername: t.Optional(t.String()),
    MasterUserPassword: t.Optional(t.String()),
    DBSecurityGroups: t.Optional(t.Array(t.String())),
    VpcSecurityGroupIds: t.Optional(t.Array(t.String())),
    AvailabilityZone: t.Optional(t.String()),
    DBSubnetGroupName: t.Optional(t.String()),
    PreferredMaintenanceWindow: t.Optional(t.String()),
    DBParameterGroupName: t.Optional(t.String()),
    BackupRetentionPeriod: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    PreferredBackupWindow: t.Optional(t.String()),
    Port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    MultiAZ: t.Optional(t.Boolean()),
    EngineVersion: t.Optional(t.String()),
    AutoMinorVersionUpgrade: t.Optional(t.Boolean()),
    LicenseModel: t.Optional(t.String()),
    Iops: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    OptionGroupName: t.Optional(t.String()),
    PubliclyAccessible: t.Optional(t.Boolean()),
    Tags: t.Optional(
      t.Array(t.Intersect([TagSchema, t.Unknown()]), {
        description:
          'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
      }),
    ),
    StorageType: t.Optional(t.String()),
    StorageEncrypted: t.Optional(t.Boolean()),
    KmsKeyId: t.Optional(t.String()),
    CopyTagsToSnapshot: t.Optional(t.Boolean()),
    MonitoringInterval: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    MonitoringRoleArn: t.Optional(t.String()),
    EnableIAMDatabaseAuthentication: t.Optional(t.Boolean()),
    SourceEngine: t.String(),
    SourceEngineVersion: t.String(),
    S3BucketName: t.String(),
    S3Prefix: t.Optional(t.String()),
    S3IngestionRoleArn: t.String(),
    EnablePerformanceInsights: t.Optional(t.Boolean()),
    PerformanceInsightsKMSKeyId: t.Optional(t.String()),
    PerformanceInsightsRetentionPeriod: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    EnableCloudwatchLogsExports: t.Optional(t.Array(t.String())),
    ProcessorFeatures: t.Optional(t.Array(t.Intersect([ProcessorFeatureSchema, t.Unknown()]))),
    UseDefaultProcessorFeatures: t.Optional(t.Boolean()),
    DeletionProtection: t.Optional(t.Boolean()),
    MaxAllocatedStorage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    NetworkType: t.Optional(t.String()),
    StorageThroughput: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ManageMasterUserPassword: t.Optional(t.Boolean()),
    MasterUserSecretKmsKeyId: t.Optional(t.String()),
    Action: t.Literal('RestoreDBInstanceFromS3'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_RestoreDBInstanceFromS3Headers: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RestoreDBInstanceFromS3Query: t.Object({
    Action: t.Literal('RestoreDBInstanceFromS3'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_RestoreDBInstanceFromS3Headers: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRestoredbinstancefroms3Model = {
  [k in keyof typeof ActionRestoredbinstancefroms3Model]: UnwrapSchema<
    (typeof ActionRestoredbinstancefroms3Model)[k]
  >
}

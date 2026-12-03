import { t, type UnwrapSchema } from 'elysia'
import { ProcessorFeatureSchema, TagSchema } from '../../components/schemas'

export const ActionRestoredbinstancetopointintimeModel = {
  GET_RestoreDBInstanceToPointInTimeQuery: t.Object({
    SourceDBInstanceIdentifier: t.Optional(t.String()),
    TargetDBInstanceIdentifier: t.String(),
    RestoreTime: t.Optional(t.Date()),
    UseLatestRestorableTime: t.Optional(t.Boolean()),
    DBInstanceClass: t.Optional(t.String()),
    Port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    AvailabilityZone: t.Optional(t.String()),
    DBSubnetGroupName: t.Optional(t.String()),
    MultiAZ: t.Optional(t.Boolean()),
    PubliclyAccessible: t.Optional(t.Boolean()),
    AutoMinorVersionUpgrade: t.Optional(t.Boolean()),
    LicenseModel: t.Optional(t.String()),
    DBName: t.Optional(t.String()),
    Engine: t.Optional(t.String()),
    Iops: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    OptionGroupName: t.Optional(t.String()),
    CopyTagsToSnapshot: t.Optional(t.Boolean()),
    Tags: t.Optional(
      t.Array(t.Intersect([TagSchema, t.Unknown()]), {
        description:
          'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
      }),
    ),
    StorageType: t.Optional(t.String()),
    TdeCredentialArn: t.Optional(t.String()),
    TdeCredentialPassword: t.Optional(t.String()),
    VpcSecurityGroupIds: t.Optional(t.Array(t.String())),
    Domain: t.Optional(t.String()),
    DomainIAMRoleName: t.Optional(t.String()),
    DomainFqdn: t.Optional(t.String()),
    DomainOu: t.Optional(t.String()),
    DomainAuthSecretArn: t.Optional(t.String()),
    DomainDnsIps: t.Optional(t.Array(t.String())),
    EnableIAMDatabaseAuthentication: t.Optional(t.Boolean()),
    EnableCloudwatchLogsExports: t.Optional(t.Array(t.String())),
    ProcessorFeatures: t.Optional(t.Array(t.Intersect([ProcessorFeatureSchema, t.Unknown()]))),
    UseDefaultProcessorFeatures: t.Optional(t.Boolean()),
    DBParameterGroupName: t.Optional(t.String()),
    DeletionProtection: t.Optional(t.Boolean()),
    SourceDbiResourceId: t.Optional(t.String()),
    MaxAllocatedStorage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    SourceDBInstanceAutomatedBackupsArn: t.Optional(t.String()),
    EnableCustomerOwnedIp: t.Optional(t.Boolean()),
    CustomIamInstanceProfile: t.Optional(t.String()),
    BackupTarget: t.Optional(t.String()),
    NetworkType: t.Optional(t.String()),
    StorageThroughput: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    AllocatedStorage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Action: t.Literal('RestoreDBInstanceToPointInTime'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_RestoreDBInstanceToPointInTimeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RestoreDBInstanceToPointInTimeQuery: t.Object({
    Action: t.Literal('RestoreDBInstanceToPointInTime'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_RestoreDBInstanceToPointInTimeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRestoredbinstancetopointintimeModel = {
  [k in keyof typeof ActionRestoredbinstancetopointintimeModel]: UnwrapSchema<
    (typeof ActionRestoredbinstancetopointintimeModel)[k]
  >
}

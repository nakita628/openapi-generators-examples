import { t, type UnwrapSchema } from 'elysia'
import { ProcessorFeatureSchema, TagSchema } from '../../components/schemas'

export const ActionRestoredbinstancefromdbsnapshotModel = {
  GET_RestoreDBInstanceFromDBSnapshotQuery: t.Object({
    DBInstanceIdentifier: t.String(),
    DBSnapshotIdentifier: t.Optional(t.String()),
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
    DomainFqdn: t.Optional(t.String()),
    DomainOu: t.Optional(t.String()),
    DomainAuthSecretArn: t.Optional(t.String()),
    DomainDnsIps: t.Optional(t.Array(t.String())),
    CopyTagsToSnapshot: t.Optional(t.Boolean()),
    DomainIAMRoleName: t.Optional(t.String()),
    EnableIAMDatabaseAuthentication: t.Optional(t.Boolean()),
    EnableCloudwatchLogsExports: t.Optional(t.Array(t.String())),
    ProcessorFeatures: t.Optional(t.Array(t.Intersect([ProcessorFeatureSchema, t.Unknown()]))),
    UseDefaultProcessorFeatures: t.Optional(t.Boolean()),
    DBParameterGroupName: t.Optional(t.String()),
    DeletionProtection: t.Optional(t.Boolean()),
    EnableCustomerOwnedIp: t.Optional(t.Boolean()),
    CustomIamInstanceProfile: t.Optional(t.String()),
    BackupTarget: t.Optional(t.String()),
    NetworkType: t.Optional(t.String()),
    StorageThroughput: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    DBClusterSnapshotIdentifier: t.Optional(t.String()),
    AllocatedStorage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Action: t.Literal('RestoreDBInstanceFromDBSnapshot'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_RestoreDBInstanceFromDBSnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RestoreDBInstanceFromDBSnapshotQuery: t.Object({
    Action: t.Literal('RestoreDBInstanceFromDBSnapshot'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_RestoreDBInstanceFromDBSnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRestoredbinstancefromdbsnapshotModel = {
  [k in keyof typeof ActionRestoredbinstancefromdbsnapshotModel]: UnwrapSchema<
    (typeof ActionRestoredbinstancefromdbsnapshotModel)[k]
  >
}

import { t, type UnwrapSchema } from 'elysia'
import { ProcessorFeatureSchema, TagSchema } from '../../components/schemas'

export const ActionCreatedbinstancereadreplicaModel = {
  GET_CreateDBInstanceReadReplicaQuery: t.Object({
    DBInstanceIdentifier: t.String(),
    SourceDBInstanceIdentifier: t.Optional(t.String()),
    DBInstanceClass: t.Optional(t.String()),
    AvailabilityZone: t.Optional(t.String()),
    Port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    MultiAZ: t.Optional(t.Boolean()),
    AutoMinorVersionUpgrade: t.Optional(t.Boolean()),
    Iops: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    OptionGroupName: t.Optional(t.String()),
    DBParameterGroupName: t.Optional(t.String()),
    PubliclyAccessible: t.Optional(t.Boolean()),
    Tags: t.Optional(
      t.Array(t.Intersect([TagSchema, t.Unknown()]), {
        description:
          'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
      }),
    ),
    DBSubnetGroupName: t.Optional(t.String()),
    VpcSecurityGroupIds: t.Optional(t.Array(t.String())),
    StorageType: t.Optional(t.String()),
    CopyTagsToSnapshot: t.Optional(t.Boolean()),
    MonitoringInterval: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    MonitoringRoleArn: t.Optional(t.String()),
    KmsKeyId: t.Optional(t.String()),
    PreSignedUrl: t.Optional(t.String()),
    EnableIAMDatabaseAuthentication: t.Optional(t.Boolean()),
    EnablePerformanceInsights: t.Optional(t.Boolean()),
    PerformanceInsightsKMSKeyId: t.Optional(t.String()),
    PerformanceInsightsRetentionPeriod: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    EnableCloudwatchLogsExports: t.Optional(t.Array(t.String())),
    ProcessorFeatures: t.Optional(t.Array(t.Intersect([ProcessorFeatureSchema, t.Unknown()]))),
    UseDefaultProcessorFeatures: t.Optional(t.Boolean()),
    DeletionProtection: t.Optional(t.Boolean()),
    Domain: t.Optional(t.String()),
    DomainIAMRoleName: t.Optional(t.String()),
    DomainFqdn: t.Optional(t.String()),
    DomainOu: t.Optional(t.String()),
    DomainAuthSecretArn: t.Optional(t.String()),
    DomainDnsIps: t.Optional(t.Array(t.String())),
    ReplicaMode: t.Optional(t.UnionEnum(['open-read-only', 'mounted'], { default: undefined })),
    MaxAllocatedStorage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    CustomIamInstanceProfile: t.Optional(t.String()),
    NetworkType: t.Optional(t.String()),
    StorageThroughput: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    EnableCustomerOwnedIp: t.Optional(t.Boolean()),
    AllocatedStorage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    SourceDBClusterIdentifier: t.Optional(t.String()),
    SourceRegion: t.Optional(t.String()),
    Action: t.Literal('CreateDBInstanceReadReplica'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_CreateDBInstanceReadReplicaHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateDBInstanceReadReplicaQuery: t.Object({
    Action: t.Literal('CreateDBInstanceReadReplica'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_CreateDBInstanceReadReplicaHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatedbinstancereadreplicaModel = {
  [k in keyof typeof ActionCreatedbinstancereadreplicaModel]: UnwrapSchema<
    (typeof ActionCreatedbinstancereadreplicaModel)[k]
  >
}

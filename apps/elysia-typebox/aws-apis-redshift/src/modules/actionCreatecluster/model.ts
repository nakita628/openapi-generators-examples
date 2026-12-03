import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionCreateclusterModel = {
  GET_CreateClusterQuery: t.Object({
    DBName: t.Optional(t.String({ maxLength: 2147483647 })),
    ClusterIdentifier: t.String({ maxLength: 2147483647 }),
    ClusterType: t.Optional(t.String({ maxLength: 2147483647 })),
    NodeType: t.String({ maxLength: 2147483647 }),
    MasterUsername: t.String({ maxLength: 2147483647 }),
    MasterUserPassword: t.String({ maxLength: 2147483647 }),
    ClusterSecurityGroups: t.Optional(t.Array(t.String({ maxLength: 2147483647 }))),
    VpcSecurityGroupIds: t.Optional(t.Array(t.String({ maxLength: 2147483647 }))),
    ClusterSubnetGroupName: t.Optional(t.String({ maxLength: 2147483647 })),
    AvailabilityZone: t.Optional(t.String({ maxLength: 2147483647 })),
    PreferredMaintenanceWindow: t.Optional(t.String({ maxLength: 2147483647 })),
    ClusterParameterGroupName: t.Optional(t.String({ maxLength: 2147483647 })),
    AutomatedSnapshotRetentionPeriod: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ManualSnapshotRetentionPeriod: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ClusterVersion: t.Optional(t.String({ maxLength: 2147483647 })),
    AllowVersionUpgrade: t.Optional(t.Boolean()),
    NumberOfNodes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    PubliclyAccessible: t.Optional(t.Boolean()),
    Encrypted: t.Optional(t.Boolean()),
    HsmClientCertificateIdentifier: t.Optional(t.String({ maxLength: 2147483647 })),
    HsmConfigurationIdentifier: t.Optional(t.String({ maxLength: 2147483647 })),
    ElasticIp: t.Optional(t.String({ maxLength: 2147483647 })),
    Tags: t.Optional(t.Array(t.Intersect([TagSchema, t.Unknown()]))),
    KmsKeyId: t.Optional(t.String({ maxLength: 2147483647 })),
    EnhancedVpcRouting: t.Optional(t.Boolean()),
    AdditionalInfo: t.Optional(t.String({ maxLength: 2147483647 })),
    IamRoles: t.Optional(t.Array(t.String({ maxLength: 2147483647 }))),
    MaintenanceTrackName: t.Optional(t.String({ maxLength: 2147483647 })),
    SnapshotScheduleIdentifier: t.Optional(t.String({ maxLength: 2147483647 })),
    AvailabilityZoneRelocation: t.Optional(t.Boolean()),
    AquaConfigurationStatus: t.Optional(
      t.UnionEnum(['enabled', 'disabled', 'auto'], { default: undefined }),
    ),
    DefaultIamRoleArn: t.Optional(t.String({ maxLength: 2147483647 })),
    LoadSampleData: t.Optional(t.String({ maxLength: 2147483647 })),
    Action: t.Literal('CreateCluster'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_CreateClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateClusterQuery: t.Object({
    Action: t.Literal('CreateCluster'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_CreateClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateclusterModel = {
  [k in keyof typeof ActionCreateclusterModel]: UnwrapSchema<(typeof ActionCreateclusterModel)[k]>
}

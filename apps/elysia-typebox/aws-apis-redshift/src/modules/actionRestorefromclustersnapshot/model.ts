import { t, type UnwrapSchema } from 'elysia'

export const ActionRestorefromclustersnapshotModel = {
  GET_RestoreFromClusterSnapshotQuery: t.Object({
    ClusterIdentifier: t.String({ maxLength: 2147483647 }),
    SnapshotIdentifier: t.Optional(t.String({ maxLength: 2147483647 })),
    SnapshotArn: t.Optional(t.String({ maxLength: 2147483647 })),
    SnapshotClusterIdentifier: t.Optional(t.String({ maxLength: 2147483647 })),
    Port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    AvailabilityZone: t.Optional(t.String({ maxLength: 2147483647 })),
    AllowVersionUpgrade: t.Optional(t.Boolean()),
    ClusterSubnetGroupName: t.Optional(t.String({ maxLength: 2147483647 })),
    PubliclyAccessible: t.Optional(t.Boolean()),
    OwnerAccount: t.Optional(t.String({ maxLength: 2147483647 })),
    HsmClientCertificateIdentifier: t.Optional(t.String({ maxLength: 2147483647 })),
    HsmConfigurationIdentifier: t.Optional(t.String({ maxLength: 2147483647 })),
    ElasticIp: t.Optional(t.String({ maxLength: 2147483647 })),
    ClusterParameterGroupName: t.Optional(t.String({ maxLength: 2147483647 })),
    ClusterSecurityGroups: t.Optional(t.Array(t.String({ maxLength: 2147483647 }))),
    VpcSecurityGroupIds: t.Optional(t.Array(t.String({ maxLength: 2147483647 }))),
    PreferredMaintenanceWindow: t.Optional(t.String({ maxLength: 2147483647 })),
    AutomatedSnapshotRetentionPeriod: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ManualSnapshotRetentionPeriod: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    KmsKeyId: t.Optional(t.String({ maxLength: 2147483647 })),
    NodeType: t.Optional(t.String({ maxLength: 2147483647 })),
    EnhancedVpcRouting: t.Optional(t.Boolean()),
    AdditionalInfo: t.Optional(t.String({ maxLength: 2147483647 })),
    IamRoles: t.Optional(t.Array(t.String({ maxLength: 2147483647 }))),
    MaintenanceTrackName: t.Optional(t.String({ maxLength: 2147483647 })),
    SnapshotScheduleIdentifier: t.Optional(t.String({ maxLength: 2147483647 })),
    NumberOfNodes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    AvailabilityZoneRelocation: t.Optional(t.Boolean()),
    AquaConfigurationStatus: t.Optional(
      t.UnionEnum(['enabled', 'disabled', 'auto'], { default: undefined }),
    ),
    DefaultIamRoleArn: t.Optional(t.String({ maxLength: 2147483647 })),
    ReservedNodeId: t.Optional(t.String({ maxLength: 2147483647 })),
    TargetReservedNodeOfferingId: t.Optional(t.String({ maxLength: 2147483647 })),
    Encrypted: t.Optional(t.Boolean()),
    Action: t.Literal('RestoreFromClusterSnapshot'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_RestoreFromClusterSnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RestoreFromClusterSnapshotQuery: t.Object({
    Action: t.Literal('RestoreFromClusterSnapshot'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_RestoreFromClusterSnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRestorefromclustersnapshotModel = {
  [k in keyof typeof ActionRestorefromclustersnapshotModel]: UnwrapSchema<
    (typeof ActionRestorefromclustersnapshotModel)[k]
  >
}

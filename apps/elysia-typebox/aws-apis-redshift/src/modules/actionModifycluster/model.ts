import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyclusterModel = {
  GET_ModifyClusterQuery: t.Object({
    ClusterIdentifier: t.String({ maxLength: 2147483647 }),
    ClusterType: t.Optional(t.String({ maxLength: 2147483647 })),
    NodeType: t.Optional(t.String({ maxLength: 2147483647 })),
    NumberOfNodes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ClusterSecurityGroups: t.Optional(t.Array(t.String({ maxLength: 2147483647 }))),
    VpcSecurityGroupIds: t.Optional(t.Array(t.String({ maxLength: 2147483647 }))),
    MasterUserPassword: t.Optional(t.String({ maxLength: 2147483647 })),
    ClusterParameterGroupName: t.Optional(t.String({ maxLength: 2147483647 })),
    AutomatedSnapshotRetentionPeriod: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ManualSnapshotRetentionPeriod: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    PreferredMaintenanceWindow: t.Optional(t.String({ maxLength: 2147483647 })),
    ClusterVersion: t.Optional(t.String({ maxLength: 2147483647 })),
    AllowVersionUpgrade: t.Optional(t.Boolean()),
    HsmClientCertificateIdentifier: t.Optional(t.String({ maxLength: 2147483647 })),
    HsmConfigurationIdentifier: t.Optional(t.String({ maxLength: 2147483647 })),
    NewClusterIdentifier: t.Optional(t.String({ maxLength: 2147483647 })),
    PubliclyAccessible: t.Optional(t.Boolean()),
    ElasticIp: t.Optional(t.String({ maxLength: 2147483647 })),
    EnhancedVpcRouting: t.Optional(t.Boolean()),
    MaintenanceTrackName: t.Optional(t.String({ maxLength: 2147483647 })),
    Encrypted: t.Optional(t.Boolean()),
    KmsKeyId: t.Optional(t.String({ maxLength: 2147483647 })),
    AvailabilityZoneRelocation: t.Optional(t.Boolean()),
    AvailabilityZone: t.Optional(t.String({ maxLength: 2147483647 })),
    Port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Action: t.Literal('ModifyCluster'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_ModifyClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyClusterQuery: t.Object({
    Action: t.Literal('ModifyCluster'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_ModifyClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyclusterModel = {
  [k in keyof typeof ActionModifyclusterModel]: UnwrapSchema<(typeof ActionModifyclusterModel)[k]>
}

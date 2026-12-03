import { t, type UnwrapSchema } from 'elysia'
import {
  LogDeliveryConfigurationRequestSchema,
  NodeGroupConfigurationSchema,
  TagSchema,
} from '../../components/schemas'

export const ActionCreatereplicationgroupModel = {
  GET_CreateReplicationGroupQuery: t.Object({
    ReplicationGroupId: t.String(),
    ReplicationGroupDescription: t.String(),
    GlobalReplicationGroupId: t.Optional(t.String()),
    PrimaryClusterId: t.Optional(t.String()),
    AutomaticFailoverEnabled: t.Optional(t.Boolean()),
    MultiAZEnabled: t.Optional(t.Boolean()),
    NumCacheClusters: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    PreferredCacheClusterAZs: t.Optional(t.Array(t.String())),
    NumNodeGroups: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ReplicasPerNodeGroup: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    NodeGroupConfiguration: t.Optional(
      t.Array(t.Intersect([NodeGroupConfigurationSchema, t.Unknown()])),
    ),
    CacheNodeType: t.Optional(t.String()),
    Engine: t.Optional(t.String()),
    EngineVersion: t.Optional(t.String()),
    CacheParameterGroupName: t.Optional(t.String()),
    CacheSubnetGroupName: t.Optional(t.String()),
    CacheSecurityGroupNames: t.Optional(t.Array(t.String())),
    SecurityGroupIds: t.Optional(t.Array(t.String())),
    Tags: t.Optional(t.Array(t.Intersect([TagSchema, t.Unknown()]))),
    SnapshotArns: t.Optional(t.Array(t.String())),
    SnapshotName: t.Optional(t.String()),
    PreferredMaintenanceWindow: t.Optional(t.String()),
    Port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    NotificationTopicArn: t.Optional(t.String()),
    AutoMinorVersionUpgrade: t.Optional(t.Boolean()),
    SnapshotRetentionLimit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    SnapshotWindow: t.Optional(t.String()),
    AuthToken: t.Optional(t.String()),
    TransitEncryptionEnabled: t.Optional(t.Boolean()),
    AtRestEncryptionEnabled: t.Optional(t.Boolean()),
    KmsKeyId: t.Optional(t.String()),
    UserGroupIds: t.Optional(
      t.Array(t.String({ pattern: '[a-zA-Z][a-zA-Z0-9\\-]*', minLength: 1 }), { minItems: 1 }),
    ),
    LogDeliveryConfigurations: t.Optional(
      t.Array(t.Intersect([LogDeliveryConfigurationRequestSchema, t.Unknown()])),
    ),
    DataTieringEnabled: t.Optional(t.Boolean()),
    NetworkType: t.Optional(t.UnionEnum(['ipv4', 'ipv6', 'dual_stack'], { default: undefined })),
    IpDiscovery: t.Optional(t.UnionEnum(['ipv4', 'ipv6'], { default: undefined })),
    TransitEncryptionMode: t.Optional(
      t.UnionEnum(['preferred', 'required'], { default: undefined }),
    ),
    ClusterMode: t.Optional(
      t.UnionEnum(['enabled', 'disabled', 'compatible'], { default: undefined }),
    ),
    Action: t.Literal('CreateReplicationGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_CreateReplicationGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateReplicationGroupQuery: t.Object({
    Action: t.Literal('CreateReplicationGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_CreateReplicationGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatereplicationgroupModel = {
  [k in keyof typeof ActionCreatereplicationgroupModel]: UnwrapSchema<
    (typeof ActionCreatereplicationgroupModel)[k]
  >
}

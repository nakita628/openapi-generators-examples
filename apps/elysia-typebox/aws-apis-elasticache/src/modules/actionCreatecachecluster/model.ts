import { t, type UnwrapSchema } from 'elysia'
import { LogDeliveryConfigurationRequestSchema, TagSchema } from '../../components/schemas'

export const ActionCreatecacheclusterModel = {
  GET_CreateCacheClusterQuery: t.Object({
    CacheClusterId: t.String(),
    ReplicationGroupId: t.Optional(t.String()),
    AZMode: t.Optional(t.UnionEnum(['single-az', 'cross-az'], { default: undefined })),
    PreferredAvailabilityZone: t.Optional(t.String()),
    PreferredAvailabilityZones: t.Optional(t.Array(t.String())),
    NumCacheNodes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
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
    OutpostMode: t.Optional(
      t.UnionEnum(['single-outpost', 'cross-outpost'], { default: undefined }),
    ),
    PreferredOutpostArn: t.Optional(t.String()),
    PreferredOutpostArns: t.Optional(t.Array(t.String())),
    LogDeliveryConfigurations: t.Optional(
      t.Array(t.Intersect([LogDeliveryConfigurationRequestSchema, t.Unknown()])),
    ),
    TransitEncryptionEnabled: t.Optional(t.Boolean()),
    NetworkType: t.Optional(t.UnionEnum(['ipv4', 'ipv6', 'dual_stack'], { default: undefined })),
    IpDiscovery: t.Optional(t.UnionEnum(['ipv4', 'ipv6'], { default: undefined })),
    Action: t.Literal('CreateCacheCluster'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_CreateCacheClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateCacheClusterQuery: t.Object({
    Action: t.Literal('CreateCacheCluster'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_CreateCacheClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatecacheclusterModel = {
  [k in keyof typeof ActionCreatecacheclusterModel]: UnwrapSchema<
    (typeof ActionCreatecacheclusterModel)[k]
  >
}

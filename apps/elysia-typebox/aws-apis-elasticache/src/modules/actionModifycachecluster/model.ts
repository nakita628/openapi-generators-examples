import { t, type UnwrapSchema } from 'elysia'
import { LogDeliveryConfigurationRequestSchema } from '../../components/schemas'

export const ActionModifycacheclusterModel = {
  GET_ModifyCacheClusterQuery: t.Object({
    CacheClusterId: t.String(),
    NumCacheNodes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    CacheNodeIdsToRemove: t.Optional(t.Array(t.String())),
    AZMode: t.Optional(t.UnionEnum(['single-az', 'cross-az'], { default: undefined })),
    NewAvailabilityZones: t.Optional(t.Array(t.String())),
    CacheSecurityGroupNames: t.Optional(t.Array(t.String())),
    SecurityGroupIds: t.Optional(t.Array(t.String())),
    PreferredMaintenanceWindow: t.Optional(t.String()),
    NotificationTopicArn: t.Optional(t.String()),
    CacheParameterGroupName: t.Optional(t.String()),
    NotificationTopicStatus: t.Optional(t.String()),
    ApplyImmediately: t.Optional(t.Boolean()),
    EngineVersion: t.Optional(t.String()),
    AutoMinorVersionUpgrade: t.Optional(t.Boolean()),
    SnapshotRetentionLimit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    SnapshotWindow: t.Optional(t.String()),
    CacheNodeType: t.Optional(t.String()),
    AuthToken: t.Optional(t.String()),
    AuthTokenUpdateStrategy: t.Optional(
      t.UnionEnum(['SET', 'ROTATE', 'DELETE'], { default: undefined }),
    ),
    LogDeliveryConfigurations: t.Optional(
      t.Array(t.Intersect([LogDeliveryConfigurationRequestSchema, t.Unknown()])),
    ),
    IpDiscovery: t.Optional(t.UnionEnum(['ipv4', 'ipv6'], { default: undefined })),
    Action: t.Literal('ModifyCacheCluster'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_ModifyCacheClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyCacheClusterQuery: t.Object({
    Action: t.Literal('ModifyCacheCluster'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_ModifyCacheClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifycacheclusterModel = {
  [k in keyof typeof ActionModifycacheclusterModel]: UnwrapSchema<
    (typeof ActionModifycacheclusterModel)[k]
  >
}

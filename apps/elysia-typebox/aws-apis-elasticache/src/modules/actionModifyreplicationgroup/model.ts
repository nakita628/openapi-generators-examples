import { t, type UnwrapSchema } from 'elysia'
import { LogDeliveryConfigurationRequestSchema } from '../../components/schemas'

export const ActionModifyreplicationgroupModel = {
  GET_ModifyReplicationGroupQuery: t.Object({
    ReplicationGroupId: t.String(),
    ReplicationGroupDescription: t.Optional(t.String()),
    PrimaryClusterId: t.Optional(t.String()),
    SnapshottingClusterId: t.Optional(t.String()),
    AutomaticFailoverEnabled: t.Optional(t.Boolean()),
    MultiAZEnabled: t.Optional(t.Boolean()),
    NodeGroupId: t.Optional(t.String()),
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
    UserGroupIdsToAdd: t.Optional(
      t.Array(t.String({ pattern: '[a-zA-Z][a-zA-Z0-9\\-]*', minLength: 1 })),
    ),
    UserGroupIdsToRemove: t.Optional(
      t.Array(t.String({ pattern: '[a-zA-Z][a-zA-Z0-9\\-]*', minLength: 1 })),
    ),
    RemoveUserGroups: t.Optional(t.Boolean()),
    LogDeliveryConfigurations: t.Optional(
      t.Array(t.Intersect([LogDeliveryConfigurationRequestSchema, t.Unknown()])),
    ),
    IpDiscovery: t.Optional(t.UnionEnum(['ipv4', 'ipv6'], { default: undefined })),
    TransitEncryptionEnabled: t.Optional(t.Boolean()),
    TransitEncryptionMode: t.Optional(
      t.UnionEnum(['preferred', 'required'], { default: undefined }),
    ),
    ClusterMode: t.Optional(
      t.UnionEnum(['enabled', 'disabled', 'compatible'], { default: undefined }),
    ),
    Action: t.Literal('ModifyReplicationGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_ModifyReplicationGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyReplicationGroupQuery: t.Object({
    Action: t.Literal('ModifyReplicationGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_ModifyReplicationGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyreplicationgroupModel = {
  [k in keyof typeof ActionModifyreplicationgroupModel]: UnwrapSchema<
    (typeof ActionModifyreplicationgroupModel)[k]
  >
}

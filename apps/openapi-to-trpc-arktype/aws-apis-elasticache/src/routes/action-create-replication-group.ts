import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  LogDeliveryConfigurationRequestSchema,
  NodeGroupConfigurationSchema,
  StringSchema,
  TagSchema,
  UserGroupIdSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateReplicationGroupRouter = t.router({
  getActionCreateReplicationGroup: t.procedure
    .input(
      type({
        ReplicationGroupId: 'string',
        ReplicationGroupDescription: 'string',
        'GlobalReplicationGroupId?': 'string',
        'PrimaryClusterId?': 'string',
        'AutomaticFailoverEnabled?': 'boolean',
        'MultiAZEnabled?': 'boolean',
        'NumCacheClusters?': 'number.integer',
        'PreferredCacheClusterAZs?': type(type(StringSchema).and('unknown')).array(),
        'NumNodeGroups?': 'number.integer',
        'ReplicasPerNodeGroup?': 'number.integer',
        'NodeGroupConfiguration?': type(type(NodeGroupConfigurationSchema).and('unknown')).array(),
        'CacheNodeType?': 'string',
        'Engine?': 'string',
        'EngineVersion?': 'string',
        'CacheParameterGroupName?': 'string',
        'CacheSubnetGroupName?': 'string',
        'CacheSecurityGroupNames?': type(type(StringSchema).and('unknown')).array(),
        'SecurityGroupIds?': type(type(StringSchema).and('unknown')).array(),
        'Tags?': type(type(TagSchema).and('unknown')).array(),
        'SnapshotArns?': type(type(StringSchema).and('unknown')).array(),
        'SnapshotName?': 'string',
        'PreferredMaintenanceWindow?': 'string',
        'Port?': 'number.integer',
        'NotificationTopicArn?': 'string',
        'AutoMinorVersionUpgrade?': 'boolean',
        'SnapshotRetentionLimit?': 'number.integer',
        'SnapshotWindow?': 'string',
        'AuthToken?': 'string',
        'TransitEncryptionEnabled?': 'boolean',
        'AtRestEncryptionEnabled?': 'boolean',
        'KmsKeyId?': 'string',
        'UserGroupIds?': type(type(UserGroupIdSchema).array()).and(type('unknown[] >= 1')),
        'LogDeliveryConfigurations?': type(
          type(LogDeliveryConfigurationRequestSchema).and('unknown'),
        ).array(),
        'DataTieringEnabled?': 'boolean',
        'NetworkType?': "'ipv4' | 'ipv6' | 'dual_stack'",
        'IpDiscovery?': "'ipv4' | 'ipv6'",
        'TransitEncryptionMode?': "'preferred' | 'required'",
        'ClusterMode?': "'enabled' | 'disabled' | 'compatible'",
        Action: "'CreateReplicationGroup'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateReplicationGroup: t.procedure
    .input(type({ Action: "'CreateReplicationGroup'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

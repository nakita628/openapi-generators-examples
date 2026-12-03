import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  LogDeliveryConfigurationRequestSchema,
  StringSchema,
  UserGroupIdSchema,
} from '../components'

const t = initTRPC.create()

export const ActionModifyReplicationGroupRouter = t.router({
  getActionModifyReplicationGroup: t.procedure
    .input(
      type({
        ReplicationGroupId: 'string',
        'ReplicationGroupDescription?': 'string',
        'PrimaryClusterId?': 'string',
        'SnapshottingClusterId?': 'string',
        'AutomaticFailoverEnabled?': 'boolean',
        'MultiAZEnabled?': 'boolean',
        'NodeGroupId?': 'string',
        'CacheSecurityGroupNames?': type(type(StringSchema).and('unknown')).array(),
        'SecurityGroupIds?': type(type(StringSchema).and('unknown')).array(),
        'PreferredMaintenanceWindow?': 'string',
        'NotificationTopicArn?': 'string',
        'CacheParameterGroupName?': 'string',
        'NotificationTopicStatus?': 'string',
        'ApplyImmediately?': 'boolean',
        'EngineVersion?': 'string',
        'AutoMinorVersionUpgrade?': 'boolean',
        'SnapshotRetentionLimit?': 'number.integer',
        'SnapshotWindow?': 'string',
        'CacheNodeType?': 'string',
        'AuthToken?': 'string',
        'AuthTokenUpdateStrategy?': "'SET' | 'ROTATE' | 'DELETE'",
        'UserGroupIdsToAdd?': type(UserGroupIdSchema).array(),
        'UserGroupIdsToRemove?': type(UserGroupIdSchema).array(),
        'RemoveUserGroups?': 'boolean',
        'LogDeliveryConfigurations?': type(
          type(LogDeliveryConfigurationRequestSchema).and('unknown'),
        ).array(),
        'IpDiscovery?': "'ipv4' | 'ipv6'",
        'TransitEncryptionEnabled?': 'boolean',
        'TransitEncryptionMode?': "'preferred' | 'required'",
        'ClusterMode?': "'enabled' | 'disabled' | 'compatible'",
        Action: "'ModifyReplicationGroup'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyReplicationGroup: t.procedure
    .input(type({ Action: "'ModifyReplicationGroup'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

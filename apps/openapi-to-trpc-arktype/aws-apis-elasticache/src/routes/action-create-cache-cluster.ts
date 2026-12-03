import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LogDeliveryConfigurationRequestSchema, StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateCacheClusterRouter = t.router({
  getActionCreateCacheCluster: t.procedure
    .input(
      type({
        CacheClusterId: 'string',
        'ReplicationGroupId?': 'string',
        'AZMode?': "'single-az' | 'cross-az'",
        'PreferredAvailabilityZone?': 'string',
        'PreferredAvailabilityZones?': type(type(StringSchema).and('unknown')).array(),
        'NumCacheNodes?': 'number.integer',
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
        'OutpostMode?': "'single-outpost' | 'cross-outpost'",
        'PreferredOutpostArn?': 'string',
        'PreferredOutpostArns?': type(type(StringSchema).and('unknown')).array(),
        'LogDeliveryConfigurations?': type(
          type(LogDeliveryConfigurationRequestSchema).and('unknown'),
        ).array(),
        'TransitEncryptionEnabled?': 'boolean',
        'NetworkType?': "'ipv4' | 'ipv6' | 'dual_stack'",
        'IpDiscovery?': "'ipv4' | 'ipv6'",
        Action: "'CreateCacheCluster'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateCacheCluster: t.procedure
    .input(type({ Action: "'CreateCacheCluster'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

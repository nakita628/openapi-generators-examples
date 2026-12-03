import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LogDeliveryConfigurationRequestSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyCacheClusterRouter = t.router({
  getActionModifyCacheCluster: t.procedure
    .input(
      type({
        CacheClusterId: 'string',
        'NumCacheNodes?': 'number.integer',
        'CacheNodeIdsToRemove?': type(type(StringSchema).and('unknown')).array(),
        'AZMode?': "'single-az' | 'cross-az'",
        'NewAvailabilityZones?': type(type(StringSchema).and('unknown')).array(),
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
        'LogDeliveryConfigurations?': type(
          type(LogDeliveryConfigurationRequestSchema).and('unknown'),
        ).array(),
        'IpDiscovery?': "'ipv4' | 'ipv6'",
        Action: "'ModifyCacheCluster'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyCacheCluster: t.procedure
    .input(type({ Action: "'ModifyCacheCluster'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

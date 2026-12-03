import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  TagSchema,
  StringSchema,
  UserGroupIdSchema,
  AllowedNodeGroupIdSchema,
  DestinationDetailsSchema,
  DestinationTypeSchema,
  LogTypeSchema,
  LogFormatSchema,
} from '../components'

export const actionCreateReplicationGroupHandler = new Hono()
  .get(
    '/#Action=CreateReplicationGroup',
    sValidator(
      'query',
      type({
        ReplicationGroupId: 'string',
        ReplicationGroupDescription: 'string',
        'GlobalReplicationGroupId?': 'string',
        'PrimaryClusterId?': 'string',
        'AutomaticFailoverEnabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'MultiAZEnabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'NumCacheClusters?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'PreferredCacheClusterAZs?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'NumNodeGroups?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ReplicasPerNodeGroup?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'NodeGroupConfiguration?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type({
                'NodeGroupId?': type(AllowedNodeGroupIdSchema).and(
                  type('unknown').describe(
                    'Either the ElastiCache for Redis supplied 4-digit id or a user supplied id for the node group these configuration values apply to.',
                  ),
                ),
                'Slots?': type(StringSchema).and(
                  type('unknown').describe(
                    '<p>A string that specifies the keyspace for a particular node group. Keyspaces range from 0 to 16,383. The string is in the format <code>startkey-endkey</code>.</p> <p>Example: <code>"0-3999"</code> </p>',
                  ),
                ),
                'ReplicaCount?': type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).and(
                  type('unknown').describe(
                    'The number of read replica nodes in this node group (shard).',
                  ),
                ),
                'PrimaryAvailabilityZone?': type(StringSchema).and(
                  type('unknown').describe(
                    'The Availability Zone where the primary node of this node group (shard) is launched.',
                  ),
                ),
                'ReplicaAvailabilityZones?': type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type(StringSchema).and('unknown')).array(),
                  ),
                ).and(
                  type('unknown').describe(
                    'A list of Availability Zones to be used for the read replicas. The number of Availability Zones in this list must match the value of <code>ReplicaCount</code> or <code>ReplicasPerNodeGroup</code> if not specified.',
                  ),
                ),
                'PrimaryOutpostArn?': type(StringSchema).and(
                  type('unknown').describe('The outpost ARN of the primary node.'),
                ),
                'ReplicaOutpostArns?': type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type(StringSchema).and('unknown')).array(),
                  ),
                ).and(type('unknown').describe('The outpost ARN of the node replicas.')),
              }).describe(
                'Node group (shard) configuration options. Each node group (shard) configuration has the following: <code>Slots</code>, <code>PrimaryAvailabilityZone</code>, <code>ReplicaAvailabilityZones</code>, <code>ReplicaCount</code>.',
              ),
            ).and('unknown'),
          ).array(),
        ),
        'CacheNodeType?': 'string',
        'Engine?': 'string',
        'EngineVersion?': 'string',
        'CacheParameterGroupName?': 'string',
        'CacheSubnetGroupName?': 'string',
        'CacheSecurityGroupNames?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'SecurityGroupIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        'SnapshotArns?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'SnapshotName?': 'string',
        'PreferredMaintenanceWindow?': 'string',
        'Port?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'NotificationTopicArn?': 'string',
        'AutoMinorVersionUpgrade?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'SnapshotRetentionLimit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'SnapshotWindow?': 'string',
        'AuthToken?': 'string',
        'TransitEncryptionEnabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'AtRestEncryptionEnabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'KmsKeyId?': 'string',
        'UserGroupIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(UserGroupIdSchema).array()).and(type('unknown[] >= 1')),
        ),
        'LogDeliveryConfigurations?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type({
                'LogType?': type(LogTypeSchema).and(
                  type('unknown').describe(
                    'Refers to <a href="https://redis.io/commands/slowlog">slow-log</a> or engine-log..',
                  ),
                ),
                'DestinationType?': type(DestinationTypeSchema).and(
                  type('unknown').describe(
                    'Specify either <code>cloudwatch-logs</code> or <code>kinesis-firehose</code> as the destination type.',
                  ),
                ),
                'DestinationDetails?': type(DestinationDetailsSchema).and(
                  type('unknown').describe(
                    'Configuration details of either a CloudWatch Logs destination or Kinesis Data Firehose destination.',
                  ),
                ),
                'LogFormat?': type(LogFormatSchema).and(
                  type('unknown').describe('Specifies either JSON or TEXT'),
                ),
                'Enabled?': type(
                  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                ).and(
                  type('unknown').describe(
                    'Specify if log delivery is enabled. Default <code>true</code>.',
                  ),
                ),
              }).describe('Specifies the destination, format and type of the logs. '),
            ).and('unknown'),
          ).array(),
        ),
        'DataTieringEnabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'NetworkType?': "'ipv4' | 'ipv6' | 'dual_stack'",
        'IpDiscovery?': "'ipv4' | 'ipv6'",
        'TransitEncryptionMode?': "'preferred' | 'required'",
        'ClusterMode?': "'enabled' | 'disabled' | 'compatible'",
        Action: "'CreateReplicationGroup'",
        Version: "'2015-02-02'",
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateReplicationGroup',
    sValidator('query', type({ Action: "'CreateReplicationGroup'", Version: "'2015-02-02'" })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

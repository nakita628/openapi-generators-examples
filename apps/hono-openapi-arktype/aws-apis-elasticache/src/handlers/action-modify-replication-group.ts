import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CacheClusterNotFoundFaultSchema,
  CacheParameterGroupNotFoundFaultSchema,
  CacheSecurityGroupNotFoundFaultSchema,
  InvalidReplicationGroupStateFaultSchema,
  ReplicationGroupNotFoundFaultSchema,
  UserGroupNotFoundFaultSchema,
  InvalidCacheSecurityGroupStateFaultSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  StringSchema,
  InsufficientCacheClusterCapacityFaultSchema,
  NodeQuotaForClusterExceededFaultSchema,
  NodeQuotaForCustomerExceededFaultSchema,
  InvalidVPCNetworkStateFaultSchema,
  UserGroupIdSchema,
  InvalidCacheClusterStateFaultSchema,
  InvalidUserGroupStateFaultSchema,
  InvalidKMSKeyFaultSchema,
  ModifyReplicationGroupResultSchema,
  DestinationDetailsSchema,
  DestinationTypeSchema,
  LogTypeSchema,
  LogFormatSchema,
} from '../components'

export const actionModifyReplicationGroupHandler = new Hono()
  .get(
    '/#Action=ModifyReplicationGroup',
    describeRoute({
      operationId: 'GET_ModifyReplicationGroup',
      description:
        '<p>Modifies the settings for a replication group.</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/scaling-redis-cluster-mode-enabled.html">Scaling for Amazon ElastiCache for Redis (cluster mode enabled)</a> in the ElastiCache User Guide</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/APIReference/API_ModifyReplicationGroupShardConfiguration.html">ModifyReplicationGroupShardConfiguration</a> in the ElastiCache API Reference</p> </li> </ul> <note> <p>This operation is valid for Redis only.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyReplicationGroupResultSchema) } },
        },
        '480': {
          description: 'ReplicationGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ReplicationGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidReplicationGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidReplicationGroupStateFaultSchema) } },
        },
        '482': {
          description: 'InvalidUserGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidUserGroupStateFaultSchema) } },
        },
        '483': {
          description: 'UserGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(UserGroupNotFoundFaultSchema) } },
        },
        '484': {
          description: 'InvalidCacheClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidCacheClusterStateFaultSchema) } },
        },
        '485': {
          description: 'InvalidCacheSecurityGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidCacheSecurityGroupStateFaultSchema) } },
        },
        '486': {
          description: 'InsufficientCacheClusterCapacityFault',
          content: {
            'text/xml': { schema: resolver(InsufficientCacheClusterCapacityFaultSchema) },
          },
        },
        '487': {
          description: 'CacheClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(CacheClusterNotFoundFaultSchema) } },
        },
        '488': {
          description: 'NodeQuotaForClusterExceededFault',
          content: { 'text/xml': { schema: resolver(NodeQuotaForClusterExceededFaultSchema) } },
        },
        '489': {
          description: 'NodeQuotaForCustomerExceededFault',
          content: { 'text/xml': { schema: resolver(NodeQuotaForCustomerExceededFaultSchema) } },
        },
        '490': {
          description: 'CacheSecurityGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(CacheSecurityGroupNotFoundFaultSchema) } },
        },
        '491': {
          description: 'CacheParameterGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(CacheParameterGroupNotFoundFaultSchema) } },
        },
        '492': {
          description: 'InvalidVPCNetworkStateFault',
          content: { 'text/xml': { schema: resolver(InvalidVPCNetworkStateFaultSchema) } },
        },
        '493': {
          description: 'InvalidKMSKeyFault',
          content: { 'text/xml': { schema: resolver(InvalidKMSKeyFaultSchema) } },
        },
        '494': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '495': {
          description: 'InvalidParameterCombinationException',
          content: { 'text/xml': { schema: resolver(InvalidParameterCombinationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        ReplicationGroupId: 'string',
        'ReplicationGroupDescription?': 'string',
        'PrimaryClusterId?': 'string',
        'SnapshottingClusterId?': 'string',
        'AutomaticFailoverEnabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'MultiAZEnabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'NodeGroupId?': 'string',
        'CacheSecurityGroupNames?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'SecurityGroupIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'PreferredMaintenanceWindow?': 'string',
        'NotificationTopicArn?': 'string',
        'CacheParameterGroupName?': 'string',
        'NotificationTopicStatus?': 'string',
        'ApplyImmediately?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'EngineVersion?': 'string',
        'AutoMinorVersionUpgrade?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'SnapshotRetentionLimit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'SnapshotWindow?': 'string',
        'CacheNodeType?': 'string',
        'AuthToken?': 'string',
        'AuthTokenUpdateStrategy?': "'SET' | 'ROTATE' | 'DELETE'",
        'UserGroupIdsToAdd?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(UserGroupIdSchema).array(),
        ),
        'UserGroupIdsToRemove?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(UserGroupIdSchema).array(),
        ),
        'RemoveUserGroups?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        'IpDiscovery?': "'ipv4' | 'ipv6'",
        'TransitEncryptionEnabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'TransitEncryptionMode?': "'preferred' | 'required'",
        'ClusterMode?': "'enabled' | 'disabled' | 'compatible'",
        Action: "'ModifyReplicationGroup'",
        Version: "'2015-02-02'",
      }),
    ),
    validator(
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
    '/#Action=ModifyReplicationGroup',
    describeRoute({
      operationId: 'POST_ModifyReplicationGroup',
      description:
        '<p>Modifies the settings for a replication group.</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/scaling-redis-cluster-mode-enabled.html">Scaling for Amazon ElastiCache for Redis (cluster mode enabled)</a> in the ElastiCache User Guide</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/APIReference/API_ModifyReplicationGroupShardConfiguration.html">ModifyReplicationGroupShardConfiguration</a> in the ElastiCache API Reference</p> </li> </ul> <note> <p>This operation is valid for Redis only.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyReplicationGroupResultSchema) } },
        },
        '480': {
          description: 'ReplicationGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ReplicationGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidReplicationGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidReplicationGroupStateFaultSchema) } },
        },
        '482': {
          description: 'InvalidUserGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidUserGroupStateFaultSchema) } },
        },
        '483': {
          description: 'UserGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(UserGroupNotFoundFaultSchema) } },
        },
        '484': {
          description: 'InvalidCacheClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidCacheClusterStateFaultSchema) } },
        },
        '485': {
          description: 'InvalidCacheSecurityGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidCacheSecurityGroupStateFaultSchema) } },
        },
        '486': {
          description: 'InsufficientCacheClusterCapacityFault',
          content: {
            'text/xml': { schema: resolver(InsufficientCacheClusterCapacityFaultSchema) },
          },
        },
        '487': {
          description: 'CacheClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(CacheClusterNotFoundFaultSchema) } },
        },
        '488': {
          description: 'NodeQuotaForClusterExceededFault',
          content: { 'text/xml': { schema: resolver(NodeQuotaForClusterExceededFaultSchema) } },
        },
        '489': {
          description: 'NodeQuotaForCustomerExceededFault',
          content: { 'text/xml': { schema: resolver(NodeQuotaForCustomerExceededFaultSchema) } },
        },
        '490': {
          description: 'CacheSecurityGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(CacheSecurityGroupNotFoundFaultSchema) } },
        },
        '491': {
          description: 'CacheParameterGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(CacheParameterGroupNotFoundFaultSchema) } },
        },
        '492': {
          description: 'InvalidVPCNetworkStateFault',
          content: { 'text/xml': { schema: resolver(InvalidVPCNetworkStateFaultSchema) } },
        },
        '493': {
          description: 'InvalidKMSKeyFault',
          content: { 'text/xml': { schema: resolver(InvalidKMSKeyFaultSchema) } },
        },
        '494': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '495': {
          description: 'InvalidParameterCombinationException',
          content: { 'text/xml': { schema: resolver(InvalidParameterCombinationExceptionSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'ModifyReplicationGroup'", Version: "'2015-02-02'" })),
    validator(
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

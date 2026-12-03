import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  TagSchema,
  CacheClusterNotFoundFaultSchema,
  CacheParameterGroupNotFoundFaultSchema,
  CacheSecurityGroupNotFoundFaultSchema,
  CacheSubnetGroupNotFoundFaultSchema,
  UserGroupNotFoundFaultSchema,
  TagQuotaPerResourceExceededSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  StringSchema,
  InsufficientCacheClusterCapacityFaultSchema,
  ClusterQuotaForCustomerExceededFaultSchema,
  NodeQuotaForClusterExceededFaultSchema,
  NodeQuotaForCustomerExceededFaultSchema,
  InvalidVPCNetworkStateFaultSchema,
  CreateReplicationGroupResultSchema,
  UserGroupIdSchema,
  InvalidCacheClusterStateFaultSchema,
  ReplicationGroupAlreadyExistsFaultSchema,
  InvalidUserGroupStateFaultSchema,
  NodeGroupsPerReplicationGroupQuotaExceededFaultSchema,
  GlobalReplicationGroupNotFoundFaultSchema,
  InvalidGlobalReplicationGroupStateFaultSchema,
  AllowedNodeGroupIdSchema,
  DestinationDetailsSchema,
  DestinationTypeSchema,
  LogTypeSchema,
  LogFormatSchema,
} from '../components'

export const actionCreateReplicationGroupHandler = new Hono()
  .get(
    '/#Action=CreateReplicationGroup',
    describeRoute({
      operationId: 'GET_CreateReplicationGroup',
      description:
        '<p>Creates a Redis (cluster mode disabled) or a Redis (cluster mode enabled) replication group.</p> <p>This API can be used to create a standalone regional replication group or a secondary replication group associated with a Global datastore.</p> <p>A Redis (cluster mode disabled) replication group is a collection of clusters, where one of the clusters is a read/write primary and the others are read-only replicas. Writes to the primary are asynchronously propagated to the replicas.</p> <p>A Redis cluster-mode enabled cluster is comprised of from 1 to 90 shards (API/CLI: node groups). Each shard has a primary node and up to 5 read-only replica nodes. The configuration can range from 90 shards and 0 replicas to 15 shards and 5 replicas, which is the maximum number or replicas allowed. </p> <p>The node or shard limit can be increased to a maximum of 500 per cluster if the Redis engine version is 5.0.6 or higher. For example, you can choose to configure a 500 node cluster that ranges between 83 shards (one primary and 5 replicas per shard) and 500 shards (single primary and no replicas). Make sure there are enough available IP addresses to accommodate the increase. Common pitfalls include the subnets in the subnet group have too small a CIDR range or the subnets are shared and heavily used by other clusters. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/SubnetGroups.Creating.html">Creating a Subnet Group</a>. For versions below 5.0.6, the limit is 250 per cluster.</p> <p>To request a limit increase, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_service_limits.html">Amazon Service Limits</a> and choose the limit type <b>Nodes per cluster per instance type</b>. </p> <p>When a Redis (cluster mode disabled) replication group has been successfully created, you can add one or more read replicas to it, up to a total of 5 read replicas. If you need to increase or decrease the number of node groups (console: shards), you can avail yourself of ElastiCache for Redis\' scaling. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Scaling.html">Scaling ElastiCache for Redis Clusters</a> in the <i>ElastiCache User Guide</i>.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateReplicationGroupResultSchema) } },
        },
        '480': {
          description: 'CacheClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(CacheClusterNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidCacheClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidCacheClusterStateFaultSchema) } },
        },
        '482': {
          description: 'ReplicationGroupAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(ReplicationGroupAlreadyExistsFaultSchema) } },
        },
        '483': {
          description: 'InvalidUserGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidUserGroupStateFaultSchema) } },
        },
        '484': {
          description: 'UserGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(UserGroupNotFoundFaultSchema) } },
        },
        '485': {
          description: 'InsufficientCacheClusterCapacityFault',
          content: {
            'text/xml': { schema: resolver(InsufficientCacheClusterCapacityFaultSchema) },
          },
        },
        '486': {
          description: 'CacheSecurityGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(CacheSecurityGroupNotFoundFaultSchema) } },
        },
        '487': {
          description: 'CacheSubnetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(CacheSubnetGroupNotFoundFaultSchema) } },
        },
        '488': {
          description: 'ClusterQuotaForCustomerExceededFault',
          content: { 'text/xml': { schema: resolver(ClusterQuotaForCustomerExceededFaultSchema) } },
        },
        '489': {
          description: 'NodeQuotaForClusterExceededFault',
          content: { 'text/xml': { schema: resolver(NodeQuotaForClusterExceededFaultSchema) } },
        },
        '490': {
          description: 'NodeQuotaForCustomerExceededFault',
          content: { 'text/xml': { schema: resolver(NodeQuotaForCustomerExceededFaultSchema) } },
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
          description: 'TagQuotaPerResourceExceeded',
          content: { 'text/xml': { schema: resolver(TagQuotaPerResourceExceededSchema) } },
        },
        '494': {
          description: 'NodeGroupsPerReplicationGroupQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(NodeGroupsPerReplicationGroupQuotaExceededFaultSchema) },
          },
        },
        '495': {
          description: 'GlobalReplicationGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(GlobalReplicationGroupNotFoundFaultSchema) } },
        },
        '496': {
          description: 'InvalidGlobalReplicationGroupStateFault',
          content: {
            'text/xml': { schema: resolver(InvalidGlobalReplicationGroupStateFaultSchema) },
          },
        },
        '497': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '498': {
          description: 'InvalidParameterCombinationException',
          content: { 'text/xml': { schema: resolver(InvalidParameterCombinationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        ReplicationGroupId: v.string(),
        ReplicationGroupDescription: v.string(),
        GlobalReplicationGroupId: v.optional(v.string()),
        PrimaryClusterId: v.optional(v.string()),
        AutomaticFailoverEnabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        MultiAZEnabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        NumCacheClusters: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        PreferredCacheClusterAZs: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        NumNodeGroups: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        ReplicasPerNodeGroup: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        NodeGroupConfiguration: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.intersect([
                v.pipe(
                  v.partial(
                    v.object({
                      NodeGroupId: v.intersect([
                        AllowedNodeGroupIdSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'Either the ElastiCache for Redis supplied 4-digit id or a user supplied id for the node group these configuration values apply to.',
                          ),
                        ),
                      ]),
                      Slots: v.intersect([
                        StringSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            '<p>A string that specifies the keyspace for a particular node group. Keyspaces range from 0 to 16,383. The string is in the format <code>startkey-endkey</code>.</p> <p>Example: <code>"0-3999"</code> </p>',
                          ),
                        ),
                      ]),
                      ReplicaCount: v.intersect([
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.pipe(
                          v.any(),
                          v.description(
                            'The number of read replica nodes in this node group (shard).',
                          ),
                        ),
                      ]),
                      PrimaryAvailabilityZone: v.intersect([
                        StringSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'The Availability Zone where the primary node of this node group (shard) is launched.',
                          ),
                        ),
                      ]),
                      ReplicaAvailabilityZones: v.intersect([
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.intersect([StringSchema, v.any()])),
                        ),
                        v.pipe(
                          v.any(),
                          v.description(
                            'A list of Availability Zones to be used for the read replicas. The number of Availability Zones in this list must match the value of <code>ReplicaCount</code> or <code>ReplicasPerNodeGroup</code> if not specified.',
                          ),
                        ),
                      ]),
                      PrimaryOutpostArn: v.intersect([
                        StringSchema,
                        v.pipe(v.any(), v.description('The outpost ARN of the primary node.')),
                      ]),
                      ReplicaOutpostArns: v.intersect([
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.intersect([StringSchema, v.any()])),
                        ),
                        v.pipe(v.any(), v.description('The outpost ARN of the node replicas.')),
                      ]),
                    }),
                  ),
                  v.description(
                    'Node group (shard) configuration options. Each node group (shard) configuration has the following: <code>Slots</code>, <code>PrimaryAvailabilityZone</code>, <code>ReplicaAvailabilityZones</code>, <code>ReplicaCount</code>.',
                  ),
                ),
                v.any(),
              ]),
            ),
          ),
        ),
        CacheNodeType: v.optional(v.string()),
        Engine: v.optional(v.string()),
        EngineVersion: v.optional(v.string()),
        CacheParameterGroupName: v.optional(v.string()),
        CacheSubnetGroupName: v.optional(v.string()),
        CacheSecurityGroupNames: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        SecurityGroupIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([TagSchema, v.any()])),
          ),
        ),
        SnapshotArns: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        SnapshotName: v.optional(v.string()),
        PreferredMaintenanceWindow: v.optional(v.string()),
        Port: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        NotificationTopicArn: v.optional(v.string()),
        AutoMinorVersionUpgrade: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        SnapshotRetentionLimit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        SnapshotWindow: v.optional(v.string()),
        AuthToken: v.optional(v.string()),
        TransitEncryptionEnabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        AtRestEncryptionEnabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        KmsKeyId: v.optional(v.string()),
        UserGroupIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(UserGroupIdSchema),
            v.minLength(1),
          ),
        ),
        LogDeliveryConfigurations: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.intersect([
                v.pipe(
                  v.partial(
                    v.object({
                      LogType: v.intersect([
                        LogTypeSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'Refers to <a href="https://redis.io/commands/slowlog">slow-log</a> or engine-log..',
                          ),
                        ),
                      ]),
                      DestinationType: v.intersect([
                        DestinationTypeSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'Specify either <code>cloudwatch-logs</code> or <code>kinesis-firehose</code> as the destination type.',
                          ),
                        ),
                      ]),
                      DestinationDetails: v.intersect([
                        DestinationDetailsSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'Configuration details of either a CloudWatch Logs destination or Kinesis Data Firehose destination.',
                          ),
                        ),
                      ]),
                      LogFormat: v.intersect([
                        LogFormatSchema,
                        v.pipe(v.any(), v.description('Specifies either JSON or TEXT')),
                      ]),
                      Enabled: v.intersect([
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.pipe(
                          v.any(),
                          v.description(
                            'Specify if log delivery is enabled. Default <code>true</code>.',
                          ),
                        ),
                      ]),
                    }),
                  ),
                  v.description('Specifies the destination, format and type of the logs. '),
                ),
                v.any(),
              ]),
            ),
          ),
        ),
        DataTieringEnabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        NetworkType: v.optional(v.picklist(['ipv4', 'ipv6', 'dual_stack'])),
        IpDiscovery: v.optional(v.picklist(['ipv4', 'ipv6'])),
        TransitEncryptionMode: v.optional(v.picklist(['preferred', 'required'])),
        ClusterMode: v.optional(v.picklist(['enabled', 'disabled', 'compatible'])),
        Action: v.literal('CreateReplicationGroup'),
        Version: v.literal('2015-02-02'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateReplicationGroup',
    describeRoute({
      operationId: 'POST_CreateReplicationGroup',
      description:
        '<p>Creates a Redis (cluster mode disabled) or a Redis (cluster mode enabled) replication group.</p> <p>This API can be used to create a standalone regional replication group or a secondary replication group associated with a Global datastore.</p> <p>A Redis (cluster mode disabled) replication group is a collection of clusters, where one of the clusters is a read/write primary and the others are read-only replicas. Writes to the primary are asynchronously propagated to the replicas.</p> <p>A Redis cluster-mode enabled cluster is comprised of from 1 to 90 shards (API/CLI: node groups). Each shard has a primary node and up to 5 read-only replica nodes. The configuration can range from 90 shards and 0 replicas to 15 shards and 5 replicas, which is the maximum number or replicas allowed. </p> <p>The node or shard limit can be increased to a maximum of 500 per cluster if the Redis engine version is 5.0.6 or higher. For example, you can choose to configure a 500 node cluster that ranges between 83 shards (one primary and 5 replicas per shard) and 500 shards (single primary and no replicas). Make sure there are enough available IP addresses to accommodate the increase. Common pitfalls include the subnets in the subnet group have too small a CIDR range or the subnets are shared and heavily used by other clusters. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/SubnetGroups.Creating.html">Creating a Subnet Group</a>. For versions below 5.0.6, the limit is 250 per cluster.</p> <p>To request a limit increase, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_service_limits.html">Amazon Service Limits</a> and choose the limit type <b>Nodes per cluster per instance type</b>. </p> <p>When a Redis (cluster mode disabled) replication group has been successfully created, you can add one or more read replicas to it, up to a total of 5 read replicas. If you need to increase or decrease the number of node groups (console: shards), you can avail yourself of ElastiCache for Redis\' scaling. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Scaling.html">Scaling ElastiCache for Redis Clusters</a> in the <i>ElastiCache User Guide</i>.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateReplicationGroupResultSchema) } },
        },
        '480': {
          description: 'CacheClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(CacheClusterNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidCacheClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidCacheClusterStateFaultSchema) } },
        },
        '482': {
          description: 'ReplicationGroupAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(ReplicationGroupAlreadyExistsFaultSchema) } },
        },
        '483': {
          description: 'InvalidUserGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidUserGroupStateFaultSchema) } },
        },
        '484': {
          description: 'UserGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(UserGroupNotFoundFaultSchema) } },
        },
        '485': {
          description: 'InsufficientCacheClusterCapacityFault',
          content: {
            'text/xml': { schema: resolver(InsufficientCacheClusterCapacityFaultSchema) },
          },
        },
        '486': {
          description: 'CacheSecurityGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(CacheSecurityGroupNotFoundFaultSchema) } },
        },
        '487': {
          description: 'CacheSubnetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(CacheSubnetGroupNotFoundFaultSchema) } },
        },
        '488': {
          description: 'ClusterQuotaForCustomerExceededFault',
          content: { 'text/xml': { schema: resolver(ClusterQuotaForCustomerExceededFaultSchema) } },
        },
        '489': {
          description: 'NodeQuotaForClusterExceededFault',
          content: { 'text/xml': { schema: resolver(NodeQuotaForClusterExceededFaultSchema) } },
        },
        '490': {
          description: 'NodeQuotaForCustomerExceededFault',
          content: { 'text/xml': { schema: resolver(NodeQuotaForCustomerExceededFaultSchema) } },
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
          description: 'TagQuotaPerResourceExceeded',
          content: { 'text/xml': { schema: resolver(TagQuotaPerResourceExceededSchema) } },
        },
        '494': {
          description: 'NodeGroupsPerReplicationGroupQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(NodeGroupsPerReplicationGroupQuotaExceededFaultSchema) },
          },
        },
        '495': {
          description: 'GlobalReplicationGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(GlobalReplicationGroupNotFoundFaultSchema) } },
        },
        '496': {
          description: 'InvalidGlobalReplicationGroupStateFault',
          content: {
            'text/xml': { schema: resolver(InvalidGlobalReplicationGroupStateFaultSchema) },
          },
        },
        '497': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '498': {
          description: 'InvalidParameterCombinationException',
          content: { 'text/xml': { schema: resolver(InvalidParameterCombinationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('CreateReplicationGroup'), Version: v.literal('2015-02-02') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const TagSchema = type({
  'Key?': type(StringSchema).and(type('unknown').describe('The key for the tag. May not be null.')),
  'Value?': type(StringSchema).and(type('unknown').describe("The tag's value. May be null.")),
}).describe(
  'A tag that can be added to an ElastiCache cluster or replication group. Tags are composed of a Key/Value pair. You can use tags to categorize and track all your ElastiCache resources, with the exception of global replication group. When you add or remove tags on replication groups, those actions will be replicated to all nodes in the replication group. A tag with a null Value is permitted.',
)

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).and('unknown')).array()

export type TagList = typeof TagListSchema.infer

export const TagListMessageSchema = type({
  'TagList?': type(TagListSchema).and(
    type('unknown').describe('A list of tags as key-value pairs.'),
  ),
}).describe(
  'Represents the output from the <code>AddTagsToResource</code>, <code>ListTagsForResource</code>, and <code>RemoveTagsFromResource</code> operations.',
)

export type TagListMessage = typeof TagListMessageSchema.infer

export const CacheClusterNotFoundFaultSchema = type('unknown')

export type CacheClusterNotFoundFault = typeof CacheClusterNotFoundFaultSchema.infer

export const CacheParameterGroupNotFoundFaultSchema = type('unknown')

export type CacheParameterGroupNotFoundFault = typeof CacheParameterGroupNotFoundFaultSchema.infer

export const CacheSecurityGroupNotFoundFaultSchema = type('unknown')

export type CacheSecurityGroupNotFoundFault = typeof CacheSecurityGroupNotFoundFaultSchema.infer

export const CacheSubnetGroupNotFoundFaultSchema = type('unknown')

export type CacheSubnetGroupNotFoundFault = typeof CacheSubnetGroupNotFoundFaultSchema.infer

export const InvalidReplicationGroupStateFaultSchema = type('unknown')

export type InvalidReplicationGroupStateFault = typeof InvalidReplicationGroupStateFaultSchema.infer

export const ReplicationGroupNotFoundFaultSchema = type('unknown')

export type ReplicationGroupNotFoundFault = typeof ReplicationGroupNotFoundFaultSchema.infer

export const ReservedCacheNodeNotFoundFaultSchema = type('unknown')

export type ReservedCacheNodeNotFoundFault = typeof ReservedCacheNodeNotFoundFaultSchema.infer

export const SnapshotNotFoundFaultSchema = type('unknown')

export type SnapshotNotFoundFault = typeof SnapshotNotFoundFaultSchema.infer

export const UserNotFoundFaultSchema = type('unknown')

export type UserNotFoundFault = typeof UserNotFoundFaultSchema.infer

export const UserGroupNotFoundFaultSchema = type('unknown')

export type UserGroupNotFoundFault = typeof UserGroupNotFoundFaultSchema.infer

export const TagQuotaPerResourceExceededSchema = type('unknown')

export type TagQuotaPerResourceExceeded = typeof TagQuotaPerResourceExceededSchema.infer

export const InvalidARNFaultSchema = type('unknown')

export type InvalidARNFault = typeof InvalidARNFaultSchema.infer

export const EC2SecurityGroupSchema = type({
  'Status?': type(StringSchema).and(
    type('unknown').describe('The status of the Amazon EC2 security group.'),
  ),
  'EC2SecurityGroupName?': type(StringSchema).and(
    type('unknown').describe('The name of the Amazon EC2 security group.'),
  ),
  'EC2SecurityGroupOwnerId?': type(StringSchema).and(
    type('unknown').describe('The Amazon account ID of the Amazon EC2 security group owner.'),
  ),
}).describe('Provides ownership and status information for an Amazon EC2 security group.')

export type EC2SecurityGroup = typeof EC2SecurityGroupSchema.infer

export const EC2SecurityGroupListSchema = type(type(EC2SecurityGroupSchema).and('unknown')).array()

export type EC2SecurityGroupList = typeof EC2SecurityGroupListSchema.infer

export const CacheSecurityGroupSchema = type({
  'OwnerId?': type(StringSchema).and(
    type('unknown').describe('The Amazon account ID of the cache security group owner.'),
  ),
  'CacheSecurityGroupName?': type(StringSchema).and(
    type('unknown').describe('The name of the cache security group.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('The description of the cache security group.'),
  ),
  'EC2SecurityGroups?': type(EC2SecurityGroupListSchema).and(
    type('unknown').describe(
      'A list of Amazon EC2 security groups that are associated with this cache security group.',
    ),
  ),
  'ARN?': type(StringSchema).and(type('unknown').describe('The ARN of the cache security group,')),
}).describe(
  '<p>Represents the output of one of the following operations:</p> <ul> <li> <p> <code>AuthorizeCacheSecurityGroupIngress</code> </p> </li> <li> <p> <code>CreateCacheSecurityGroup</code> </p> </li> <li> <p> <code>RevokeCacheSecurityGroupIngress</code> </p> </li> </ul>',
)

export type CacheSecurityGroup = typeof CacheSecurityGroupSchema.infer

export const AuthorizeCacheSecurityGroupIngressResultSchema = type({
  'CacheSecurityGroup?': CacheSecurityGroupSchema,
})

export type AuthorizeCacheSecurityGroupIngressResult =
  typeof AuthorizeCacheSecurityGroupIngressResultSchema.infer

export const InvalidCacheSecurityGroupStateFaultSchema = type('unknown')

export type InvalidCacheSecurityGroupStateFault =
  typeof InvalidCacheSecurityGroupStateFaultSchema.infer

export const AuthorizationAlreadyExistsFaultSchema = type('unknown')

export type AuthorizationAlreadyExistsFault = typeof AuthorizationAlreadyExistsFaultSchema.infer

export const InvalidParameterValueExceptionSchema = type('unknown')

export type InvalidParameterValueException = typeof InvalidParameterValueExceptionSchema.infer

export const InvalidParameterCombinationExceptionSchema = type('unknown')

export type InvalidParameterCombinationException =
  typeof InvalidParameterCombinationExceptionSchema.infer

export const UpdateActionStatusSchema = type(
  "'not-applied' | 'waiting-to-start' | 'in-progress' | 'stopping' | 'stopped' | 'complete' | 'scheduling' | 'scheduled' | 'not-applicable'",
)

export type UpdateActionStatus = typeof UpdateActionStatusSchema.infer

export const ProcessedUpdateActionSchema = type({
  'ReplicationGroupId?': type(StringSchema).and(
    type('unknown').describe('The ID of the replication group'),
  ),
  'CacheClusterId?': type(StringSchema).and(
    type('unknown').describe('The ID of the cache cluster'),
  ),
  'ServiceUpdateName?': type(StringSchema).and(
    type('unknown').describe('The unique ID of the service update'),
  ),
  'UpdateActionStatus?': type(UpdateActionStatusSchema).and(
    type('unknown').describe('The status of the update action on the Redis cluster'),
  ),
}).describe('Update action that has been processed for the corresponding apply/stop request')

export type ProcessedUpdateAction = typeof ProcessedUpdateActionSchema.infer

export const ProcessedUpdateActionListSchema = type(
  type(ProcessedUpdateActionSchema).and('unknown'),
).array()

export type ProcessedUpdateActionList = typeof ProcessedUpdateActionListSchema.infer

export const UnprocessedUpdateActionSchema = type({
  'ReplicationGroupId?': type(StringSchema).and(
    type('unknown').describe('The replication group ID'),
  ),
  'CacheClusterId?': type(StringSchema).and(
    type('unknown').describe('The ID of the cache cluster'),
  ),
  'ServiceUpdateName?': type(StringSchema).and(
    type('unknown').describe('The unique ID of the service update'),
  ),
  'ErrorType?': type(StringSchema).and(
    type('unknown').describe('The error type for requests that are not processed'),
  ),
  'ErrorMessage?': type(StringSchema).and(
    type('unknown').describe(
      'The error message that describes the reason the request was not processed',
    ),
  ),
}).describe(
  'Update action that has failed to be processed for the corresponding apply/stop request',
)

export type UnprocessedUpdateAction = typeof UnprocessedUpdateActionSchema.infer

export const UnprocessedUpdateActionListSchema = type(
  type(UnprocessedUpdateActionSchema).and('unknown'),
).array()

export type UnprocessedUpdateActionList = typeof UnprocessedUpdateActionListSchema.infer

export const UpdateActionResultsMessageSchema = type({
  'ProcessedUpdateActions?': type(ProcessedUpdateActionListSchema).and(
    type('unknown').describe('Update actions that have been processed successfully'),
  ),
  'UnprocessedUpdateActions?': type(UnprocessedUpdateActionListSchema).and(
    type('unknown').describe("Update actions that haven't been processed successfully"),
  ),
})

export type UpdateActionResultsMessage = typeof UpdateActionResultsMessageSchema.infer

export const ServiceUpdateNotFoundFaultSchema = type('unknown')

export type ServiceUpdateNotFoundFault = typeof ServiceUpdateNotFoundFaultSchema.infer

export const GlobalReplicationGroupInfoSchema = type({
  'GlobalReplicationGroupId?': type(StringSchema).and(
    type('unknown').describe('The name of the Global datastore'),
  ),
  'GlobalReplicationGroupMemberRole?': type(StringSchema).and(
    type('unknown').describe(
      'The role of the replication group in a Global datastore. Can be primary or secondary.',
    ),
  ),
}).describe(
  'The name of the Global datastore and role of this replication group in the Global datastore.',
)

export type GlobalReplicationGroupInfo = typeof GlobalReplicationGroupInfoSchema.infer

export const PendingAutomaticFailoverStatusSchema = type("'enabled' | 'disabled'")

export type PendingAutomaticFailoverStatus = typeof PendingAutomaticFailoverStatusSchema.infer

export const DoubleSchema = type('number')

export type Double = typeof DoubleSchema.infer

export const SlotMigrationSchema = type({
  'ProgressPercentage?': type(DoubleSchema).and(
    type('unknown').describe('The percentage of the slot migration that is complete.'),
  ),
}).describe('Represents the progress of an online resharding operation.')

export type SlotMigration = typeof SlotMigrationSchema.infer

export const ReshardingStatusSchema = type({
  'SlotMigration?': type(SlotMigrationSchema).and(
    type('unknown').describe('Represents the progress of an online resharding operation.'),
  ),
}).describe('The status of an online resharding operation.')

export type ReshardingStatus = typeof ReshardingStatusSchema.infer

export const AuthTokenUpdateStatusSchema = type("'SETTING' | 'ROTATING'")

export type AuthTokenUpdateStatus = typeof AuthTokenUpdateStatusSchema.infer

export const UserGroupIdSchema = type('string')
  .and(/[a-zA-Z][a-zA-Z0-9\-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type UserGroupId = typeof UserGroupIdSchema.infer

export const UserGroupIdListSchema = type(UserGroupIdSchema).array()

export type UserGroupIdList = typeof UserGroupIdListSchema.infer

export const UserGroupsUpdateStatusSchema = type({
  'UserGroupIdsToAdd?': type(UserGroupIdListSchema).and(
    type('unknown').describe('The ID of the user group to add.'),
  ),
  'UserGroupIdsToRemove?': type(UserGroupIdListSchema).and(
    type('unknown').describe('The ID of the user group to remove.'),
  ),
}).describe('The status of the user group update.')

export type UserGroupsUpdateStatus = typeof UserGroupsUpdateStatusSchema.infer

export const LogTypeSchema = type("'slow-log' | 'engine-log'")

export type LogType = typeof LogTypeSchema.infer

export const DestinationTypeSchema = type("'cloudwatch-logs' | 'kinesis-firehose'")

export type DestinationType = typeof DestinationTypeSchema.infer

export const CloudWatchLogsDestinationDetailsSchema = type({
  'LogGroup?': type(StringSchema).and(
    type('unknown').describe('The name of the CloudWatch Logs log group.'),
  ),
}).describe('The configuration details of the CloudWatch Logs destination.')

export type CloudWatchLogsDestinationDetails = typeof CloudWatchLogsDestinationDetailsSchema.infer

export const KinesisFirehoseDestinationDetailsSchema = type({
  'DeliveryStream?': type(StringSchema).and(
    type('unknown').describe('The name of the Kinesis Data Firehose delivery stream.'),
  ),
}).describe('The configuration details of the Kinesis Data Firehose destination.')

export type KinesisFirehoseDestinationDetails = typeof KinesisFirehoseDestinationDetailsSchema.infer

export const DestinationDetailsSchema = type({
  'CloudWatchLogsDetails?': type(CloudWatchLogsDestinationDetailsSchema).and(
    type('unknown').describe('The configuration details of the CloudWatch Logs destination.'),
  ),
  'KinesisFirehoseDetails?': type(KinesisFirehoseDestinationDetailsSchema).and(
    type('unknown').describe('The configuration details of the Kinesis Data Firehose destination.'),
  ),
}).describe(
  'Configuration details of either a CloudWatch Logs destination or Kinesis Data Firehose destination.',
)

export type DestinationDetails = typeof DestinationDetailsSchema.infer

export const LogFormatSchema = type("'text' | 'json'")

export type LogFormat = typeof LogFormatSchema.infer

export const PendingLogDeliveryConfigurationSchema = type({
  'LogType?': type(LogTypeSchema).and(
    type('unknown').describe(
      'Refers to <a href="https://redis.io/commands/slowlog">slow-log</a> or engine-log..',
    ),
  ),
  'DestinationType?': type(DestinationTypeSchema).and(
    type('unknown').describe(
      'Returns the destination type, either CloudWatch Logs or Kinesis Data Firehose.',
    ),
  ),
  'DestinationDetails?': type(DestinationDetailsSchema).and(
    type('unknown').describe(
      'Configuration details of either a CloudWatch Logs destination or Kinesis Data Firehose destination.',
    ),
  ),
  'LogFormat?': type(LogFormatSchema).and(
    type('unknown').describe('Returns the log format, either JSON or TEXT'),
  ),
}).describe('The log delivery configurations being modified ')

export type PendingLogDeliveryConfiguration = typeof PendingLogDeliveryConfigurationSchema.infer

export const PendingLogDeliveryConfigurationListSchema = type(
  PendingLogDeliveryConfigurationSchema,
).array()

export type PendingLogDeliveryConfigurationList =
  typeof PendingLogDeliveryConfigurationListSchema.infer

export const BooleanOptionalSchema = type('boolean')

export type BooleanOptional = typeof BooleanOptionalSchema.infer

export const TransitEncryptionModeSchema = type("'preferred' | 'required'")

export type TransitEncryptionMode = typeof TransitEncryptionModeSchema.infer

export const ClusterModeSchema = type("'enabled' | 'disabled' | 'compatible'")

export type ClusterMode = typeof ClusterModeSchema.infer

export const ReplicationGroupPendingModifiedValuesSchema = type({
  'PrimaryClusterId?': type(StringSchema).and(
    type('unknown').describe(
      'The primary cluster ID that is applied immediately (if <code>--apply-immediately</code> was specified), or during the next maintenance window.',
    ),
  ),
  'AutomaticFailoverStatus?': type(PendingAutomaticFailoverStatusSchema).and(
    type('unknown').describe(
      'Indicates the status of automatic failover for this Redis replication group.',
    ),
  ),
  'Resharding?': type(ReshardingStatusSchema).and(
    type('unknown').describe('The status of an online resharding operation.'),
  ),
  'AuthTokenStatus?': type(AuthTokenUpdateStatusSchema).and(
    type('unknown').describe('The auth token status'),
  ),
  'UserGroups?': type(UserGroupsUpdateStatusSchema).and(
    type('unknown').describe('The user group being modified.'),
  ),
  'LogDeliveryConfigurations?': type(PendingLogDeliveryConfigurationListSchema).and(
    type('unknown').describe('The log delivery configurations being modified '),
  ),
  'TransitEncryptionEnabled?': type(BooleanOptionalSchema).and(
    type('unknown').describe('A flag that enables in-transit encryption when set to true.'),
  ),
  'TransitEncryptionMode?': type(TransitEncryptionModeSchema).and(
    type('unknown').describe(
      'A setting that allows you to migrate your clients to use in-transit encryption, with no downtime.',
    ),
  ),
  'ClusterMode?': type(ClusterModeSchema).and(
    type('unknown').describe(
      'Enabled or Disabled. To modify cluster mode from Disabled to Enabled, you must first set the cluster mode to Compatible. Compatible mode allows your Redis clients to connect using both cluster mode enabled and cluster mode disabled. After you migrate all Redis clients to use cluster mode enabled, you can then complete cluster mode configuration and set the cluster mode to Enabled.',
    ),
  ),
}).describe(
  'The settings to be applied to the Redis replication group, either immediately or during the next maintenance window.',
)

export type ReplicationGroupPendingModifiedValues =
  typeof ReplicationGroupPendingModifiedValuesSchema.infer

export const ClusterIdListSchema = type(type(StringSchema).and('unknown')).array()

export type ClusterIdList = typeof ClusterIdListSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const EndpointSchema = type({
  'Address?': type(StringSchema).and(
    type('unknown').describe('The DNS hostname of the cache node.'),
  ),
  'Port?': type(IntegerSchema).and(
    type('unknown').describe('The port number that the cache engine is listening on.'),
  ),
}).describe('Represents the information required for client programs to connect to a cache node.')

export type Endpoint = typeof EndpointSchema.infer

export const NodeGroupMemberSchema = type({
  'CacheClusterId?': type(StringSchema).and(
    type('unknown').describe('The ID of the cluster to which the node belongs.'),
  ),
  'CacheNodeId?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of the node within its cluster. A node ID is a numeric identifier (0001, 0002, etc.).',
    ),
  ),
  'ReadEndpoint?': type(EndpointSchema).and(
    type('unknown').describe(
      'The information required for client programs to connect to a node for read operations. The read endpoint is only applicable on Redis (cluster mode disabled) clusters.',
    ),
  ),
  'PreferredAvailabilityZone?': type(StringSchema).and(
    type('unknown').describe('The name of the Availability Zone in which the node is located.'),
  ),
  'PreferredOutpostArn?': type(StringSchema).and(
    type('unknown').describe('The outpost ARN of the node group member.'),
  ),
  'CurrentRole?': type(StringSchema).and(
    type('unknown').describe(
      'The role that is currently assigned to the node - <code>primary</code> or <code>replica</code>. This member is only applicable for Redis (cluster mode disabled) replication groups.',
    ),
  ),
}).describe('Represents a single node within a node group (shard).')

export type NodeGroupMember = typeof NodeGroupMemberSchema.infer

export const NodeGroupMemberListSchema = type(type(NodeGroupMemberSchema).and('unknown')).array()

export type NodeGroupMemberList = typeof NodeGroupMemberListSchema.infer

export const NodeGroupSchema = type({
  'NodeGroupId?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier for the node group (shard). A Redis (cluster mode disabled) replication group contains only 1 node group; therefore, the node group ID is 0001. A Redis (cluster mode enabled) replication group contains 1 to 90 node groups numbered 0001 to 0090. Optionally, the user can provide the id for a node group. ',
    ),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      'The current state of this replication group - <code>creating</code>, <code>available</code>, <code>modifying</code>, <code>deleting</code>.',
    ),
  ),
  'PrimaryEndpoint?': type(EndpointSchema).and(
    type('unknown').describe('The endpoint of the primary node in this node group (shard).'),
  ),
  'ReaderEndpoint?': type(EndpointSchema).and(
    type('unknown').describe('The endpoint of the replica nodes in this node group (shard).'),
  ),
  'Slots?': type(StringSchema).and(
    type('unknown').describe('The keyspace for this node group (shard).'),
  ),
  'NodeGroupMembers?': type(NodeGroupMemberListSchema).and(
    type('unknown').describe(
      'A list containing information about individual nodes within the node group (shard).',
    ),
  ),
}).describe(
  'Represents a collection of cache nodes in a replication group. One node in the node group is the read/write primary node. All the other nodes are read-only Replica nodes.',
)

export type NodeGroup = typeof NodeGroupSchema.infer

export const NodeGroupListSchema = type(type(NodeGroupSchema).and('unknown')).array()

export type NodeGroupList = typeof NodeGroupListSchema.infer

export const AutomaticFailoverStatusSchema = type(
  "'enabled' | 'disabled' | 'enabling' | 'disabling'",
)

export type AutomaticFailoverStatus = typeof AutomaticFailoverStatusSchema.infer

export const MultiAZStatusSchema = type("'enabled' | 'disabled'")

export type MultiAZStatus = typeof MultiAZStatusSchema.infer

export const IntegerOptionalSchema = type('number.integer')

export type IntegerOptional = typeof IntegerOptionalSchema.infer

export const TStampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TStamp = typeof TStampSchema.infer

export const ReplicationGroupOutpostArnListSchema = type(type(StringSchema).and('unknown')).array()

export type ReplicationGroupOutpostArnList = typeof ReplicationGroupOutpostArnListSchema.infer

export const LogDeliveryConfigurationStatusSchema = type(
  "'active' | 'enabling' | 'modifying' | 'disabling' | 'error'",
)

export type LogDeliveryConfigurationStatus = typeof LogDeliveryConfigurationStatusSchema.infer

export const LogDeliveryConfigurationSchema = type({
  'LogType?': type(LogTypeSchema).and(
    type('unknown').describe(
      'Refers to <a href="https://redis.io/commands/slowlog">slow-log</a> or engine-log.',
    ),
  ),
  'DestinationType?': type(DestinationTypeSchema).and(
    type('unknown').describe(
      'Returns the destination type, either <code>cloudwatch-logs</code> or <code>kinesis-firehose</code>.',
    ),
  ),
  'DestinationDetails?': type(DestinationDetailsSchema).and(
    type('unknown').describe(
      'Configuration details of either a CloudWatch Logs destination or Kinesis Data Firehose destination.',
    ),
  ),
  'LogFormat?': type(LogFormatSchema).and(
    type('unknown').describe('Returns the log format, either JSON or TEXT.'),
  ),
  'Status?': type(LogDeliveryConfigurationStatusSchema).and(
    type('unknown').describe(
      'Returns the log delivery configuration status. Values are one of <code>enabling</code> | <code>disabling</code> | <code>modifying</code> | <code>active</code> | <code>error</code> ',
    ),
  ),
  'Message?': type(StringSchema).and(
    type('unknown').describe('Returns an error message for the log delivery configuration.'),
  ),
}).describe('Returns the destination, format and type of the logs. ')

export type LogDeliveryConfiguration = typeof LogDeliveryConfigurationSchema.infer

export const LogDeliveryConfigurationListSchema = type(
  type(LogDeliveryConfigurationSchema).and('unknown'),
).array()

export type LogDeliveryConfigurationList = typeof LogDeliveryConfigurationListSchema.infer

export const DataTieringStatusSchema = type("'enabled' | 'disabled'")

export type DataTieringStatus = typeof DataTieringStatusSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const NetworkTypeSchema = type("'ipv4' | 'ipv6' | 'dual_stack'")

export type NetworkType = typeof NetworkTypeSchema.infer

export const IpDiscoverySchema = type("'ipv4' | 'ipv6'")

export type IpDiscovery = typeof IpDiscoverySchema.infer

export const ReplicationGroupSchema = type({
  'ReplicationGroupId?': type(StringSchema).and(
    type('unknown').describe('The identifier for the replication group.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('The user supplied description of the replication group.'),
  ),
  'GlobalReplicationGroupInfo?': type(GlobalReplicationGroupInfoSchema).and(
    type('unknown').describe(
      'The name of the Global datastore and role of this replication group in the Global datastore.',
    ),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      'The current state of this replication group - <code>creating</code>, <code>available</code>, <code>modifying</code>, <code>deleting</code>, <code>create-failed</code>, <code>snapshotting</code>.',
    ),
  ),
  'PendingModifiedValues?': type(ReplicationGroupPendingModifiedValuesSchema).and(
    type('unknown').describe(
      'A group of settings to be applied to the replication group, either immediately or during the next maintenance window.',
    ),
  ),
  'MemberClusters?': type(ClusterIdListSchema).and(
    type('unknown').describe(
      'The names of all the cache clusters that are part of this replication group.',
    ),
  ),
  'NodeGroups?': type(NodeGroupListSchema).and(
    type('unknown').describe(
      'A list of node groups in this replication group. For Redis (cluster mode disabled) replication groups, this is a single-element list. For Redis (cluster mode enabled) replication groups, the list contains an entry for each node group (shard).',
    ),
  ),
  'SnapshottingClusterId?': type(StringSchema).and(
    type('unknown').describe(
      'The cluster ID that is used as the daily snapshot source for the replication group.',
    ),
  ),
  'AutomaticFailover?': type(AutomaticFailoverStatusSchema).and(
    type('unknown').describe(
      'Indicates the status of automatic failover for this Redis replication group.',
    ),
  ),
  'MultiAZ?': type(MultiAZStatusSchema).and(
    type('unknown').describe(
      'A flag indicating if you have Multi-AZ enabled to enhance fault tolerance. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/AutoFailover.html">Minimizing Downtime: Multi-AZ</a> ',
    ),
  ),
  'ConfigurationEndpoint?': type(EndpointSchema).and(
    type('unknown').describe(
      'The configuration endpoint for this replication group. Use the configuration endpoint to connect to this replication group.',
    ),
  ),
  'SnapshotRetentionLimit?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The number of days for which ElastiCache retains automatic cluster snapshots before deleting them. For example, if you set <code>SnapshotRetentionLimit</code> to 5, a snapshot that was taken today is retained for 5 days before being deleted.</p> <important> <p> If the value of <code>SnapshotRetentionLimit</code> is set to zero (0), backups are turned off.</p> </important>',
    ),
  ),
  'SnapshotWindow?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The daily time range (in UTC) during which ElastiCache begins taking a daily snapshot of your node group (shard).</p> <p>Example: <code>05:00-09:00</code> </p> <p>If you do not specify this parameter, ElastiCache automatically chooses an appropriate time range.</p> <note> <p>This parameter is only valid if the <code>Engine</code> parameter is <code>redis</code>.</p> </note>',
    ),
  ),
  'ClusterEnabled?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>A flag indicating whether or not this replication group is cluster enabled; i.e., whether its data can be partitioned across multiple shards (API/CLI: node groups).</p> <p>Valid values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  'CacheNodeType?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the compute and memory capacity node type for each node in the replication group.',
    ),
  ),
  'AuthTokenEnabled?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>A flag that enables using an <code>AuthToken</code> (password) when issuing Redis commands.</p> <p>Default: <code>false</code> </p>',
    ),
  ),
  'AuthTokenLastModifiedDate?': type(TStampSchema).and(
    type('unknown').describe('The date the auth token was last modified'),
  ),
  'TransitEncryptionEnabled?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>A flag that enables in-transit encryption when set to <code>true</code>.</p> <p> <b>Required:</b> Only available when creating a replication group in an Amazon VPC using redis version <code>3.2.6</code>, <code>4.x</code> or later.</p> <p>Default: <code>false</code> </p>',
    ),
  ),
  'AtRestEncryptionEnabled?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>A flag that enables encryption at-rest when set to <code>true</code>.</p> <p>You cannot modify the value of <code>AtRestEncryptionEnabled</code> after the cluster is created. To enable encryption at-rest on a cluster you must set <code>AtRestEncryptionEnabled</code> to <code>true</code> when you create a cluster.</p> <p> <b>Required:</b> Only available when creating a replication group in an Amazon VPC using redis version <code>3.2.6</code>, <code>4.x</code> or later.</p> <p>Default: <code>false</code> </p>',
    ),
  ),
  'MemberClustersOutpostArns?': type(ReplicationGroupOutpostArnListSchema).and(
    type('unknown').describe("The outpost ARNs of the replication group's member clusters."),
  ),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe('The ID of the KMS key used to encrypt the disk in the cluster.'),
  ),
  'ARN?': type(StringSchema).and(
    type('unknown').describe('The ARN (Amazon Resource Name) of the replication group.'),
  ),
  'UserGroupIds?': type(UserGroupIdListSchema).and(
    type('unknown').describe('The ID of the user group associated to the replication group.'),
  ),
  'LogDeliveryConfigurations?': type(LogDeliveryConfigurationListSchema).and(
    type('unknown').describe('Returns the destination, format and type of the logs. '),
  ),
  'ReplicationGroupCreateTime?': type(TStampSchema).and(
    type('unknown').describe('The date and time when the cluster was created.'),
  ),
  'DataTiering?': type(DataTieringStatusSchema).and(
    type('unknown').describe(
      'Enables data tiering. Data tiering is only supported for replication groups using the r6gd node type. This parameter must be set to true when using r6gd nodes. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/data-tiering.html">Data tiering</a>.',
    ),
  ),
  'AutoMinorVersionUpgrade?': type(BooleanSchema).and(
    type('unknown').describe(
      'If you are running Redis engine version 6.0 or later, set this parameter to yes if you want to opt-in to the next auto minor version upgrade campaign. This parameter is disabled for previous versions. ',
    ),
  ),
  'NetworkType?': type(NetworkTypeSchema).and(
    type('unknown').describe(
      'Must be either <code>ipv4</code> | <code>ipv6</code> | <code>dual_stack</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
    ),
  ),
  'IpDiscovery?': type(IpDiscoverySchema).and(
    type('unknown').describe(
      'The network type you choose when modifying a cluster, either <code>ipv4</code> | <code>ipv6</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
    ),
  ),
  'TransitEncryptionMode?': type(TransitEncryptionModeSchema).and(
    type('unknown').describe(
      'A setting that allows you to migrate your clients to use in-transit encryption, with no downtime.',
    ),
  ),
  'ClusterMode?': type(ClusterModeSchema).and(
    type('unknown').describe(
      'Enabled or Disabled. To modify cluster mode from Disabled to Enabled, you must first set the cluster mode to Compatible. Compatible mode allows your Redis clients to connect using both cluster mode enabled and cluster mode disabled. After you migrate all Redis clients to use cluster mode enabled, you can then complete cluster mode configuration and set the cluster mode to Enabled.',
    ),
  ),
}).describe('Contains all of the attributes of a specific Redis replication group.')

export type ReplicationGroup = typeof ReplicationGroupSchema.infer

export const CompleteMigrationResponseSchema = type({ 'ReplicationGroup?': ReplicationGroupSchema })

export type CompleteMigrationResponse = typeof CompleteMigrationResponseSchema.infer

export const ReplicationGroupNotUnderMigrationFaultSchema = type('unknown')

export type ReplicationGroupNotUnderMigrationFault =
  typeof ReplicationGroupNotUnderMigrationFaultSchema.infer

export const AllowedNodeGroupIdSchema = type('string')
  .and(/\d+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))

export type AllowedNodeGroupId = typeof AllowedNodeGroupIdSchema.infer

export const AvailabilityZonesListSchema = type(type(StringSchema).and('unknown')).array()

export type AvailabilityZonesList = typeof AvailabilityZonesListSchema.infer

export const OutpostArnsListSchema = type(type(StringSchema).and('unknown')).array()

export type OutpostArnsList = typeof OutpostArnsListSchema.infer

export const NodeGroupConfigurationSchema = type({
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
  'ReplicaCount?': type(IntegerOptionalSchema).and(
    type('unknown').describe('The number of read replica nodes in this node group (shard).'),
  ),
  'PrimaryAvailabilityZone?': type(StringSchema).and(
    type('unknown').describe(
      'The Availability Zone where the primary node of this node group (shard) is launched.',
    ),
  ),
  'ReplicaAvailabilityZones?': type(AvailabilityZonesListSchema).and(
    type('unknown').describe(
      'A list of Availability Zones to be used for the read replicas. The number of Availability Zones in this list must match the value of <code>ReplicaCount</code> or <code>ReplicasPerNodeGroup</code> if not specified.',
    ),
  ),
  'PrimaryOutpostArn?': type(StringSchema).and(
    type('unknown').describe('The outpost ARN of the primary node.'),
  ),
  'ReplicaOutpostArns?': type(OutpostArnsListSchema).and(
    type('unknown').describe('The outpost ARN of the node replicas.'),
  ),
}).describe(
  'Node group (shard) configuration options. Each node group (shard) configuration has the following: <code>Slots</code>, <code>PrimaryAvailabilityZone</code>, <code>ReplicaAvailabilityZones</code>, <code>ReplicaCount</code>.',
)

export type NodeGroupConfiguration = typeof NodeGroupConfigurationSchema.infer

export const NodeSnapshotSchema = type({
  'CacheClusterId?': type(StringSchema).and(
    type('unknown').describe('A unique identifier for the source cluster.'),
  ),
  'NodeGroupId?': type(StringSchema).and(
    type('unknown').describe('A unique identifier for the source node group (shard).'),
  ),
  'CacheNodeId?': type(StringSchema).and(
    type('unknown').describe('The cache node identifier for the node in the source cluster.'),
  ),
  'NodeGroupConfiguration?': type(NodeGroupConfigurationSchema).and(
    type('unknown').describe('The configuration for the source node group (shard).'),
  ),
  'CacheSize?': type(StringSchema).and(
    type('unknown').describe('The size of the cache on the source cache node.'),
  ),
  'CacheNodeCreateTime?': type(TStampSchema).and(
    type('unknown').describe(
      'The date and time when the cache node was created in the source cluster.',
    ),
  ),
  'SnapshotCreateTime?': type(TStampSchema).and(
    type('unknown').describe(
      "The date and time when the source node's metadata and cache data set was obtained for the snapshot.",
    ),
  ),
}).describe('Represents an individual cache node in a snapshot of a cluster.')

export type NodeSnapshot = typeof NodeSnapshotSchema.infer

export const NodeSnapshotListSchema = type(type(NodeSnapshotSchema).and('unknown')).array()

export type NodeSnapshotList = typeof NodeSnapshotListSchema.infer

export const SnapshotSchema = type({
  'SnapshotName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of a snapshot. For an automatic snapshot, the name is system-generated. For a manual snapshot, this is the user-provided name.',
    ),
  ),
  'ReplicationGroupId?': type(StringSchema).and(
    type('unknown').describe('The unique identifier of the source replication group.'),
  ),
  'ReplicationGroupDescription?': type(StringSchema).and(
    type('unknown').describe('A description of the source replication group.'),
  ),
  'CacheClusterId?': type(StringSchema).and(
    type('unknown').describe('The user-supplied identifier of the source cluster.'),
  ),
  'SnapshotStatus?': type(StringSchema).and(
    type('unknown').describe(
      'The status of the snapshot. Valid values: <code>creating</code> | <code>available</code> | <code>restoring</code> | <code>copying</code> | <code>deleting</code>.',
    ),
  ),
  'SnapshotSource?': type(StringSchema).and(
    type('unknown').describe(
      'Indicates whether the snapshot is from an automatic backup (<code>automated</code>) or was created manually (<code>manual</code>).',
    ),
  ),
  'CacheNodeType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the compute and memory capacity node type for the source cluster.</p> <p>The following node types are supported by ElastiCache. Generally speaking, the current generation types provide more memory and computational power at lower cost when compared to their equivalent previous generation counterparts.</p> <ul> <li> <p>General purpose:</p> <ul> <li> <p>Current generation: </p> <p> <b>M6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward): <code>cache.m6g.large</code>, <code>cache.m6g.xlarge</code>, <code>cache.m6g.2xlarge</code>, <code>cache.m6g.4xlarge</code>, <code>cache.m6g.8xlarge</code>, <code>cache.m6g.12xlarge</code>, <code>cache.m6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>M5 node types:</b> <code>cache.m5.large</code>, <code>cache.m5.xlarge</code>, <code>cache.m5.2xlarge</code>, <code>cache.m5.4xlarge</code>, <code>cache.m5.12xlarge</code>, <code>cache.m5.24xlarge</code> </p> <p> <b>M4 node types:</b> <code>cache.m4.large</code>, <code>cache.m4.xlarge</code>, <code>cache.m4.2xlarge</code>, <code>cache.m4.4xlarge</code>, <code>cache.m4.10xlarge</code> </p> <p> <b>T4g node types</b> (available only for Redis engine version 5.0.6 onward and Memcached engine version 1.5.16 onward): <code>cache.t4g.micro</code>, <code>cache.t4g.small</code>, <code>cache.t4g.medium</code> </p> <p> <b>T3 node types:</b> <code>cache.t3.micro</code>, <code>cache.t3.small</code>, <code>cache.t3.medium</code> </p> <p> <b>T2 node types:</b> <code>cache.t2.micro</code>, <code>cache.t2.small</code>, <code>cache.t2.medium</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>T1 node types:</b> <code>cache.t1.micro</code> </p> <p> <b>M1 node types:</b> <code>cache.m1.small</code>, <code>cache.m1.medium</code>, <code>cache.m1.large</code>, <code>cache.m1.xlarge</code> </p> <p> <b>M3 node types:</b> <code>cache.m3.medium</code>, <code>cache.m3.large</code>, <code>cache.m3.xlarge</code>, <code>cache.m3.2xlarge</code> </p> </li> </ul> </li> <li> <p>Compute optimized:</p> <ul> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>C1 node types:</b> <code>cache.c1.xlarge</code> </p> </li> </ul> </li> <li> <p>Memory optimized:</p> <ul> <li> <p>Current generation: </p> <p> <b>R6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward).</p> <p> <code>cache.r6g.large</code>, <code>cache.r6g.xlarge</code>, <code>cache.r6g.2xlarge</code>, <code>cache.r6g.4xlarge</code>, <code>cache.r6g.8xlarge</code>, <code>cache.r6g.12xlarge</code>, <code>cache.r6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>R5 node types:</b> <code>cache.r5.large</code>, <code>cache.r5.xlarge</code>, <code>cache.r5.2xlarge</code>, <code>cache.r5.4xlarge</code>, <code>cache.r5.12xlarge</code>, <code>cache.r5.24xlarge</code> </p> <p> <b>R4 node types:</b> <code>cache.r4.large</code>, <code>cache.r4.xlarge</code>, <code>cache.r4.2xlarge</code>, <code>cache.r4.4xlarge</code>, <code>cache.r4.8xlarge</code>, <code>cache.r4.16xlarge</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>M2 node types:</b> <code>cache.m2.xlarge</code>, <code>cache.m2.2xlarge</code>, <code>cache.m2.4xlarge</code> </p> <p> <b>R3 node types:</b> <code>cache.r3.large</code>, <code>cache.r3.xlarge</code>, <code>cache.r3.2xlarge</code>, <code>cache.r3.4xlarge</code>, <code>cache.r3.8xlarge</code> </p> </li> </ul> </li> </ul> <p> <b>Additional node type info</b> </p> <ul> <li> <p>All current generation instance types are created in Amazon VPC by default.</p> </li> <li> <p>Redis append-only files (AOF) are not supported for T1 or T2 instances.</p> </li> <li> <p>Redis Multi-AZ with automatic failover is not supported on T1 instances.</p> </li> <li> <p>Redis configuration variables <code>appendonly</code> and <code>appendfsync</code> are not supported on Redis version 2.8.22 and later.</p> </li> </ul>',
    ),
  ),
  'Engine?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the cache engine (<code>memcached</code> or <code>redis</code>) used by the source cluster.',
    ),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The version of the cache engine version that is used by the source cluster.',
    ),
  ),
  'NumCacheNodes?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The number of cache nodes in the source cluster.</p> <p>For clusters running Redis, this value must be 1. For clusters running Memcached, this value must be between 1 and 40.</p>',
    ),
  ),
  'PreferredAvailabilityZone?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the Availability Zone in which the source cluster is located.',
    ),
  ),
  'PreferredOutpostArn?': type(StringSchema).and(
    type('unknown').describe('The ARN (Amazon Resource Name) of the preferred outpost.'),
  ),
  'CacheClusterCreateTime?': type(TStampSchema).and(
    type('unknown').describe('The date and time when the source cluster was created.'),
  ),
  'PreferredMaintenanceWindow?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the weekly time range during which maintenance on the cluster is performed. It is specified as a range in the format ddd:hh24:mi-ddd:hh24:mi (24H Clock UTC). The minimum maintenance window is a 60 minute period.</p> <p>Valid values for <code>ddd</code> are:</p> <ul> <li> <p> <code>sun</code> </p> </li> <li> <p> <code>mon</code> </p> </li> <li> <p> <code>tue</code> </p> </li> <li> <p> <code>wed</code> </p> </li> <li> <p> <code>thu</code> </p> </li> <li> <p> <code>fri</code> </p> </li> <li> <p> <code>sat</code> </p> </li> </ul> <p>Example: <code>sun:23:00-mon:01:30</code> </p>',
    ),
  ),
  'TopicArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the topic used by the source cluster for publishing notifications.',
    ),
  ),
  'Port?': type(IntegerOptionalSchema).and(
    type('unknown').describe('The port number used by each cache nodes in the source cluster.'),
  ),
  'CacheParameterGroupName?': type(StringSchema).and(
    type('unknown').describe(
      'The cache parameter group that is associated with the source cluster.',
    ),
  ),
  'CacheSubnetGroupName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the cache subnet group associated with the source cluster.',
    ),
  ),
  'VpcId?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Virtual Private Cloud identifier (VPC ID) of the cache subnet group for the source cluster.',
    ),
  ),
  'AutoMinorVersionUpgrade?': type(BooleanSchema).and(
    type('unknown').describe(
      ' If you are running Redis engine version 6.0 or later, set this parameter to yes if you want to opt-in to the next auto minor version upgrade campaign. This parameter is disabled for previous versions.  ',
    ),
  ),
  'SnapshotRetentionLimit?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>For an automatic snapshot, the number of days for which ElastiCache retains the snapshot before deleting it.</p> <p>For manual snapshots, this field reflects the <code>SnapshotRetentionLimit</code> for the source cluster when the snapshot was created. This field is otherwise ignored: Manual snapshots do not expire, and can only be deleted using the <code>DeleteSnapshot</code> operation. </p> <p> <b>Important</b> If the value of SnapshotRetentionLimit is set to zero (0), backups are turned off.</p>',
    ),
  ),
  'SnapshotWindow?': type(StringSchema).and(
    type('unknown').describe(
      'The daily time range during which ElastiCache takes daily snapshots of the source cluster.',
    ),
  ),
  'NumNodeGroups?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The number of node groups (shards) in this snapshot. When restoring from a snapshot, the number of node groups (shards) in the snapshot and in the restored replication group must be the same.',
    ),
  ),
  'AutomaticFailover?': type(AutomaticFailoverStatusSchema).and(
    type('unknown').describe(
      'Indicates the status of automatic failover for the source Redis replication group.',
    ),
  ),
  'NodeSnapshots?': type(NodeSnapshotListSchema).and(
    type('unknown').describe('A list of the cache nodes in the source cluster.'),
  ),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe('The ID of the KMS key used to encrypt the snapshot.'),
  ),
  'ARN?': type(StringSchema).and(
    type('unknown').describe('The ARN (Amazon Resource Name) of the snapshot.'),
  ),
  'DataTiering?': type(DataTieringStatusSchema).and(
    type('unknown').describe(
      'Enables data tiering. Data tiering is only supported for replication groups using the r6gd node type. This parameter must be set to true when using r6gd nodes. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/data-tiering.html">Data tiering</a>.',
    ),
  ),
}).describe(
  'Represents a copy of an entire Redis cluster as of the time when the snapshot was taken.',
)

export type Snapshot = typeof SnapshotSchema.infer

export const CopySnapshotResultSchema = type({ 'Snapshot?': SnapshotSchema })

export type CopySnapshotResult = typeof CopySnapshotResultSchema.infer

export const SnapshotAlreadyExistsFaultSchema = type('unknown')

export type SnapshotAlreadyExistsFault = typeof SnapshotAlreadyExistsFaultSchema.infer

export const SnapshotQuotaExceededFaultSchema = type('unknown')

export type SnapshotQuotaExceededFault = typeof SnapshotQuotaExceededFaultSchema.infer

export const InvalidSnapshotStateFaultSchema = type('unknown')

export type InvalidSnapshotStateFault = typeof InvalidSnapshotStateFaultSchema.infer

export const CacheNodeIdsListSchema = type(type(StringSchema).and('unknown')).array()

export type CacheNodeIdsList = typeof CacheNodeIdsListSchema.infer

export const PendingModifiedValuesSchema = type({
  'NumCacheNodes?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The new number of cache nodes for the cluster.</p> <p>For clusters running Redis, this value must be 1. For clusters running Memcached, this value must be between 1 and 40.</p>',
    ),
  ),
  'CacheNodeIdsToRemove?': type(CacheNodeIdsListSchema).and(
    type('unknown').describe(
      'A list of cache node IDs that are being removed (or will be removed) from the cluster. A node ID is a 4-digit numeric identifier (0001, 0002, etc.).',
    ),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe('The new cache engine version that the cluster runs.'),
  ),
  'CacheNodeType?': type(StringSchema).and(
    type('unknown').describe(
      'The cache node type that this cluster or replication group is scaled to.',
    ),
  ),
  'AuthTokenStatus?': type(AuthTokenUpdateStatusSchema).and(
    type('unknown').describe('The auth token status'),
  ),
  'LogDeliveryConfigurations?': type(PendingLogDeliveryConfigurationListSchema).and(
    type('unknown').describe('The log delivery configurations being modified '),
  ),
  'TransitEncryptionEnabled?': type(BooleanOptionalSchema).and(
    type('unknown').describe('A flag that enables in-transit encryption when set to true.'),
  ),
  'TransitEncryptionMode?': type(TransitEncryptionModeSchema).and(
    type('unknown').describe(
      'A setting that allows you to migrate your clients to use in-transit encryption, with no downtime.',
    ),
  ),
}).describe(
  'A group of settings that are applied to the cluster in the future, or that are currently being applied.',
)

export type PendingModifiedValues = typeof PendingModifiedValuesSchema.infer

export const NotificationConfigurationSchema = type({
  'TopicArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) that identifies the topic.'),
  ),
  'TopicStatus?': type(StringSchema).and(
    type('unknown').describe('The current state of the topic.'),
  ),
}).describe(
  'Describes a notification topic and its status. Notification topics are used for publishing ElastiCache events to subscribers using Amazon Simple Notification Service (SNS).',
)

export type NotificationConfiguration = typeof NotificationConfigurationSchema.infer

export const CacheSecurityGroupMembershipSchema = type({
  'CacheSecurityGroupName?': type(StringSchema).and(
    type('unknown').describe('The name of the cache security group.'),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      'The membership status in the cache security group. The status changes when a cache security group is modified, or when the cache security groups assigned to a cluster are modified.',
    ),
  ),
}).describe("Represents a cluster's status within a particular cache security group.")

export type CacheSecurityGroupMembership = typeof CacheSecurityGroupMembershipSchema.infer

export const CacheSecurityGroupMembershipListSchema = type(
  type(CacheSecurityGroupMembershipSchema).and('unknown'),
).array()

export type CacheSecurityGroupMembershipList = typeof CacheSecurityGroupMembershipListSchema.infer

export const CacheParameterGroupStatusSchema = type({
  'CacheParameterGroupName?': type(StringSchema).and(
    type('unknown').describe('The name of the cache parameter group.'),
  ),
  'ParameterApplyStatus?': type(StringSchema).and(
    type('unknown').describe('The status of parameter updates.'),
  ),
  'CacheNodeIdsToReboot?': type(CacheNodeIdsListSchema).and(
    type('unknown').describe(
      'A list of the cache node IDs which need to be rebooted for parameter changes to be applied. A node ID is a numeric identifier (0001, 0002, etc.).',
    ),
  ),
}).describe('Status of the cache parameter group.')

export type CacheParameterGroupStatus = typeof CacheParameterGroupStatusSchema.infer

export const CacheNodeSchema = type({
  'CacheNodeId?': type(StringSchema).and(
    type('unknown').describe(
      "The cache node identifier. A node ID is a numeric identifier (0001, 0002, etc.). The combination of cluster ID and node ID uniquely identifies every cache node used in a customer's Amazon account.",
    ),
  ),
  'CacheNodeStatus?': type(StringSchema).and(
    type('unknown').describe(
      'The current state of this cache node, one of the following values: <code>available</code>, <code>creating</code>, <code>rebooting</code>, or <code>deleting</code>.',
    ),
  ),
  'CacheNodeCreateTime?': type(TStampSchema).and(
    type('unknown').describe('The date and time when the cache node was created.'),
  ),
  'Endpoint?': type(EndpointSchema).and(
    type('unknown').describe('The hostname for connecting to this cache node.'),
  ),
  'ParameterGroupStatus?': type(StringSchema).and(
    type('unknown').describe('The status of the parameter group applied to this cache node.'),
  ),
  'SourceCacheNodeId?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of the primary node to which this read replica node is synchronized. If this field is empty, this node is not associated with a primary cluster.',
    ),
  ),
  'CustomerAvailabilityZone?': type(StringSchema).and(
    type('unknown').describe('The Availability Zone where this node was created and now resides.'),
  ),
  'CustomerOutpostArn?': type(StringSchema).and(
    type('unknown').describe('The customer outpost ARN of the cache node.'),
  ),
}).describe(
  '<p>Represents an individual cache node within a cluster. Each cache node runs its own instance of the cluster\'s protocol-compliant caching software - either Memcached or Redis.</p> <p>The following node types are supported by ElastiCache. Generally speaking, the current generation types provide more memory and computational power at lower cost when compared to their equivalent previous generation counterparts.</p> <ul> <li> <p>General purpose:</p> <ul> <li> <p>Current generation: </p> <p> <b>M6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward): <code>cache.m6g.large</code>, <code>cache.m6g.xlarge</code>, <code>cache.m6g.2xlarge</code>, <code>cache.m6g.4xlarge</code>, <code>cache.m6g.8xlarge</code>, <code>cache.m6g.12xlarge</code>, <code>cache.m6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>M5 node types:</b> <code>cache.m5.large</code>, <code>cache.m5.xlarge</code>, <code>cache.m5.2xlarge</code>, <code>cache.m5.4xlarge</code>, <code>cache.m5.12xlarge</code>, <code>cache.m5.24xlarge</code> </p> <p> <b>M4 node types:</b> <code>cache.m4.large</code>, <code>cache.m4.xlarge</code>, <code>cache.m4.2xlarge</code>, <code>cache.m4.4xlarge</code>, <code>cache.m4.10xlarge</code> </p> <p> <b>T4g node types</b> (available only for Redis engine version 5.0.6 onward and Memcached engine version 1.5.16 onward): <code>cache.t4g.micro</code>, <code>cache.t4g.small</code>, <code>cache.t4g.medium</code> </p> <p> <b>T3 node types:</b> <code>cache.t3.micro</code>, <code>cache.t3.small</code>, <code>cache.t3.medium</code> </p> <p> <b>T2 node types:</b> <code>cache.t2.micro</code>, <code>cache.t2.small</code>, <code>cache.t2.medium</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>T1 node types:</b> <code>cache.t1.micro</code> </p> <p> <b>M1 node types:</b> <code>cache.m1.small</code>, <code>cache.m1.medium</code>, <code>cache.m1.large</code>, <code>cache.m1.xlarge</code> </p> <p> <b>M3 node types:</b> <code>cache.m3.medium</code>, <code>cache.m3.large</code>, <code>cache.m3.xlarge</code>, <code>cache.m3.2xlarge</code> </p> </li> </ul> </li> <li> <p>Compute optimized:</p> <ul> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>C1 node types:</b> <code>cache.c1.xlarge</code> </p> </li> </ul> </li> <li> <p>Memory optimized:</p> <ul> <li> <p>Current generation: </p> <p> <b>R6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward).</p> <p> <code>cache.r6g.large</code>, <code>cache.r6g.xlarge</code>, <code>cache.r6g.2xlarge</code>, <code>cache.r6g.4xlarge</code>, <code>cache.r6g.8xlarge</code>, <code>cache.r6g.12xlarge</code>, <code>cache.r6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>R5 node types:</b> <code>cache.r5.large</code>, <code>cache.r5.xlarge</code>, <code>cache.r5.2xlarge</code>, <code>cache.r5.4xlarge</code>, <code>cache.r5.12xlarge</code>, <code>cache.r5.24xlarge</code> </p> <p> <b>R4 node types:</b> <code>cache.r4.large</code>, <code>cache.r4.xlarge</code>, <code>cache.r4.2xlarge</code>, <code>cache.r4.4xlarge</code>, <code>cache.r4.8xlarge</code>, <code>cache.r4.16xlarge</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>M2 node types:</b> <code>cache.m2.xlarge</code>, <code>cache.m2.2xlarge</code>, <code>cache.m2.4xlarge</code> </p> <p> <b>R3 node types:</b> <code>cache.r3.large</code>, <code>cache.r3.xlarge</code>, <code>cache.r3.2xlarge</code>, <code>cache.r3.4xlarge</code>, <code>cache.r3.8xlarge</code> </p> </li> </ul> </li> </ul> <p> <b>Additional node type info</b> </p> <ul> <li> <p>All current generation instance types are created in Amazon VPC by default.</p> </li> <li> <p>Redis append-only files (AOF) are not supported for T1 or T2 instances.</p> </li> <li> <p>Redis Multi-AZ with automatic failover is not supported on T1 instances.</p> </li> <li> <p>Redis configuration variables <code>appendonly</code> and <code>appendfsync</code> are not supported on Redis version 2.8.22 and later.</p> </li> </ul>',
)

export type CacheNode = typeof CacheNodeSchema.infer

export const CacheNodeListSchema = type(type(CacheNodeSchema).and('unknown')).array()

export type CacheNodeList = typeof CacheNodeListSchema.infer

export const SecurityGroupMembershipSchema = type({
  'SecurityGroupId?': type(StringSchema).and(
    type('unknown').describe('The identifier of the cache security group.'),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      'The status of the cache security group membership. The status changes whenever a cache security group is modified, or when the cache security groups assigned to a cluster are modified.',
    ),
  ),
}).describe('Represents a single cache security group and its status.')

export type SecurityGroupMembership = typeof SecurityGroupMembershipSchema.infer

export const SecurityGroupMembershipListSchema = type(SecurityGroupMembershipSchema).array()

export type SecurityGroupMembershipList = typeof SecurityGroupMembershipListSchema.infer

export const CacheClusterSchema = type({
  'CacheClusterId?': type(StringSchema).and(
    type('unknown').describe(
      'The user-supplied identifier of the cluster. This identifier is a unique key that identifies a cluster.',
    ),
  ),
  'ConfigurationEndpoint?': type(EndpointSchema).and(
    type('unknown').describe(
      '<p>Represents a Memcached cluster endpoint which can be used by an application to connect to any node in the cluster. The configuration endpoint will always have <code>.cfg</code> in it.</p> <p>Example: <code>mem-3.9dvc4r<u>.cfg</u>.usw2.cache.amazonaws.com:11211</code> </p>',
    ),
  ),
  'ClientDownloadLandingPage?': type(StringSchema).and(
    type('unknown').describe(
      'The URL of the web page where you can download the latest ElastiCache client library.',
    ),
  ),
  'CacheNodeType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the compute and memory capacity node type for the cluster.</p> <p>The following node types are supported by ElastiCache. Generally speaking, the current generation types provide more memory and computational power at lower cost when compared to their equivalent previous generation counterparts.</p> <ul> <li> <p>General purpose:</p> <ul> <li> <p>Current generation: </p> <p> <b>M6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward): <code>cache.m6g.large</code>, <code>cache.m6g.xlarge</code>, <code>cache.m6g.2xlarge</code>, <code>cache.m6g.4xlarge</code>, <code>cache.m6g.8xlarge</code>, <code>cache.m6g.12xlarge</code>, <code>cache.m6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>M5 node types:</b> <code>cache.m5.large</code>, <code>cache.m5.xlarge</code>, <code>cache.m5.2xlarge</code>, <code>cache.m5.4xlarge</code>, <code>cache.m5.12xlarge</code>, <code>cache.m5.24xlarge</code> </p> <p> <b>M4 node types:</b> <code>cache.m4.large</code>, <code>cache.m4.xlarge</code>, <code>cache.m4.2xlarge</code>, <code>cache.m4.4xlarge</code>, <code>cache.m4.10xlarge</code> </p> <p> <b>T4g node types</b> (available only for Redis engine version 5.0.6 onward and Memcached engine version 1.5.16 onward): <code>cache.t4g.micro</code>, <code>cache.t4g.small</code>, <code>cache.t4g.medium</code> </p> <p> <b>T3 node types:</b> <code>cache.t3.micro</code>, <code>cache.t3.small</code>, <code>cache.t3.medium</code> </p> <p> <b>T2 node types:</b> <code>cache.t2.micro</code>, <code>cache.t2.small</code>, <code>cache.t2.medium</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>T1 node types:</b> <code>cache.t1.micro</code> </p> <p> <b>M1 node types:</b> <code>cache.m1.small</code>, <code>cache.m1.medium</code>, <code>cache.m1.large</code>, <code>cache.m1.xlarge</code> </p> <p> <b>M3 node types:</b> <code>cache.m3.medium</code>, <code>cache.m3.large</code>, <code>cache.m3.xlarge</code>, <code>cache.m3.2xlarge</code> </p> </li> </ul> </li> <li> <p>Compute optimized:</p> <ul> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>C1 node types:</b> <code>cache.c1.xlarge</code> </p> </li> </ul> </li> <li> <p>Memory optimized:</p> <ul> <li> <p>Current generation: </p> <p> <b>R6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward).</p> <p> <code>cache.r6g.large</code>, <code>cache.r6g.xlarge</code>, <code>cache.r6g.2xlarge</code>, <code>cache.r6g.4xlarge</code>, <code>cache.r6g.8xlarge</code>, <code>cache.r6g.12xlarge</code>, <code>cache.r6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>R5 node types:</b> <code>cache.r5.large</code>, <code>cache.r5.xlarge</code>, <code>cache.r5.2xlarge</code>, <code>cache.r5.4xlarge</code>, <code>cache.r5.12xlarge</code>, <code>cache.r5.24xlarge</code> </p> <p> <b>R4 node types:</b> <code>cache.r4.large</code>, <code>cache.r4.xlarge</code>, <code>cache.r4.2xlarge</code>, <code>cache.r4.4xlarge</code>, <code>cache.r4.8xlarge</code>, <code>cache.r4.16xlarge</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>M2 node types:</b> <code>cache.m2.xlarge</code>, <code>cache.m2.2xlarge</code>, <code>cache.m2.4xlarge</code> </p> <p> <b>R3 node types:</b> <code>cache.r3.large</code>, <code>cache.r3.xlarge</code>, <code>cache.r3.2xlarge</code>, <code>cache.r3.4xlarge</code>, <code>cache.r3.8xlarge</code> </p> </li> </ul> </li> </ul> <p> <b>Additional node type info</b> </p> <ul> <li> <p>All current generation instance types are created in Amazon VPC by default.</p> </li> <li> <p>Redis append-only files (AOF) are not supported for T1 or T2 instances.</p> </li> <li> <p>Redis Multi-AZ with automatic failover is not supported on T1 instances.</p> </li> <li> <p>Redis configuration variables <code>appendonly</code> and <code>appendfsync</code> are not supported on Redis version 2.8.22 and later.</p> </li> </ul>',
    ),
  ),
  'Engine?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the cache engine (<code>memcached</code> or <code>redis</code>) to be used for this cluster.',
    ),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe('The version of the cache engine that is used in this cluster.'),
  ),
  'CacheClusterStatus?': type(StringSchema).and(
    type('unknown').describe(
      'The current state of this cluster, one of the following values: <code>available</code>, <code>creating</code>, <code>deleted</code>, <code>deleting</code>, <code>incompatible-network</code>, <code>modifying</code>, <code>rebooting cluster nodes</code>, <code>restore-failed</code>, or <code>snapshotting</code>.',
    ),
  ),
  'NumCacheNodes?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The number of cache nodes in the cluster.</p> <p>For clusters running Redis, this value must be 1. For clusters running Memcached, this value must be between 1 and 40.</p>',
    ),
  ),
  'PreferredAvailabilityZone?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the Availability Zone in which the cluster is located or "Multiple" if the cache nodes are located in different Availability Zones.',
    ),
  ),
  'PreferredOutpostArn?': type(StringSchema).and(
    type('unknown').describe('The outpost ARN in which the cache cluster is created.'),
  ),
  'CacheClusterCreateTime?': type(TStampSchema).and(
    type('unknown').describe('The date and time when the cluster was created.'),
  ),
  'PreferredMaintenanceWindow?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the weekly time range during which maintenance on the cluster is performed. It is specified as a range in the format ddd:hh24:mi-ddd:hh24:mi (24H Clock UTC). The minimum maintenance window is a 60 minute period.</p> <p>Valid values for <code>ddd</code> are:</p> <ul> <li> <p> <code>sun</code> </p> </li> <li> <p> <code>mon</code> </p> </li> <li> <p> <code>tue</code> </p> </li> <li> <p> <code>wed</code> </p> </li> <li> <p> <code>thu</code> </p> </li> <li> <p> <code>fri</code> </p> </li> <li> <p> <code>sat</code> </p> </li> </ul> <p>Example: <code>sun:23:00-mon:01:30</code> </p>',
    ),
  ),
  'PendingModifiedValues?': PendingModifiedValuesSchema,
  'NotificationConfiguration?': type(NotificationConfigurationSchema).and(
    type('unknown').describe(
      'Describes a notification topic and its status. Notification topics are used for publishing ElastiCache events to subscribers using Amazon Simple Notification Service (SNS). ',
    ),
  ),
  'CacheSecurityGroups?': type(CacheSecurityGroupMembershipListSchema).and(
    type('unknown').describe(
      'A list of cache security group elements, composed of name and status sub-elements.',
    ),
  ),
  'CacheParameterGroup?': type(CacheParameterGroupStatusSchema).and(
    type('unknown').describe('Status of the cache parameter group.'),
  ),
  'CacheSubnetGroupName?': type(StringSchema).and(
    type('unknown').describe('The name of the cache subnet group associated with the cluster.'),
  ),
  'CacheNodes?': type(CacheNodeListSchema).and(
    type('unknown').describe('A list of cache nodes that are members of the cluster.'),
  ),
  'AutoMinorVersionUpgrade?': type(BooleanSchema).and(
    type('unknown').describe(
      ' If you are running Redis engine version 6.0 or later, set this parameter to yes if you want to opt-in to the next auto minor version upgrade campaign. This parameter is disabled for previous versions.  ',
    ),
  ),
  'SecurityGroups?': type(SecurityGroupMembershipListSchema).and(
    type('unknown').describe('A list of VPC Security Groups associated with the cluster.'),
  ),
  'ReplicationGroupId?': type(StringSchema).and(
    type('unknown').describe(
      'The replication group to which this cluster belongs. If this field is empty, the cluster is not associated with any replication group.',
    ),
  ),
  'SnapshotRetentionLimit?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The number of days for which ElastiCache retains automatic cluster snapshots before deleting them. For example, if you set <code>SnapshotRetentionLimit</code> to 5, a snapshot that was taken today is retained for 5 days before being deleted.</p> <important> <p> If the value of SnapshotRetentionLimit is set to zero (0), backups are turned off.</p> </important>',
    ),
  ),
  'SnapshotWindow?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The daily time range (in UTC) during which ElastiCache begins taking a daily snapshot of your cluster.</p> <p>Example: <code>05:00-09:00</code> </p>',
    ),
  ),
  'AuthTokenEnabled?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>A flag that enables using an <code>AuthToken</code> (password) when issuing Redis commands.</p> <p>Default: <code>false</code> </p>',
    ),
  ),
  'AuthTokenLastModifiedDate?': type(TStampSchema).and(
    type('unknown').describe('The date the auth token was last modified'),
  ),
  'TransitEncryptionEnabled?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>A flag that enables in-transit encryption when set to <code>true</code>.</p> <p> <b>Required:</b> Only available when creating a replication group in an Amazon VPC using redis version <code>3.2.6</code>, <code>4.x</code> or later.</p> <p>Default: <code>false</code> </p>',
    ),
  ),
  'AtRestEncryptionEnabled?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>A flag that enables encryption at-rest when set to <code>true</code>.</p> <p>You cannot modify the value of <code>AtRestEncryptionEnabled</code> after the cluster is created. To enable at-rest encryption on a cluster you must set <code>AtRestEncryptionEnabled</code> to <code>true</code> when you create a cluster.</p> <p> <b>Required:</b> Only available when creating a replication group in an Amazon VPC using redis version <code>3.2.6</code>, <code>4.x</code> or later.</p> <p>Default: <code>false</code> </p>',
    ),
  ),
  'ARN?': type(StringSchema).and(
    type('unknown').describe('The ARN (Amazon Resource Name) of the cache cluster.'),
  ),
  'ReplicationGroupLogDeliveryEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'A boolean value indicating whether log delivery is enabled for the replication group.',
    ),
  ),
  'LogDeliveryConfigurations?': type(LogDeliveryConfigurationListSchema).and(
    type('unknown').describe('Returns the destination, format and type of the logs.'),
  ),
  'NetworkType?': type(NetworkTypeSchema).and(
    type('unknown').describe(
      'Must be either <code>ipv4</code> | <code>ipv6</code> | <code>dual_stack</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
    ),
  ),
  'IpDiscovery?': type(IpDiscoverySchema).and(
    type('unknown').describe(
      'The network type associated with the cluster, either <code>ipv4</code> | <code>ipv6</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
    ),
  ),
  'TransitEncryptionMode?': type(TransitEncryptionModeSchema).and(
    type('unknown').describe(
      'A setting that allows you to migrate your clients to use in-transit encryption, with no downtime.',
    ),
  ),
}).describe('Contains all of the attributes of a specific cluster.')

export type CacheCluster = typeof CacheClusterSchema.infer

export const CreateCacheClusterResultSchema = type({ 'CacheCluster?': CacheClusterSchema })

export type CreateCacheClusterResult = typeof CreateCacheClusterResultSchema.infer

export const LogDeliveryConfigurationRequestSchema = type({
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
  'Enabled?': type(BooleanOptionalSchema).and(
    type('unknown').describe('Specify if log delivery is enabled. Default <code>true</code>.'),
  ),
}).describe('Specifies the destination, format and type of the logs. ')

export type LogDeliveryConfigurationRequest = typeof LogDeliveryConfigurationRequestSchema.infer

export const CacheClusterAlreadyExistsFaultSchema = type('unknown')

export type CacheClusterAlreadyExistsFault = typeof CacheClusterAlreadyExistsFaultSchema.infer

export const InsufficientCacheClusterCapacityFaultSchema = type('unknown')

export type InsufficientCacheClusterCapacityFault =
  typeof InsufficientCacheClusterCapacityFaultSchema.infer

export const ClusterQuotaForCustomerExceededFaultSchema = type('unknown')

export type ClusterQuotaForCustomerExceededFault =
  typeof ClusterQuotaForCustomerExceededFaultSchema.infer

export const NodeQuotaForClusterExceededFaultSchema = type('unknown')

export type NodeQuotaForClusterExceededFault = typeof NodeQuotaForClusterExceededFaultSchema.infer

export const NodeQuotaForCustomerExceededFaultSchema = type('unknown')

export type NodeQuotaForCustomerExceededFault = typeof NodeQuotaForCustomerExceededFaultSchema.infer

export const InvalidVPCNetworkStateFaultSchema = type('unknown')

export type InvalidVPCNetworkStateFault = typeof InvalidVPCNetworkStateFaultSchema.infer

export const CacheParameterGroupSchema = type({
  'CacheParameterGroupName?': type(StringSchema).and(
    type('unknown').describe('The name of the cache parameter group.'),
  ),
  'CacheParameterGroupFamily?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the cache parameter group family that this cache parameter group is compatible with.</p> <p>Valid values are: <code>memcached1.4</code> | <code>memcached1.5</code> | <code>memcached1.6</code> | <code>redis2.6</code> | <code>redis2.8</code> | <code>redis3.2</code> | <code>redis4.0</code> | <code>redis5.0</code> | <code>redis6.x</code> | <code>redis7</code> </p>',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('The description for this cache parameter group.'),
  ),
  'IsGlobal?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the parameter group is associated with a Global datastore',
    ),
  ),
  'ARN?': type(StringSchema).and(
    type('unknown').describe('The ARN (Amazon Resource Name) of the cache parameter group.'),
  ),
}).describe('Represents the output of a <code>CreateCacheParameterGroup</code> operation.')

export type CacheParameterGroup = typeof CacheParameterGroupSchema.infer

export const CreateCacheParameterGroupResultSchema = type({
  'CacheParameterGroup?': CacheParameterGroupSchema,
})

export type CreateCacheParameterGroupResult = typeof CreateCacheParameterGroupResultSchema.infer

export const CacheParameterGroupQuotaExceededFaultSchema = type('unknown')

export type CacheParameterGroupQuotaExceededFault =
  typeof CacheParameterGroupQuotaExceededFaultSchema.infer

export const CacheParameterGroupAlreadyExistsFaultSchema = type('unknown')

export type CacheParameterGroupAlreadyExistsFault =
  typeof CacheParameterGroupAlreadyExistsFaultSchema.infer

export const InvalidCacheParameterGroupStateFaultSchema = type('unknown')

export type InvalidCacheParameterGroupStateFault =
  typeof InvalidCacheParameterGroupStateFaultSchema.infer

export const CreateCacheSecurityGroupResultSchema = type({
  'CacheSecurityGroup?': CacheSecurityGroupSchema,
})

export type CreateCacheSecurityGroupResult = typeof CreateCacheSecurityGroupResultSchema.infer

export const CacheSecurityGroupAlreadyExistsFaultSchema = type('unknown')

export type CacheSecurityGroupAlreadyExistsFault =
  typeof CacheSecurityGroupAlreadyExistsFaultSchema.infer

export const CacheSecurityGroupQuotaExceededFaultSchema = type('unknown')

export type CacheSecurityGroupQuotaExceededFault =
  typeof CacheSecurityGroupQuotaExceededFaultSchema.infer

export const AvailabilityZoneSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the Availability Zone.')),
}).describe('Describes an Availability Zone in which the cluster is launched.')

export type AvailabilityZone = typeof AvailabilityZoneSchema.infer

export const SubnetOutpostSchema = type({
  'SubnetOutpostArn?': type(StringSchema).and(
    type('unknown').describe('The outpost ARN of the subnet.'),
  ),
}).describe('The ID of the outpost subnet.')

export type SubnetOutpost = typeof SubnetOutpostSchema.infer

export const NetworkTypeListSchema = type(NetworkTypeSchema).array()

export type NetworkTypeList = typeof NetworkTypeListSchema.infer

export const SubnetSchema = type({
  'SubnetIdentifier?': type(StringSchema).and(
    type('unknown').describe('The unique identifier for the subnet.'),
  ),
  'SubnetAvailabilityZone?': type(AvailabilityZoneSchema).and(
    type('unknown').describe('The Availability Zone associated with the subnet.'),
  ),
  'SubnetOutpost?': type(SubnetOutpostSchema).and(
    type('unknown').describe('The outpost ARN of the subnet.'),
  ),
  'SupportedNetworkTypes?': type(NetworkTypeListSchema).and(
    type('unknown').describe(
      'Either <code>ipv4</code> | <code>ipv6</code> | <code>dual_stack</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
    ),
  ),
}).describe(
  'Represents the subnet associated with a cluster. This parameter refers to subnets defined in Amazon Virtual Private Cloud (Amazon VPC) and used with ElastiCache.',
)

export type Subnet = typeof SubnetSchema.infer

export const SubnetListSchema = type(type(SubnetSchema).and('unknown')).array()

export type SubnetList = typeof SubnetListSchema.infer

export const CacheSubnetGroupSchema = type({
  'CacheSubnetGroupName?': type(StringSchema).and(
    type('unknown').describe('The name of the cache subnet group.'),
  ),
  'CacheSubnetGroupDescription?': type(StringSchema).and(
    type('unknown').describe('The description of the cache subnet group.'),
  ),
  'VpcId?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Virtual Private Cloud identifier (VPC ID) of the cache subnet group.',
    ),
  ),
  'Subnets?': type(SubnetListSchema).and(
    type('unknown').describe('A list of subnets associated with the cache subnet group.'),
  ),
  'ARN?': type(StringSchema).and(
    type('unknown').describe('The ARN (Amazon Resource Name) of the cache subnet group.'),
  ),
  'SupportedNetworkTypes?': type(NetworkTypeListSchema).and(
    type('unknown').describe(
      'Either <code>ipv4</code> | <code>ipv6</code> | <code>dual_stack</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
    ),
  ),
}).describe(
  '<p>Represents the output of one of the following operations:</p> <ul> <li> <p> <code>CreateCacheSubnetGroup</code> </p> </li> <li> <p> <code>ModifyCacheSubnetGroup</code> </p> </li> </ul>',
)

export type CacheSubnetGroup = typeof CacheSubnetGroupSchema.infer

export const CreateCacheSubnetGroupResultSchema = type({
  'CacheSubnetGroup?': CacheSubnetGroupSchema,
})

export type CreateCacheSubnetGroupResult = typeof CreateCacheSubnetGroupResultSchema.infer

export const CacheSubnetGroupAlreadyExistsFaultSchema = type('unknown')

export type CacheSubnetGroupAlreadyExistsFault =
  typeof CacheSubnetGroupAlreadyExistsFaultSchema.infer

export const CacheSubnetGroupQuotaExceededFaultSchema = type('unknown')

export type CacheSubnetGroupQuotaExceededFault =
  typeof CacheSubnetGroupQuotaExceededFaultSchema.infer

export const CacheSubnetQuotaExceededFaultSchema = type('unknown')

export type CacheSubnetQuotaExceededFault = typeof CacheSubnetQuotaExceededFaultSchema.infer

export const InvalidSubnetSchema = type('unknown')

export type InvalidSubnet = typeof InvalidSubnetSchema.infer

export const SubnetNotAllowedFaultSchema = type('unknown')

export type SubnetNotAllowedFault = typeof SubnetNotAllowedFaultSchema.infer

export const GlobalReplicationGroupMemberSchema = type({
  'ReplicationGroupId?': type(StringSchema).and(
    type('unknown').describe('The replication group id of the Global datastore member.'),
  ),
  'ReplicationGroupRegion?': type(StringSchema).and(
    type('unknown').describe('The Amazon region of the Global datastore member.'),
  ),
  'Role?': type(StringSchema).and(
    type('unknown').describe('Indicates the role of the replication group, primary or secondary.'),
  ),
  'AutomaticFailover?': type(AutomaticFailoverStatusSchema).and(
    type('unknown').describe(
      'Indicates whether automatic failover is enabled for the replication group.',
    ),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe('The status of the membership of the replication group.'),
  ),
}).describe(
  'A member of a Global datastore. It contains the Replication Group Id, the Amazon region and the role of the replication group. ',
)

export type GlobalReplicationGroupMember = typeof GlobalReplicationGroupMemberSchema.infer

export const GlobalReplicationGroupMemberListSchema = type(
  type(GlobalReplicationGroupMemberSchema).and('unknown'),
).array()

export type GlobalReplicationGroupMemberList = typeof GlobalReplicationGroupMemberListSchema.infer

export const GlobalNodeGroupSchema = type({
  'GlobalNodeGroupId?': type(StringSchema).and(
    type('unknown').describe('The name of the global node group'),
  ),
  'Slots?': type(StringSchema).and(type('unknown').describe('The keyspace for this node group')),
}).describe('Indicates the slot configuration and global identifier for a slice group.')

export type GlobalNodeGroup = typeof GlobalNodeGroupSchema.infer

export const GlobalNodeGroupListSchema = type(type(GlobalNodeGroupSchema).and('unknown')).array()

export type GlobalNodeGroupList = typeof GlobalNodeGroupListSchema.infer

export const GlobalReplicationGroupSchema = type({
  'GlobalReplicationGroupId?': type(StringSchema).and(
    type('unknown').describe('The name of the Global datastore'),
  ),
  'GlobalReplicationGroupDescription?': type(StringSchema).and(
    type('unknown').describe('The optional description of the Global datastore'),
  ),
  'Status?': type(StringSchema).and(type('unknown').describe('The status of the Global datastore')),
  'CacheNodeType?': type(StringSchema).and(
    type('unknown').describe('The cache node type of the Global datastore'),
  ),
  'Engine?': type(StringSchema).and(
    type('unknown').describe('The Elasticache engine. For Redis only.'),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe('The Elasticache Redis engine version.'),
  ),
  'Members?': type(GlobalReplicationGroupMemberListSchema).and(
    type('unknown').describe('The replication groups that comprise the Global datastore.'),
  ),
  'ClusterEnabled?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'A flag that indicates whether the Global datastore is cluster enabled.',
    ),
  ),
  'GlobalNodeGroups?': type(GlobalNodeGroupListSchema).and(
    type('unknown').describe(
      'Indicates the slot configuration and global identifier for each slice group.',
    ),
  ),
  'AuthTokenEnabled?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>A flag that enables using an <code>AuthToken</code> (password) when issuing Redis commands.</p> <p>Default: <code>false</code> </p>',
    ),
  ),
  'TransitEncryptionEnabled?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>A flag that enables in-transit encryption when set to true.</p> <p> <b>Required:</b> Only available when creating a replication group in an Amazon VPC using redis version <code>3.2.6</code>, <code>4.x</code> or later.</p>',
    ),
  ),
  'AtRestEncryptionEnabled?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>A flag that enables encryption at rest when set to <code>true</code>.</p> <p>You cannot modify the value of <code>AtRestEncryptionEnabled</code> after the replication group is created. To enable encryption at rest on a replication group you must set <code>AtRestEncryptionEnabled</code> to <code>true</code> when you create the replication group. </p> <p> <b>Required:</b> Only available when creating a replication group in an Amazon VPC using redis version <code>3.2.6</code>, <code>4.x</code> or later.</p>',
    ),
  ),
  'ARN?': type(StringSchema).and(
    type('unknown').describe('The ARN (Amazon Resource Name) of the global replication group.'),
  ),
}).describe(
  '<p>Consists of a primary cluster that accepts writes and an associated secondary cluster that resides in a different Amazon region. The secondary cluster accepts only reads. The primary cluster automatically replicates updates to the secondary cluster.</p> <ul> <li> <p>The <b>GlobalReplicationGroupIdSuffix</b> represents the name of the Global datastore, which is what you use to associate a secondary cluster.</p> </li> </ul>',
)

export type GlobalReplicationGroup = typeof GlobalReplicationGroupSchema.infer

export const CreateGlobalReplicationGroupResultSchema = type({
  'GlobalReplicationGroup?': GlobalReplicationGroupSchema,
})

export type CreateGlobalReplicationGroupResult =
  typeof CreateGlobalReplicationGroupResultSchema.infer

export const GlobalReplicationGroupAlreadyExistsFaultSchema = type('unknown')

export type GlobalReplicationGroupAlreadyExistsFault =
  typeof GlobalReplicationGroupAlreadyExistsFaultSchema.infer

export const ServiceLinkedRoleNotFoundFaultSchema = type('unknown')

export type ServiceLinkedRoleNotFoundFault = typeof ServiceLinkedRoleNotFoundFaultSchema.infer

export const CreateReplicationGroupResultSchema = type({
  'ReplicationGroup?': ReplicationGroupSchema,
})

export type CreateReplicationGroupResult = typeof CreateReplicationGroupResultSchema.infer

export const InvalidCacheClusterStateFaultSchema = type('unknown')

export type InvalidCacheClusterStateFault = typeof InvalidCacheClusterStateFaultSchema.infer

export const ReplicationGroupAlreadyExistsFaultSchema = type('unknown')

export type ReplicationGroupAlreadyExistsFault =
  typeof ReplicationGroupAlreadyExistsFaultSchema.infer

export const InvalidUserGroupStateFaultSchema = type('unknown')

export type InvalidUserGroupStateFault = typeof InvalidUserGroupStateFaultSchema.infer

export const NodeGroupsPerReplicationGroupQuotaExceededFaultSchema = type('unknown')

export type NodeGroupsPerReplicationGroupQuotaExceededFault =
  typeof NodeGroupsPerReplicationGroupQuotaExceededFaultSchema.infer

export const GlobalReplicationGroupNotFoundFaultSchema = type('unknown')

export type GlobalReplicationGroupNotFoundFault =
  typeof GlobalReplicationGroupNotFoundFaultSchema.infer

export const InvalidGlobalReplicationGroupStateFaultSchema = type('unknown')

export type InvalidGlobalReplicationGroupStateFault =
  typeof InvalidGlobalReplicationGroupStateFaultSchema.infer

export const CreateSnapshotResultSchema = type({ 'Snapshot?': SnapshotSchema })

export type CreateSnapshotResult = typeof CreateSnapshotResultSchema.infer

export const SnapshotFeatureNotSupportedFaultSchema = type('unknown')

export type SnapshotFeatureNotSupportedFault = typeof SnapshotFeatureNotSupportedFaultSchema.infer

export const EngineTypeSchema = type('string').and(/[a-zA-Z]*/)

export type EngineType = typeof EngineTypeSchema.infer

export const AuthenticationTypeSchema = type("'password' | 'no-password' | 'iam'")

export type AuthenticationType = typeof AuthenticationTypeSchema.infer

export const AuthenticationSchema = type({
  'Type?': type(AuthenticationTypeSchema).and(
    type('unknown').describe('Indicates whether the user requires a password to authenticate.'),
  ),
  'PasswordCount?': type(IntegerOptionalSchema).and(
    type('unknown').describe('The number of passwords belonging to the user. The maximum is two.'),
  ),
}).describe('Indicates whether the user requires a password to authenticate.')

export type Authentication = typeof AuthenticationSchema.infer

export const UserSchema = type({
  'UserId?': type(StringSchema).and(type('unknown').describe('The ID of the user.')),
  'UserName?': type(StringSchema).and(type('unknown').describe('The username of the user.')),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      'Indicates the user status. Can be "active", "modifying" or "deleting".',
    ),
  ),
  'Engine?': type(EngineTypeSchema).and(
    type('unknown').describe('The current supported value is Redis.'),
  ),
  'MinimumEngineVersion?': type(StringSchema).and(
    type('unknown').describe('The minimum engine version required, which is Redis 6.0'),
  ),
  'AccessString?': type(StringSchema).and(
    type('unknown').describe('Access permissions string used for this user.'),
  ),
  'UserGroupIds?': type(UserGroupIdListSchema).and(
    type('unknown').describe('Returns a list of the user group IDs the user belongs to.'),
  ),
  'Authentication?': type(AuthenticationSchema).and(
    type('unknown').describe('Denotes whether the user requires a password to authenticate.'),
  ),
  'ARN?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the user.'),
  ),
})

export type User = typeof UserSchema.infer

export const InputAuthenticationTypeSchema = type("'password' | 'no-password-required' | 'iam'")

export type InputAuthenticationType = typeof InputAuthenticationTypeSchema.infer

export const PasswordListInputSchema = type(type(StringSchema).array()).and(type('unknown[] >= 1'))

export type PasswordListInput = typeof PasswordListInputSchema.infer

export const UserAlreadyExistsFaultSchema = type('unknown')

export type UserAlreadyExistsFault = typeof UserAlreadyExistsFaultSchema.infer

export const UserQuotaExceededFaultSchema = type('unknown')

export type UserQuotaExceededFault = typeof UserQuotaExceededFaultSchema.infer

export const DuplicateUserNameFaultSchema = type('unknown')

export type DuplicateUserNameFault = typeof DuplicateUserNameFaultSchema.infer

export const UserIdSchema = type('string')
  .and(/[a-zA-Z][a-zA-Z0-9\-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type UserId = typeof UserIdSchema.infer

export const UserIdListSchema = type(UserIdSchema).array()

export type UserIdList = typeof UserIdListSchema.infer

export const UserGroupPendingChangesSchema = type({
  'UserIdsToRemove?': type(UserIdListSchema).and(
    type('unknown').describe('The list of user IDs to remove.'),
  ),
  'UserIdsToAdd?': type(UserIdListSchema).and(
    type('unknown').describe('The list of user IDs to add.'),
  ),
}).describe('Returns the updates being applied to the user group.')

export type UserGroupPendingChanges = typeof UserGroupPendingChangesSchema.infer

export const UGReplicationGroupIdListSchema = type(StringSchema).array()

export type UGReplicationGroupIdList = typeof UGReplicationGroupIdListSchema.infer

export const UserGroupSchema = type({
  'UserGroupId?': type(StringSchema).and(type('unknown').describe('The ID of the user group.')),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      'Indicates user group status. Can be "creating", "active", "modifying", "deleting".',
    ),
  ),
  'Engine?': type(EngineTypeSchema).and(
    type('unknown').describe('The current supported value is Redis. '),
  ),
  'UserIds?': type(UserIdListSchema).and(
    type('unknown').describe('The list of user IDs that belong to the user group.'),
  ),
  'MinimumEngineVersion?': type(StringSchema).and(
    type('unknown').describe('The minimum engine version required, which is Redis 6.0'),
  ),
  'PendingChanges?': type(UserGroupPendingChangesSchema).and(
    type('unknown').describe('A list of updates being applied to the user group.'),
  ),
  'ReplicationGroups?': type(UGReplicationGroupIdListSchema).and(
    type('unknown').describe('A list of replication groups that the user group can access.'),
  ),
  'ARN?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the user group.'),
  ),
})

export type UserGroup = typeof UserGroupSchema.infer

export const UserGroupAlreadyExistsFaultSchema = type('unknown')

export type UserGroupAlreadyExistsFault = typeof UserGroupAlreadyExistsFaultSchema.infer

export const DefaultUserRequiredSchema = type('unknown')

export type DefaultUserRequired = typeof DefaultUserRequiredSchema.infer

export const UserGroupQuotaExceededFaultSchema = type('unknown')

export type UserGroupQuotaExceededFault = typeof UserGroupQuotaExceededFaultSchema.infer

export const DecreaseNodeGroupsInGlobalReplicationGroupResultSchema = type({
  'GlobalReplicationGroup?': GlobalReplicationGroupSchema,
})

export type DecreaseNodeGroupsInGlobalReplicationGroupResult =
  typeof DecreaseNodeGroupsInGlobalReplicationGroupResultSchema.infer

export const DecreaseReplicaCountResultSchema = type({
  'ReplicationGroup?': ReplicationGroupSchema,
})

export type DecreaseReplicaCountResult = typeof DecreaseReplicaCountResultSchema.infer

export const PreferredAvailabilityZoneListSchema = type(type(StringSchema).and('unknown')).array()

export type PreferredAvailabilityZoneList = typeof PreferredAvailabilityZoneListSchema.infer

export const PreferredOutpostArnListSchema = type(type(StringSchema).and('unknown')).array()

export type PreferredOutpostArnList = typeof PreferredOutpostArnListSchema.infer

export const ConfigureShardSchema = type({
  NodeGroupId: type(AllowedNodeGroupIdSchema).and(
    type('unknown').describe(
      "The 4-digit id for the node group you are configuring. For Redis (cluster mode disabled) replication groups, the node group id is always 0001. To find a Redis (cluster mode enabled)'s node group's (shard's) id, see <a href=\"https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/shard-find-id.html\">Finding a Shard's Id</a>.",
    ),
  ),
  NewReplicaCount: type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The number of replicas you want in this node group at the end of this operation. The maximum value for <code>NewReplicaCount</code> is 5. The minimum value depends upon the type of Redis replication group you are working with.</p> <p>The minimum number of replicas in a shard or replication group is:</p> <ul> <li> <p>Redis (cluster mode disabled)</p> <ul> <li> <p>If Multi-AZ: 1</p> </li> <li> <p>If Multi-AZ: 0</p> </li> </ul> </li> <li> <p>Redis (cluster mode enabled): 0 (though you will not be able to failover to a replica if your primary node fails)</p> </li> </ul>',
    ),
  ),
  'PreferredAvailabilityZones?': type(PreferredAvailabilityZoneListSchema).and(
    type('unknown').describe(
      "A list of <code>PreferredAvailabilityZone</code> strings that specify which availability zones the replication group's nodes are to be in. The nummber of <code>PreferredAvailabilityZone</code> values must equal the value of <code>NewReplicaCount</code> plus 1 to account for the primary node. If this member of <code>ReplicaConfiguration</code> is omitted, ElastiCache for Redis selects the availability zone for each of the replicas.",
    ),
  ),
  'PreferredOutpostArns?': type(PreferredOutpostArnListSchema).and(
    type('unknown').describe('The outpost ARNs in which the cache cluster is created.'),
  ),
}).describe(
  'Node group (shard) configuration options when adding or removing replicas. Each node group (shard) configuration has the following members: NodeGroupId, NewReplicaCount, and PreferredAvailabilityZones. ',
)

export type ConfigureShard = typeof ConfigureShardSchema.infer

export const NoOperationFaultSchema = type('unknown')

export type NoOperationFault = typeof NoOperationFaultSchema.infer

export const DeleteCacheClusterResultSchema = type({ 'CacheCluster?': CacheClusterSchema })

export type DeleteCacheClusterResult = typeof DeleteCacheClusterResultSchema.infer

export const CacheSubnetGroupInUseSchema = type('unknown')

export type CacheSubnetGroupInUse = typeof CacheSubnetGroupInUseSchema.infer

export const DeleteGlobalReplicationGroupResultSchema = type({
  'GlobalReplicationGroup?': GlobalReplicationGroupSchema,
})

export type DeleteGlobalReplicationGroupResult =
  typeof DeleteGlobalReplicationGroupResultSchema.infer

export const DeleteReplicationGroupResultSchema = type({
  'ReplicationGroup?': ReplicationGroupSchema,
})

export type DeleteReplicationGroupResult = typeof DeleteReplicationGroupResultSchema.infer

export const DeleteSnapshotResultSchema = type({ 'Snapshot?': SnapshotSchema })

export type DeleteSnapshotResult = typeof DeleteSnapshotResultSchema.infer

export const InvalidUserStateFaultSchema = type('unknown')

export type InvalidUserStateFault = typeof InvalidUserStateFaultSchema.infer

export const DefaultUserAssociatedToUserGroupFaultSchema = type('unknown')

export type DefaultUserAssociatedToUserGroupFault =
  typeof DefaultUserAssociatedToUserGroupFaultSchema.infer

export const CacheClusterListSchema = type(type(CacheClusterSchema).and('unknown')).array()

export type CacheClusterList = typeof CacheClusterListSchema.infer

export const CacheClusterMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe('Provides an identifier to allow retrieval of paginated results.'),
  ),
  'CacheClusters?': type(CacheClusterListSchema).and(
    type('unknown').describe(
      'A list of clusters. Each item in the list contains detailed information about one cluster.',
    ),
  ),
}).describe('Represents the output of a <code>DescribeCacheClusters</code> operation.')

export type CacheClusterMessage = typeof CacheClusterMessageSchema.infer

export const CacheEngineVersionSchema = type({
  'Engine?': type(StringSchema).and(type('unknown').describe('The name of the cache engine.')),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe('The version number of the cache engine.'),
  ),
  'CacheParameterGroupFamily?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the cache parameter group family associated with this cache engine.</p> <p>Valid values are: <code>memcached1.4</code> | <code>memcached1.5</code> | <code>memcached1.6</code> | <code>redis2.6</code> | <code>redis2.8</code> | <code>redis3.2</code> | <code>redis4.0</code> | <code>redis5.0</code> | <code>redis6.x</code> | <code>redis7</code> </p>',
    ),
  ),
  'CacheEngineDescription?': type(StringSchema).and(
    type('unknown').describe('The description of the cache engine.'),
  ),
  'CacheEngineVersionDescription?': type(StringSchema).and(
    type('unknown').describe('The description of the cache engine version.'),
  ),
}).describe('Provides all of the details about a particular cache engine version.')

export type CacheEngineVersion = typeof CacheEngineVersionSchema.infer

export const CacheEngineVersionListSchema = type(
  type(CacheEngineVersionSchema).and('unknown'),
).array()

export type CacheEngineVersionList = typeof CacheEngineVersionListSchema.infer

export const CacheEngineVersionMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe('Provides an identifier to allow retrieval of paginated results.'),
  ),
  'CacheEngineVersions?': type(CacheEngineVersionListSchema).and(
    type('unknown').describe(
      'A list of cache engine version details. Each element in the list contains detailed information about one cache engine version.',
    ),
  ),
}).describe('Represents the output of a <a>DescribeCacheEngineVersions</a> operation.')

export type CacheEngineVersionMessage = typeof CacheEngineVersionMessageSchema.infer

export const CacheParameterGroupListSchema = type(
  type(CacheParameterGroupSchema).and('unknown'),
).array()

export type CacheParameterGroupList = typeof CacheParameterGroupListSchema.infer

export const CacheParameterGroupsMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe('Provides an identifier to allow retrieval of paginated results.'),
  ),
  'CacheParameterGroups?': type(CacheParameterGroupListSchema).and(
    type('unknown').describe(
      'A list of cache parameter groups. Each element in the list contains detailed information about one cache parameter group.',
    ),
  ),
}).describe('Represents the output of a <code>DescribeCacheParameterGroups</code> operation.')

export type CacheParameterGroupsMessage = typeof CacheParameterGroupsMessageSchema.infer

export const ChangeTypeSchema = type("'immediate' | 'requires-reboot'")

export type ChangeType = typeof ChangeTypeSchema.infer

export const ParameterSchema = type({
  'ParameterName?': type(StringSchema).and(type('unknown').describe('The name of the parameter.')),
  'ParameterValue?': type(StringSchema).and(
    type('unknown').describe('The value of the parameter.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('A description of the parameter.'),
  ),
  'Source?': type(StringSchema).and(type('unknown').describe('The source of the parameter.')),
  'DataType?': type(StringSchema).and(
    type('unknown').describe('The valid data type for the parameter.'),
  ),
  'AllowedValues?': type(StringSchema).and(
    type('unknown').describe('The valid range of values for the parameter.'),
  ),
  'IsModifiable?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed.',
    ),
  ),
  'MinimumEngineVersion?': type(StringSchema).and(
    type('unknown').describe('The earliest cache engine version to which the parameter can apply.'),
  ),
  'ChangeType?': type(ChangeTypeSchema).and(
    type('unknown').describe(
      'Indicates whether a change to the parameter is applied immediately or requires a reboot for the change to be applied. You can force a reboot or wait until the next maintenance window\'s reboot. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.Rebooting.html">Rebooting a Cluster</a>.',
    ),
  ),
}).describe('Describes an individual setting that controls some aspect of ElastiCache behavior.')

export type Parameter = typeof ParameterSchema.infer

export const ParametersListSchema = type(type(ParameterSchema).and('unknown')).array()

export type ParametersList = typeof ParametersListSchema.infer

export const CacheNodeTypeSpecificValueSchema = type({
  'CacheNodeType?': type(StringSchema).and(
    type('unknown').describe('The cache node type for which this value applies.'),
  ),
  'Value?': type(StringSchema).and(type('unknown').describe('The value for the cache node type.')),
}).describe('A value that applies only to a certain cache node type.')

export type CacheNodeTypeSpecificValue = typeof CacheNodeTypeSpecificValueSchema.infer

export const CacheNodeTypeSpecificValueListSchema = type(
  type(CacheNodeTypeSpecificValueSchema).and('unknown'),
).array()

export type CacheNodeTypeSpecificValueList = typeof CacheNodeTypeSpecificValueListSchema.infer

export const CacheNodeTypeSpecificParameterSchema = type({
  'ParameterName?': type(StringSchema).and(type('unknown').describe('The name of the parameter.')),
  'Description?': type(StringSchema).and(
    type('unknown').describe('A description of the parameter.'),
  ),
  'Source?': type(StringSchema).and(type('unknown').describe('The source of the parameter value.')),
  'DataType?': type(StringSchema).and(
    type('unknown').describe('The valid data type for the parameter.'),
  ),
  'AllowedValues?': type(StringSchema).and(
    type('unknown').describe('The valid range of values for the parameter.'),
  ),
  'IsModifiable?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed.',
    ),
  ),
  'MinimumEngineVersion?': type(StringSchema).and(
    type('unknown').describe('The earliest cache engine version to which the parameter can apply.'),
  ),
  'CacheNodeTypeSpecificValues?': type(CacheNodeTypeSpecificValueListSchema).and(
    type('unknown').describe(
      'A list of cache node types and their corresponding values for this parameter.',
    ),
  ),
  'ChangeType?': type(ChangeTypeSchema).and(
    type('unknown').describe(
      'Indicates whether a change to the parameter is applied immediately or requires a reboot for the change to be applied. You can force a reboot or wait until the next maintenance window\'s reboot. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.Rebooting.html">Rebooting a Cluster</a>.',
    ),
  ),
}).describe(
  'A parameter that has a different value for each cache node type it is applied to. For example, in a Redis cluster, a <code>cache.m1.large</code> cache node type would have a larger <code>maxmemory</code> value than a <code>cache.m1.small</code> type.',
)

export type CacheNodeTypeSpecificParameter = typeof CacheNodeTypeSpecificParameterSchema.infer

export const CacheNodeTypeSpecificParametersListSchema = type(
  type(CacheNodeTypeSpecificParameterSchema).and('unknown'),
).array()

export type CacheNodeTypeSpecificParametersList =
  typeof CacheNodeTypeSpecificParametersListSchema.infer

export const CacheParameterGroupDetailsSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe('Provides an identifier to allow retrieval of paginated results.'),
  ),
  'Parameters?': type(ParametersListSchema).and(
    type('unknown').describe('A list of <a>Parameter</a> instances.'),
  ),
  'CacheNodeTypeSpecificParameters?': type(CacheNodeTypeSpecificParametersListSchema).and(
    type('unknown').describe(
      'A list of parameters specific to a particular cache node type. Each element in the list contains detailed information about one parameter.',
    ),
  ),
}).describe('Represents the output of a <code>DescribeCacheParameters</code> operation.')

export type CacheParameterGroupDetails = typeof CacheParameterGroupDetailsSchema.infer

export const CacheSecurityGroupsSchema = type(type(CacheSecurityGroupSchema).and('unknown')).array()

export type CacheSecurityGroups = typeof CacheSecurityGroupsSchema.infer

export const CacheSecurityGroupMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe('Provides an identifier to allow retrieval of paginated results.'),
  ),
  'CacheSecurityGroups?': type(CacheSecurityGroupsSchema).and(
    type('unknown').describe(
      'A list of cache security groups. Each element in the list contains detailed information about one group.',
    ),
  ),
}).describe('Represents the output of a <code>DescribeCacheSecurityGroups</code> operation.')

export type CacheSecurityGroupMessage = typeof CacheSecurityGroupMessageSchema.infer

export const CacheSubnetGroupsSchema = type(type(CacheSubnetGroupSchema).and('unknown')).array()

export type CacheSubnetGroups = typeof CacheSubnetGroupsSchema.infer

export const CacheSubnetGroupMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe('Provides an identifier to allow retrieval of paginated results.'),
  ),
  'CacheSubnetGroups?': type(CacheSubnetGroupsSchema).and(
    type('unknown').describe(
      'A list of cache subnet groups. Each element in the list contains detailed information about one group.',
    ),
  ),
}).describe('Represents the output of a <code>DescribeCacheSubnetGroups</code> operation.')

export type CacheSubnetGroupMessage = typeof CacheSubnetGroupMessageSchema.infer

export const EngineDefaultsSchema = type({
  'CacheParameterGroupFamily?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the name of the cache parameter group family to which the engine default parameters apply.</p> <p>Valid values are: <code>memcached1.4</code> | <code>memcached1.5</code> | <code>memcached1.6</code> | <code>redis2.6</code> | <code>redis2.8</code> | <code>redis3.2</code> | <code>redis4.0</code> | <code>redis5.0</code> | <code>redis6.0</code> | <code>redis6.x</code> | <code>redis7</code> </p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe('Provides an identifier to allow retrieval of paginated results.'),
  ),
  'Parameters?': type(ParametersListSchema).and(
    type('unknown').describe('Contains a list of engine default parameters.'),
  ),
  'CacheNodeTypeSpecificParameters?': type(CacheNodeTypeSpecificParametersListSchema).and(
    type('unknown').describe(
      'A list of parameters specific to a particular cache node type. Each element in the list contains detailed information about one parameter.',
    ),
  ),
}).describe('Represents the output of a <code>DescribeEngineDefaultParameters</code> operation.')

export type EngineDefaults = typeof EngineDefaultsSchema.infer

export const DescribeEngineDefaultParametersResultSchema = type({
  'EngineDefaults?': EngineDefaultsSchema,
})

export type DescribeEngineDefaultParametersResult =
  typeof DescribeEngineDefaultParametersResultSchema.infer

export const SourceTypeSchema = type(
  "'cache-cluster' | 'cache-parameter-group' | 'cache-security-group' | 'cache-subnet-group' | 'replication-group' | 'user' | 'user-group'",
)

export type SourceType = typeof SourceTypeSchema.infer

export const EventSchema = type({
  'SourceIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier for the source of the event. For example, if the event occurred at the cluster level, the identifier would be the name of the cluster.',
    ),
  ),
  'SourceType?': type(SourceTypeSchema).and(
    type('unknown').describe(
      'Specifies the origin of this event - a cluster, a parameter group, a security group, etc.',
    ),
  ),
  'Message?': type(StringSchema).and(type('unknown').describe('The text of the event.')),
  'Date?': type(TStampSchema).and(
    type('unknown').describe('The date and time when the event occurred.'),
  ),
}).describe(
  'Represents a single occurrence of something interesting within the system. Some examples of events are creating a cluster, adding or removing a cache node, or rebooting a node.',
)

export type Event = typeof EventSchema.infer

export const EventListSchema = type(type(EventSchema).and('unknown')).array()

export type EventList = typeof EventListSchema.infer

export const EventsMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe('Provides an identifier to allow retrieval of paginated results.'),
  ),
  'Events?': type(EventListSchema).and(
    type('unknown').describe(
      'A list of events. Each element in the list contains detailed information about one event.',
    ),
  ),
}).describe('Represents the output of a <code>DescribeEvents</code> operation.')

export type EventsMessage = typeof EventsMessageSchema.infer

export const GlobalReplicationGroupListSchema = type(
  type(GlobalReplicationGroupSchema).and('unknown'),
).array()

export type GlobalReplicationGroupList = typeof GlobalReplicationGroupListSchema.infer

export const DescribeGlobalReplicationGroupsResultSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by MaxRecords. &gt;',
    ),
  ),
  'GlobalReplicationGroups?': type(GlobalReplicationGroupListSchema).and(
    type('unknown').describe(
      'Indicates the slot configuration and global identifier for each slice group.',
    ),
  ),
})

export type DescribeGlobalReplicationGroupsResult =
  typeof DescribeGlobalReplicationGroupsResultSchema.infer

export const ReplicationGroupListSchema = type(type(ReplicationGroupSchema).and('unknown')).array()

export type ReplicationGroupList = typeof ReplicationGroupListSchema.infer

export const ReplicationGroupMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe('Provides an identifier to allow retrieval of paginated results.'),
  ),
  'ReplicationGroups?': type(ReplicationGroupListSchema).and(
    type('unknown').describe(
      'A list of replication groups. Each item in the list contains detailed information about one replication group.',
    ),
  ),
}).describe('Represents the output of a <code>DescribeReplicationGroups</code> operation.')

export type ReplicationGroupMessage = typeof ReplicationGroupMessageSchema.infer

export const RecurringChargeSchema = type({
  'RecurringChargeAmount?': type(DoubleSchema).and(
    type('unknown').describe('The monetary amount of the recurring charge.'),
  ),
  'RecurringChargeFrequency?': type(StringSchema).and(
    type('unknown').describe('The frequency of the recurring charge.'),
  ),
}).describe(
  'Contains the specific price and frequency of a recurring charges for a reserved cache node, or for a reserved cache node offering.',
)

export type RecurringCharge = typeof RecurringChargeSchema.infer

export const RecurringChargeListSchema = type(type(RecurringChargeSchema).and('unknown')).array()

export type RecurringChargeList = typeof RecurringChargeListSchema.infer

export const ReservedCacheNodeSchema = type({
  'ReservedCacheNodeId?': type(StringSchema).and(
    type('unknown').describe('The unique identifier for the reservation.'),
  ),
  'ReservedCacheNodesOfferingId?': type(StringSchema).and(
    type('unknown').describe('The offering identifier.'),
  ),
  'CacheNodeType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The cache node type for the reserved cache nodes.</p> <p>The following node types are supported by ElastiCache. Generally speaking, the current generation types provide more memory and computational power at lower cost when compared to their equivalent previous generation counterparts.</p> <ul> <li> <p>General purpose:</p> <ul> <li> <p>Current generation: </p> <p> <b>M6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward): <code>cache.m6g.large</code>, <code>cache.m6g.xlarge</code>, <code>cache.m6g.2xlarge</code>, <code>cache.m6g.4xlarge</code>, <code>cache.m6g.8xlarge</code>, <code>cache.m6g.12xlarge</code>, <code>cache.m6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>M5 node types:</b> <code>cache.m5.large</code>, <code>cache.m5.xlarge</code>, <code>cache.m5.2xlarge</code>, <code>cache.m5.4xlarge</code>, <code>cache.m5.12xlarge</code>, <code>cache.m5.24xlarge</code> </p> <p> <b>M4 node types:</b> <code>cache.m4.large</code>, <code>cache.m4.xlarge</code>, <code>cache.m4.2xlarge</code>, <code>cache.m4.4xlarge</code>, <code>cache.m4.10xlarge</code> </p> <p> <b>T4g node types</b> (available only for Redis engine version 5.0.6 onward and Memcached engine version 1.5.16 onward): <code>cache.t4g.micro</code>, <code>cache.t4g.small</code>, <code>cache.t4g.medium</code> </p> <p> <b>T3 node types:</b> <code>cache.t3.micro</code>, <code>cache.t3.small</code>, <code>cache.t3.medium</code> </p> <p> <b>T2 node types:</b> <code>cache.t2.micro</code>, <code>cache.t2.small</code>, <code>cache.t2.medium</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>T1 node types:</b> <code>cache.t1.micro</code> </p> <p> <b>M1 node types:</b> <code>cache.m1.small</code>, <code>cache.m1.medium</code>, <code>cache.m1.large</code>, <code>cache.m1.xlarge</code> </p> <p> <b>M3 node types:</b> <code>cache.m3.medium</code>, <code>cache.m3.large</code>, <code>cache.m3.xlarge</code>, <code>cache.m3.2xlarge</code> </p> </li> </ul> </li> <li> <p>Compute optimized:</p> <ul> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>C1 node types:</b> <code>cache.c1.xlarge</code> </p> </li> </ul> </li> <li> <p>Memory optimized:</p> <ul> <li> <p>Current generation: </p> <p> <b>R6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward).</p> <p> <code>cache.r6g.large</code>, <code>cache.r6g.xlarge</code>, <code>cache.r6g.2xlarge</code>, <code>cache.r6g.4xlarge</code>, <code>cache.r6g.8xlarge</code>, <code>cache.r6g.12xlarge</code>, <code>cache.r6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>R5 node types:</b> <code>cache.r5.large</code>, <code>cache.r5.xlarge</code>, <code>cache.r5.2xlarge</code>, <code>cache.r5.4xlarge</code>, <code>cache.r5.12xlarge</code>, <code>cache.r5.24xlarge</code> </p> <p> <b>R4 node types:</b> <code>cache.r4.large</code>, <code>cache.r4.xlarge</code>, <code>cache.r4.2xlarge</code>, <code>cache.r4.4xlarge</code>, <code>cache.r4.8xlarge</code>, <code>cache.r4.16xlarge</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>M2 node types:</b> <code>cache.m2.xlarge</code>, <code>cache.m2.2xlarge</code>, <code>cache.m2.4xlarge</code> </p> <p> <b>R3 node types:</b> <code>cache.r3.large</code>, <code>cache.r3.xlarge</code>, <code>cache.r3.2xlarge</code>, <code>cache.r3.4xlarge</code>, <code>cache.r3.8xlarge</code> </p> </li> </ul> </li> </ul> <p> <b>Additional node type info</b> </p> <ul> <li> <p>All current generation instance types are created in Amazon VPC by default.</p> </li> <li> <p>Redis append-only files (AOF) are not supported for T1 or T2 instances.</p> </li> <li> <p>Redis Multi-AZ with automatic failover is not supported on T1 instances.</p> </li> <li> <p>Redis configuration variables <code>appendonly</code> and <code>appendfsync</code> are not supported on Redis version 2.8.22 and later.</p> </li> </ul>',
    ),
  ),
  'StartTime?': type(TStampSchema).and(
    type('unknown').describe('The time the reservation started.'),
  ),
  'Duration?': type(IntegerSchema).and(
    type('unknown').describe('The duration of the reservation in seconds.'),
  ),
  'FixedPrice?': type(DoubleSchema).and(
    type('unknown').describe('The fixed price charged for this reserved cache node.'),
  ),
  'UsagePrice?': type(DoubleSchema).and(
    type('unknown').describe('The hourly price charged for this reserved cache node.'),
  ),
  'CacheNodeCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of cache nodes that have been reserved.'),
  ),
  'ProductDescription?': type(StringSchema).and(
    type('unknown').describe('The description of the reserved cache node.'),
  ),
  'OfferingType?': type(StringSchema).and(
    type('unknown').describe('The offering type of this reserved cache node.'),
  ),
  'State?': type(StringSchema).and(
    type('unknown').describe('The state of the reserved cache node.'),
  ),
  'RecurringCharges?': type(RecurringChargeListSchema).and(
    type('unknown').describe('The recurring price charged to run this reserved cache node.'),
  ),
  'ReservationARN?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the reserved cache node.</p> <p>Example: <code>arn:aws:elasticache:us-east-1:123456789012:reserved-instance:ri-2017-03-27-08-33-25-582</code> </p>',
    ),
  ),
}).describe('Represents the output of a <code>PurchaseReservedCacheNodesOffering</code> operation.')

export type ReservedCacheNode = typeof ReservedCacheNodeSchema.infer

export const ReservedCacheNodeListSchema = type(
  type(ReservedCacheNodeSchema).and('unknown'),
).array()

export type ReservedCacheNodeList = typeof ReservedCacheNodeListSchema.infer

export const ReservedCacheNodeMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe('Provides an identifier to allow retrieval of paginated results.'),
  ),
  'ReservedCacheNodes?': type(ReservedCacheNodeListSchema).and(
    type('unknown').describe(
      'A list of reserved cache nodes. Each element in the list contains detailed information about one node.',
    ),
  ),
}).describe('Represents the output of a <code>DescribeReservedCacheNodes</code> operation.')

export type ReservedCacheNodeMessage = typeof ReservedCacheNodeMessageSchema.infer

export const ReservedCacheNodesOfferingSchema = type({
  'ReservedCacheNodesOfferingId?': type(StringSchema).and(
    type('unknown').describe('A unique identifier for the reserved cache node offering.'),
  ),
  'CacheNodeType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The cache node type for the reserved cache node.</p> <p>The following node types are supported by ElastiCache. Generally speaking, the current generation types provide more memory and computational power at lower cost when compared to their equivalent previous generation counterparts.</p> <ul> <li> <p>General purpose:</p> <ul> <li> <p>Current generation: </p> <p> <b>M6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward): <code>cache.m6g.large</code>, <code>cache.m6g.xlarge</code>, <code>cache.m6g.2xlarge</code>, <code>cache.m6g.4xlarge</code>, <code>cache.m6g.8xlarge</code>, <code>cache.m6g.12xlarge</code>, <code>cache.m6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>M5 node types:</b> <code>cache.m5.large</code>, <code>cache.m5.xlarge</code>, <code>cache.m5.2xlarge</code>, <code>cache.m5.4xlarge</code>, <code>cache.m5.12xlarge</code>, <code>cache.m5.24xlarge</code> </p> <p> <b>M4 node types:</b> <code>cache.m4.large</code>, <code>cache.m4.xlarge</code>, <code>cache.m4.2xlarge</code>, <code>cache.m4.4xlarge</code>, <code>cache.m4.10xlarge</code> </p> <p> <b>T4g node types</b> (available only for Redis engine version 5.0.6 onward and Memcached engine version 1.5.16 onward): <code>cache.t4g.micro</code>, <code>cache.t4g.small</code>, <code>cache.t4g.medium</code> </p> <p> <b>T3 node types:</b> <code>cache.t3.micro</code>, <code>cache.t3.small</code>, <code>cache.t3.medium</code> </p> <p> <b>T2 node types:</b> <code>cache.t2.micro</code>, <code>cache.t2.small</code>, <code>cache.t2.medium</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>T1 node types:</b> <code>cache.t1.micro</code> </p> <p> <b>M1 node types:</b> <code>cache.m1.small</code>, <code>cache.m1.medium</code>, <code>cache.m1.large</code>, <code>cache.m1.xlarge</code> </p> <p> <b>M3 node types:</b> <code>cache.m3.medium</code>, <code>cache.m3.large</code>, <code>cache.m3.xlarge</code>, <code>cache.m3.2xlarge</code> </p> </li> </ul> </li> <li> <p>Compute optimized:</p> <ul> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>C1 node types:</b> <code>cache.c1.xlarge</code> </p> </li> </ul> </li> <li> <p>Memory optimized:</p> <ul> <li> <p>Current generation: </p> <p> <b>R6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward).</p> <p> <code>cache.r6g.large</code>, <code>cache.r6g.xlarge</code>, <code>cache.r6g.2xlarge</code>, <code>cache.r6g.4xlarge</code>, <code>cache.r6g.8xlarge</code>, <code>cache.r6g.12xlarge</code>, <code>cache.r6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>R5 node types:</b> <code>cache.r5.large</code>, <code>cache.r5.xlarge</code>, <code>cache.r5.2xlarge</code>, <code>cache.r5.4xlarge</code>, <code>cache.r5.12xlarge</code>, <code>cache.r5.24xlarge</code> </p> <p> <b>R4 node types:</b> <code>cache.r4.large</code>, <code>cache.r4.xlarge</code>, <code>cache.r4.2xlarge</code>, <code>cache.r4.4xlarge</code>, <code>cache.r4.8xlarge</code>, <code>cache.r4.16xlarge</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>M2 node types:</b> <code>cache.m2.xlarge</code>, <code>cache.m2.2xlarge</code>, <code>cache.m2.4xlarge</code> </p> <p> <b>R3 node types:</b> <code>cache.r3.large</code>, <code>cache.r3.xlarge</code>, <code>cache.r3.2xlarge</code>, <code>cache.r3.4xlarge</code>, <code>cache.r3.8xlarge</code> </p> </li> </ul> </li> </ul> <p> <b>Additional node type info</b> </p> <ul> <li> <p>All current generation instance types are created in Amazon VPC by default.</p> </li> <li> <p>Redis append-only files (AOF) are not supported for T1 or T2 instances.</p> </li> <li> <p>Redis Multi-AZ with automatic failover is not supported on T1 instances.</p> </li> <li> <p>Redis configuration variables <code>appendonly</code> and <code>appendfsync</code> are not supported on Redis version 2.8.22 and later.</p> </li> </ul>',
    ),
  ),
  'Duration?': type(IntegerSchema).and(
    type('unknown').describe('The duration of the offering. in seconds.'),
  ),
  'FixedPrice?': type(DoubleSchema).and(
    type('unknown').describe('The fixed price charged for this offering.'),
  ),
  'UsagePrice?': type(DoubleSchema).and(
    type('unknown').describe('The hourly price charged for this offering.'),
  ),
  'ProductDescription?': type(StringSchema).and(
    type('unknown').describe('The cache engine used by the offering.'),
  ),
  'OfferingType?': type(StringSchema).and(type('unknown').describe('The offering type.')),
  'RecurringCharges?': type(RecurringChargeListSchema).and(
    type('unknown').describe('The recurring price charged to run this reserved cache node.'),
  ),
}).describe('Describes all of the attributes of a reserved cache node offering.')

export type ReservedCacheNodesOffering = typeof ReservedCacheNodesOfferingSchema.infer

export const ReservedCacheNodesOfferingListSchema = type(
  type(ReservedCacheNodesOfferingSchema).and('unknown'),
).array()

export type ReservedCacheNodesOfferingList = typeof ReservedCacheNodesOfferingListSchema.infer

export const ReservedCacheNodesOfferingMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe('Provides an identifier to allow retrieval of paginated results.'),
  ),
  'ReservedCacheNodesOfferings?': type(ReservedCacheNodesOfferingListSchema).and(
    type('unknown').describe(
      'A list of reserved cache node offerings. Each element in the list contains detailed information about one offering.',
    ),
  ),
}).describe(
  'Represents the output of a <code>DescribeReservedCacheNodesOfferings</code> operation.',
)

export type ReservedCacheNodesOfferingMessage = typeof ReservedCacheNodesOfferingMessageSchema.infer

export const ReservedCacheNodesOfferingNotFoundFaultSchema = type('unknown')

export type ReservedCacheNodesOfferingNotFoundFault =
  typeof ReservedCacheNodesOfferingNotFoundFaultSchema.infer

export const ServiceUpdateSeveritySchema = type("'critical' | 'important' | 'medium' | 'low'")

export type ServiceUpdateSeverity = typeof ServiceUpdateSeveritySchema.infer

export const ServiceUpdateStatusSchema = type("'available' | 'cancelled' | 'expired'")

export type ServiceUpdateStatus = typeof ServiceUpdateStatusSchema.infer

export const ServiceUpdateTypeSchema = type("'security-update'")

export type ServiceUpdateType = typeof ServiceUpdateTypeSchema.infer

export const ServiceUpdateSchema = type({
  'ServiceUpdateName?': type(StringSchema).and(
    type('unknown').describe('The unique ID of the service update'),
  ),
  'ServiceUpdateReleaseDate?': type(TStampSchema).and(
    type('unknown').describe('The date when the service update is initially available'),
  ),
  'ServiceUpdateEndDate?': type(TStampSchema).and(
    type('unknown').describe('The date after which the service update is no longer available'),
  ),
  'ServiceUpdateSeverity?': type(ServiceUpdateSeveritySchema).and(
    type('unknown').describe('The severity of the service update'),
  ),
  'ServiceUpdateRecommendedApplyByDate?': type(TStampSchema).and(
    type('unknown').describe(
      'The recommendend date to apply the service update in order to ensure compliance. For information on compliance, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/elasticache-compliance.html#elasticache-compliance-self-service">Self-Service Security Updates for Compliance</a>.',
    ),
  ),
  'ServiceUpdateStatus?': type(ServiceUpdateStatusSchema).and(
    type('unknown').describe('The status of the service update'),
  ),
  'ServiceUpdateDescription?': type(StringSchema).and(
    type('unknown').describe('Provides details of the service update'),
  ),
  'ServiceUpdateType?': type(ServiceUpdateTypeSchema).and(
    type('unknown').describe('Reflects the nature of the service update'),
  ),
  'Engine?': type(StringSchema).and(
    type('unknown').describe(
      'The Elasticache engine to which the update applies. Either Redis or Memcached',
    ),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The Elasticache engine version to which the update applies. Either Redis or Memcached engine version',
    ),
  ),
  'AutoUpdateAfterRecommendedApplyByDate?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Indicates whether the service update will be automatically applied once the recommended apply-by date has expired. ',
    ),
  ),
  'EstimatedUpdateTime?': type(StringSchema).and(
    type('unknown').describe('The estimated length of time the service update will take'),
  ),
}).describe('An update that you can apply to your Redis clusters.')

export type ServiceUpdate = typeof ServiceUpdateSchema.infer

export const ServiceUpdateListSchema = type(type(ServiceUpdateSchema).and('unknown')).array()

export type ServiceUpdateList = typeof ServiceUpdateListSchema.infer

export const ServiceUpdatesMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
  'ServiceUpdates?': type(ServiceUpdateListSchema).and(
    type('unknown').describe('A list of service updates'),
  ),
})

export type ServiceUpdatesMessage = typeof ServiceUpdatesMessageSchema.infer

export const SnapshotListSchema = type(type(SnapshotSchema).and('unknown')).array()

export type SnapshotList = typeof SnapshotListSchema.infer

export const DescribeSnapshotsListMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
  'Snapshots?': type(SnapshotListSchema).and(
    type('unknown').describe(
      'A list of snapshots. Each item in the list contains detailed information about one snapshot.',
    ),
  ),
}).describe('Represents the output of a <code>DescribeSnapshots</code> operation.')

export type DescribeSnapshotsListMessage = typeof DescribeSnapshotsListMessageSchema.infer

export const SlaMetSchema = type("'yes' | 'no' | 'n/a'")

export type SlaMet = typeof SlaMetSchema.infer

export const NodeUpdateStatusSchema = type(
  "'not-applied' | 'waiting-to-start' | 'in-progress' | 'stopping' | 'stopped' | 'complete'",
)

export type NodeUpdateStatus = typeof NodeUpdateStatusSchema.infer

export const NodeUpdateInitiatedBySchema = type("'system' | 'customer'")

export type NodeUpdateInitiatedBy = typeof NodeUpdateInitiatedBySchema.infer

export const NodeGroupMemberUpdateStatusSchema = type({
  'CacheClusterId?': type(StringSchema).and(type('unknown').describe('The cache cluster ID')),
  'CacheNodeId?': type(StringSchema).and(
    type('unknown').describe('The node ID of the cache cluster'),
  ),
  'NodeUpdateStatus?': type(NodeUpdateStatusSchema).and(
    type('unknown').describe('The update status of the node'),
  ),
  'NodeDeletionDate?': type(TStampSchema).and(
    type('unknown').describe('The deletion date of the node'),
  ),
  'NodeUpdateStartDate?': type(TStampSchema).and(
    type('unknown').describe('The start date of the update for a node'),
  ),
  'NodeUpdateEndDate?': type(TStampSchema).and(
    type('unknown').describe('The end date of the update for a node'),
  ),
  'NodeUpdateInitiatedBy?': type(NodeUpdateInitiatedBySchema).and(
    type('unknown').describe(
      'Reflects whether the update was initiated by the customer or automatically applied',
    ),
  ),
  'NodeUpdateInitiatedDate?': type(TStampSchema).and(
    type('unknown').describe('The date when the update is triggered'),
  ),
  'NodeUpdateStatusModifiedDate?': type(TStampSchema).and(
    type('unknown').describe('The date when the NodeUpdateStatus was last modified'),
  ),
}).describe('The status of the service update on the node group member ')

export type NodeGroupMemberUpdateStatus = typeof NodeGroupMemberUpdateStatusSchema.infer

export const NodeGroupMemberUpdateStatusListSchema = type(
  type(NodeGroupMemberUpdateStatusSchema).and('unknown'),
).array()

export type NodeGroupMemberUpdateStatusList = typeof NodeGroupMemberUpdateStatusListSchema.infer

export const NodeGroupUpdateStatusSchema = type({
  'NodeGroupId?': type(StringSchema).and(type('unknown').describe('The ID of the node group')),
  'NodeGroupMemberUpdateStatus?': type(NodeGroupMemberUpdateStatusListSchema).and(
    type('unknown').describe('The status of the service update on the node group member'),
  ),
}).describe('The status of the service update on the node group ')

export type NodeGroupUpdateStatus = typeof NodeGroupUpdateStatusSchema.infer

export const NodeGroupUpdateStatusListSchema = type(
  type(NodeGroupUpdateStatusSchema).and('unknown'),
).array()

export type NodeGroupUpdateStatusList = typeof NodeGroupUpdateStatusListSchema.infer

export const CacheNodeUpdateStatusSchema = type({
  'CacheNodeId?': type(StringSchema).and(
    type('unknown').describe('The node ID of the cache cluster'),
  ),
  'NodeUpdateStatus?': type(NodeUpdateStatusSchema).and(
    type('unknown').describe('The update status of the node'),
  ),
  'NodeDeletionDate?': type(TStampSchema).and(
    type('unknown').describe('The deletion date of the node'),
  ),
  'NodeUpdateStartDate?': type(TStampSchema).and(
    type('unknown').describe('The start date of the update for a node'),
  ),
  'NodeUpdateEndDate?': type(TStampSchema).and(
    type('unknown').describe('The end date of the update for a node'),
  ),
  'NodeUpdateInitiatedBy?': type(NodeUpdateInitiatedBySchema).and(
    type('unknown').describe(
      'Reflects whether the update was initiated by the customer or automatically applied',
    ),
  ),
  'NodeUpdateInitiatedDate?': type(TStampSchema).and(
    type('unknown').describe('The date when the update is triggered'),
  ),
  'NodeUpdateStatusModifiedDate?': type(TStampSchema).and(
    type('unknown').describe('The date when the NodeUpdateStatus was last modified&gt;'),
  ),
}).describe('The status of the service update on the cache node')

export type CacheNodeUpdateStatus = typeof CacheNodeUpdateStatusSchema.infer

export const CacheNodeUpdateStatusListSchema = type(
  type(CacheNodeUpdateStatusSchema).and('unknown'),
).array()

export type CacheNodeUpdateStatusList = typeof CacheNodeUpdateStatusListSchema.infer

export const UpdateActionSchema = type({
  'ReplicationGroupId?': type(StringSchema).and(
    type('unknown').describe('The ID of the replication group'),
  ),
  'CacheClusterId?': type(StringSchema).and(
    type('unknown').describe('The ID of the cache cluster'),
  ),
  'ServiceUpdateName?': type(StringSchema).and(
    type('unknown').describe('The unique ID of the service update'),
  ),
  'ServiceUpdateReleaseDate?': type(TStampSchema).and(
    type('unknown').describe('The date the update is first available'),
  ),
  'ServiceUpdateSeverity?': type(ServiceUpdateSeveritySchema).and(
    type('unknown').describe('The severity of the service update'),
  ),
  'ServiceUpdateStatus?': type(ServiceUpdateStatusSchema).and(
    type('unknown').describe('The status of the service update'),
  ),
  'ServiceUpdateRecommendedApplyByDate?': type(TStampSchema).and(
    type('unknown').describe(
      'The recommended date to apply the service update to ensure compliance. For information on compliance, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/elasticache-compliance.html#elasticache-compliance-self-service">Self-Service Security Updates for Compliance</a>.',
    ),
  ),
  'ServiceUpdateType?': type(ServiceUpdateTypeSchema).and(
    type('unknown').describe('Reflects the nature of the service update '),
  ),
  'UpdateActionAvailableDate?': type(TStampSchema).and(
    type('unknown').describe(
      'The date that the service update is available to a replication group',
    ),
  ),
  'UpdateActionStatus?': type(UpdateActionStatusSchema).and(
    type('unknown').describe('The status of the update action'),
  ),
  'NodesUpdated?': type(StringSchema).and(
    type('unknown').describe('The progress of the service update on the replication group'),
  ),
  'UpdateActionStatusModifiedDate?': type(TStampSchema).and(
    type('unknown').describe('The date when the UpdateActionStatus was last modified'),
  ),
  'SlaMet?': type(SlaMetSchema).and(
    type('unknown').describe(
      'If yes, all nodes in the replication group have been updated by the recommended apply-by date. If no, at least one node in the replication group have not been updated by the recommended apply-by date. If N/A, the replication group was created after the recommended apply-by date.',
    ),
  ),
  'NodeGroupUpdateStatus?': type(NodeGroupUpdateStatusListSchema).and(
    type('unknown').describe('The status of the service update on the node group'),
  ),
  'CacheNodeUpdateStatus?': type(CacheNodeUpdateStatusListSchema).and(
    type('unknown').describe('The status of the service update on the cache node'),
  ),
  'EstimatedUpdateTime?': type(StringSchema).and(
    type('unknown').describe('The estimated length of time for the update to complete'),
  ),
  'Engine?': type(StringSchema).and(
    type('unknown').describe(
      'The Elasticache engine to which the update applies. Either Redis or Memcached',
    ),
  ),
}).describe('The status of the service update for a specific replication group')

export type UpdateAction = typeof UpdateActionSchema.infer

export const UpdateActionListSchema = type(type(UpdateActionSchema).and('unknown')).array()

export type UpdateActionList = typeof UpdateActionListSchema.infer

export const UpdateActionsMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
  'UpdateActions?': type(UpdateActionListSchema).and(
    type('unknown').describe('Returns a list of update actions'),
  ),
})

export type UpdateActionsMessage = typeof UpdateActionsMessageSchema.infer

export const UserGroupListSchema = type(UserGroupSchema).array()

export type UserGroupList = typeof UserGroupListSchema.infer

export const DescribeUserGroupsResultSchema = type({
  'UserGroups?': type(UserGroupListSchema).and(
    type('unknown').describe('Returns a list of user groups.'),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by MaxRecords. &gt;',
    ),
  ),
})

export type DescribeUserGroupsResult = typeof DescribeUserGroupsResultSchema.infer

export const UserListSchema = type(UserSchema).array()

export type UserList = typeof UserListSchema.infer

export const DescribeUsersResultSchema = type({
  'Users?': type(UserListSchema).and(type('unknown').describe('A list of users.')),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by MaxRecords. &gt;',
    ),
  ),
})

export type DescribeUsersResult = typeof DescribeUsersResultSchema.infer

export const FilterNameSchema = type('string').and(/.*\S.*/)

export type FilterName = typeof FilterNameSchema.infer

export const FilterValueSchema = type('string').and(/.*\S.*/)

export type FilterValue = typeof FilterValueSchema.infer

export const FilterValueListSchema = type(type(FilterValueSchema).array()).and(
  type('unknown[] >= 1'),
)

export type FilterValueList = typeof FilterValueListSchema.infer

export const FilterSchema = type({
  Name: type(FilterNameSchema).and(
    type('unknown').describe('The property being filtered. For example, UserId.'),
  ),
  Values: type(FilterValueListSchema).and(
    type('unknown').describe('The property values to filter on. For example, "user-123".'),
  ),
}).describe('Used to streamline results of a search based on the property being filtered.')

export type Filter = typeof FilterSchema.infer

export const DisassociateGlobalReplicationGroupResultSchema = type({
  'GlobalReplicationGroup?': GlobalReplicationGroupSchema,
})

export type DisassociateGlobalReplicationGroupResult =
  typeof DisassociateGlobalReplicationGroupResultSchema.infer

export const FailoverGlobalReplicationGroupResultSchema = type({
  'GlobalReplicationGroup?': GlobalReplicationGroupSchema,
})

export type FailoverGlobalReplicationGroupResult =
  typeof FailoverGlobalReplicationGroupResultSchema.infer

export const IncreaseNodeGroupsInGlobalReplicationGroupResultSchema = type({
  'GlobalReplicationGroup?': GlobalReplicationGroupSchema,
})

export type IncreaseNodeGroupsInGlobalReplicationGroupResult =
  typeof IncreaseNodeGroupsInGlobalReplicationGroupResultSchema.infer

export const ReshardingConfigurationSchema = type({
  'NodeGroupId?': type(AllowedNodeGroupIdSchema).and(
    type('unknown').describe(
      'Either the ElastiCache for Redis supplied 4-digit id or a user supplied id for the node group these configuration values apply to.',
    ),
  ),
  'PreferredAvailabilityZones?': type(AvailabilityZonesListSchema).and(
    type('unknown').describe(
      'A list of preferred availability zones for the nodes in this cluster.',
    ),
  ),
}).describe(
  'A list of <code>PreferredAvailabilityZones</code> objects that specifies the configuration of a node group in the resharded cluster.',
)

export type ReshardingConfiguration = typeof ReshardingConfigurationSchema.infer

export const ReshardingConfigurationListSchema = type(
  type(ReshardingConfigurationSchema).and('unknown'),
).array()

export type ReshardingConfigurationList = typeof ReshardingConfigurationListSchema.infer

export const RegionalConfigurationSchema = type({
  ReplicationGroupId: type(StringSchema).and(
    type('unknown').describe('The name of the secondary cluster'),
  ),
  ReplicationGroupRegion: type(StringSchema).and(
    type('unknown').describe('The Amazon region where the cluster is stored'),
  ),
  ReshardingConfiguration: type(ReshardingConfigurationListSchema).and(
    type('unknown').describe(
      'A list of <code>PreferredAvailabilityZones</code> objects that specifies the configuration of a node group in the resharded cluster. ',
    ),
  ),
}).describe('A list of the replication groups ')

export type RegionalConfiguration = typeof RegionalConfigurationSchema.infer

export const IncreaseReplicaCountResultSchema = type({
  'ReplicationGroup?': ReplicationGroupSchema,
})

export type IncreaseReplicaCountResult = typeof IncreaseReplicaCountResultSchema.infer

export const InvalidKMSKeyFaultSchema = type('unknown')

export type InvalidKMSKeyFault = typeof InvalidKMSKeyFaultSchema.infer

export const NodeTypeListSchema = type(StringSchema).array()

export type NodeTypeList = typeof NodeTypeListSchema.infer

export const AllowedNodeTypeModificationsMessageSchema = type({
  'ScaleUpModifications?': type(NodeTypeListSchema).and(
    type('unknown').describe(
      '<p>A string list, each element of which specifies a cache node type which you can use to scale your cluster or replication group.</p> <p>When scaling up a Redis cluster or replication group using <code>ModifyCacheCluster</code> or <code>ModifyReplicationGroup</code>, use a value from this list for the <code>CacheNodeType</code> parameter.</p>',
    ),
  ),
  'ScaleDownModifications?': type(NodeTypeListSchema).and(
    type('unknown').describe(
      'A string list, each element of which specifies a cache node type which you can use to scale your cluster or replication group. When scaling down a Redis cluster or replication group using ModifyCacheCluster or ModifyReplicationGroup, use a value from this list for the CacheNodeType parameter. ',
    ),
  ),
}).describe(
  'Represents the allowed node types you can use to modify your cluster or replication group.',
)

export type AllowedNodeTypeModificationsMessage =
  typeof AllowedNodeTypeModificationsMessageSchema.infer

export const ModifyCacheClusterResultSchema = type({ 'CacheCluster?': CacheClusterSchema })

export type ModifyCacheClusterResult = typeof ModifyCacheClusterResultSchema.infer

export const CacheParameterGroupNameMessageSchema = type({
  'CacheParameterGroupName?': type(StringSchema).and(
    type('unknown').describe('The name of the cache parameter group.'),
  ),
}).describe(
  '<p>Represents the output of one of the following operations:</p> <ul> <li> <p> <code>ModifyCacheParameterGroup</code> </p> </li> <li> <p> <code>ResetCacheParameterGroup</code> </p> </li> </ul>',
)

export type CacheParameterGroupNameMessage = typeof CacheParameterGroupNameMessageSchema.infer

export const ParameterNameValueSchema = type({
  'ParameterName?': type(StringSchema).and(type('unknown').describe('The name of the parameter.')),
  'ParameterValue?': type(StringSchema).and(
    type('unknown').describe('The value of the parameter.'),
  ),
}).describe('Describes a name-value pair that is used to update the value of a parameter.')

export type ParameterNameValue = typeof ParameterNameValueSchema.infer

export const ModifyCacheSubnetGroupResultSchema = type({
  'CacheSubnetGroup?': CacheSubnetGroupSchema,
})

export type ModifyCacheSubnetGroupResult = typeof ModifyCacheSubnetGroupResultSchema.infer

export const SubnetInUseSchema = type('unknown')

export type SubnetInUse = typeof SubnetInUseSchema.infer

export const ModifyGlobalReplicationGroupResultSchema = type({
  'GlobalReplicationGroup?': GlobalReplicationGroupSchema,
})

export type ModifyGlobalReplicationGroupResult =
  typeof ModifyGlobalReplicationGroupResultSchema.infer

export const ModifyReplicationGroupResultSchema = type({
  'ReplicationGroup?': ReplicationGroupSchema,
})

export type ModifyReplicationGroupResult = typeof ModifyReplicationGroupResultSchema.infer

export const ModifyReplicationGroupShardConfigurationResultSchema = type({
  'ReplicationGroup?': ReplicationGroupSchema,
})

export type ModifyReplicationGroupShardConfigurationResult =
  typeof ModifyReplicationGroupShardConfigurationResultSchema.infer

export const PurchaseReservedCacheNodesOfferingResultSchema = type({
  'ReservedCacheNode?': ReservedCacheNodeSchema,
})

export type PurchaseReservedCacheNodesOfferingResult =
  typeof PurchaseReservedCacheNodesOfferingResultSchema.infer

export const ReservedCacheNodeAlreadyExistsFaultSchema = type('unknown')

export type ReservedCacheNodeAlreadyExistsFault =
  typeof ReservedCacheNodeAlreadyExistsFaultSchema.infer

export const ReservedCacheNodeQuotaExceededFaultSchema = type('unknown')

export type ReservedCacheNodeQuotaExceededFault =
  typeof ReservedCacheNodeQuotaExceededFaultSchema.infer

export const RebalanceSlotsInGlobalReplicationGroupResultSchema = type({
  'GlobalReplicationGroup?': GlobalReplicationGroupSchema,
})

export type RebalanceSlotsInGlobalReplicationGroupResult =
  typeof RebalanceSlotsInGlobalReplicationGroupResultSchema.infer

export const RebootCacheClusterResultSchema = type({ 'CacheCluster?': CacheClusterSchema })

export type RebootCacheClusterResult = typeof RebootCacheClusterResultSchema.infer

export const TagNotFoundFaultSchema = type('unknown')

export type TagNotFoundFault = typeof TagNotFoundFaultSchema.infer

export const RevokeCacheSecurityGroupIngressResultSchema = type({
  'CacheSecurityGroup?': CacheSecurityGroupSchema,
})

export type RevokeCacheSecurityGroupIngressResult =
  typeof RevokeCacheSecurityGroupIngressResultSchema.infer

export const AuthorizationNotFoundFaultSchema = type('unknown')

export type AuthorizationNotFoundFault = typeof AuthorizationNotFoundFaultSchema.infer

export const StartMigrationResponseSchema = type({ 'ReplicationGroup?': ReplicationGroupSchema })

export type StartMigrationResponse = typeof StartMigrationResponseSchema.infer

export const CustomerNodeEndpointSchema = type({
  'Address?': type(StringSchema).and(type('unknown').describe('The address of the node endpoint')),
  'Port?': type(IntegerOptionalSchema).and(
    type('unknown').describe('The port of the node endpoint'),
  ),
}).describe('The endpoint from which data should be migrated.')

export type CustomerNodeEndpoint = typeof CustomerNodeEndpointSchema.infer

export const ReplicationGroupAlreadyUnderMigrationFaultSchema = type('unknown')

export type ReplicationGroupAlreadyUnderMigrationFault =
  typeof ReplicationGroupAlreadyUnderMigrationFaultSchema.infer

export const TestFailoverResultSchema = type({ 'ReplicationGroup?': ReplicationGroupSchema })

export type TestFailoverResult = typeof TestFailoverResultSchema.infer

export const APICallRateForCustomerExceededFaultSchema = type('unknown')

export type APICallRateForCustomerExceededFault =
  typeof APICallRateForCustomerExceededFaultSchema.infer

export const NodeGroupNotFoundFaultSchema = type('unknown')

export type NodeGroupNotFoundFault = typeof NodeGroupNotFoundFaultSchema.infer

export const TestFailoverNotAvailableFaultSchema = type('unknown')

export type TestFailoverNotAvailableFault = typeof TestFailoverNotAvailableFaultSchema.infer

export const AZModeSchema = type("'single-az' | 'cross-az'")

export type AZMode = typeof AZModeSchema.infer

export const AccessStringSchema = type('string').and(/.*\S.*/)

export type AccessString = typeof AccessStringSchema.infer

export const AddTagsToResourceMessageSchema = type({
  ResourceName: type(StringSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the resource to which the tags are to be added, for example <code>arn:aws:elasticache:us-west-2:0123456789:cluster:myCluster</code> or <code>arn:aws:elasticache:us-west-2:0123456789:snapshot:mySnapshot</code>. ElastiCache resources are <i>cluster</i> and <i>snapshot</i>.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Service Namespaces</a>.</p>',
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe(
      'A list of tags to be added to this resource. A tag is a key-value pair. A tag key must be accompanied by a tag value, although null is accepted.',
    ),
  ),
}).describe('Represents the input of an AddTagsToResource operation.')

export type AddTagsToResourceMessage = typeof AddTagsToResourceMessageSchema.infer

export const AuthTokenUpdateStrategyTypeSchema = type("'SET' | 'ROTATE' | 'DELETE'")

export type AuthTokenUpdateStrategyType = typeof AuthTokenUpdateStrategyTypeSchema.infer

export const AuthenticationModeSchema = type({
  'Type?': type(InputAuthenticationTypeSchema).and(
    type('unknown').describe(
      'Specifies the authentication type. Possible options are IAM authentication, password and no password.',
    ),
  ),
  'Passwords?': type(PasswordListInputSchema).and(
    type('unknown').describe(
      'Specifies the passwords to use for authentication if <code>Type</code> is set to <code>password</code>.',
    ),
  ),
}).describe('Specifies the authentication mode to use.')

export type AuthenticationMode = typeof AuthenticationModeSchema.infer

export const AuthorizeCacheSecurityGroupIngressMessageSchema = type({
  CacheSecurityGroupName: type(StringSchema).and(
    type('unknown').describe('The cache security group that allows network ingress.'),
  ),
  EC2SecurityGroupName: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon EC2 security group to be authorized for ingress to the cache security group.',
    ),
  ),
  EC2SecurityGroupOwnerId: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon account number of the Amazon EC2 security group owner. Note that this is not the same thing as an Amazon access key ID - you must provide a valid Amazon account number for this parameter.',
    ),
  ),
}).describe('Represents the input of an AuthorizeCacheSecurityGroupIngress operation.')

export type AuthorizeCacheSecurityGroupIngressMessage =
  typeof AuthorizeCacheSecurityGroupIngressMessageSchema.infer

export const ReplicationGroupIdListSchema = type(type(StringSchema).array()).and(
  type('unknown[] <= 20'),
)

export type ReplicationGroupIdList = typeof ReplicationGroupIdListSchema.infer

export const CacheClusterIdListSchema = type(type(StringSchema).array()).and(
  type('unknown[] <= 20'),
)

export type CacheClusterIdList = typeof CacheClusterIdListSchema.infer

export const BatchApplyUpdateActionMessageSchema = type({
  'ReplicationGroupIds?': type(ReplicationGroupIdListSchema).and(
    type('unknown').describe('The replication group IDs'),
  ),
  'CacheClusterIds?': type(CacheClusterIdListSchema).and(
    type('unknown').describe('The cache cluster IDs'),
  ),
  ServiceUpdateName: type(StringSchema).and(
    type('unknown').describe('The unique ID of the service update'),
  ),
})

export type BatchApplyUpdateActionMessage = typeof BatchApplyUpdateActionMessageSchema.infer

export const BatchStopUpdateActionMessageSchema = type({
  'ReplicationGroupIds?': type(ReplicationGroupIdListSchema).and(
    type('unknown').describe('The replication group IDs'),
  ),
  'CacheClusterIds?': type(CacheClusterIdListSchema).and(
    type('unknown').describe('The cache cluster IDs'),
  ),
  ServiceUpdateName: type(StringSchema).and(
    type('unknown').describe('The unique ID of the service update'),
  ),
})

export type BatchStopUpdateActionMessage = typeof BatchStopUpdateActionMessageSchema.infer

export const CacheSecurityGroupNameListSchema = type(type(StringSchema).and('unknown')).array()

export type CacheSecurityGroupNameList = typeof CacheSecurityGroupNameListSchema.infer

export const CompleteMigrationMessageSchema = type({
  ReplicationGroupId: type(StringSchema).and(
    type('unknown').describe('The ID of the replication group to which data is being migrated.'),
  ),
  'Force?': type(BooleanSchema).and(
    type('unknown').describe(
      'Forces the migration to stop without ensuring that data is in sync. It is recommended to use this option only to abort the migration and not recommended when application wants to continue migration to ElastiCache.',
    ),
  ),
})

export type CompleteMigrationMessage = typeof CompleteMigrationMessageSchema.infer

export const CopySnapshotMessageSchema = type({
  SourceSnapshotName: type(StringSchema).and(
    type('unknown').describe('The name of an existing snapshot from which to make a copy.'),
  ),
  TargetSnapshotName: type(StringSchema).and(
    type('unknown').describe(
      'A name for the snapshot copy. ElastiCache does not permit overwriting a snapshot, therefore this name must be unique within its context - ElastiCache or an Amazon S3 bucket if exporting.',
    ),
  ),
  'TargetBucket?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The Amazon S3 bucket to which the snapshot is exported. This parameter is used only when exporting a snapshot for external access.</p> <p>When using this parameter to export a snapshot, be sure Amazon ElastiCache has the needed permissions to this S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/backups-exporting.html#backups-exporting-grant-access">Step 2: Grant ElastiCache Access to Your Amazon S3 Bucket</a> in the <i>Amazon ElastiCache User Guide</i>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/backups-exporting.html">Exporting a Snapshot</a> in the <i>Amazon ElastiCache User Guide</i>.</p>',
    ),
  ),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe('The ID of the KMS key used to encrypt the target snapshot.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of tags to be added to this resource. A tag is a key-value pair. A tag key must be accompanied by a tag value, although null is accepted.',
    ),
  ),
}).describe('Represents the input of a <code>CopySnapshotMessage</code> operation.')

export type CopySnapshotMessage = typeof CopySnapshotMessageSchema.infer

export const SecurityGroupIdsListSchema = type(type(StringSchema).and('unknown')).array()

export type SecurityGroupIdsList = typeof SecurityGroupIdsListSchema.infer

export const SnapshotArnsListSchema = type(type(StringSchema).and('unknown')).array()

export type SnapshotArnsList = typeof SnapshotArnsListSchema.infer

export const OutpostModeSchema = type("'single-outpost' | 'cross-outpost'")

export type OutpostMode = typeof OutpostModeSchema.infer

export const LogDeliveryConfigurationRequestListSchema = type(
  type(LogDeliveryConfigurationRequestSchema).and('unknown'),
).array()

export type LogDeliveryConfigurationRequestList =
  typeof LogDeliveryConfigurationRequestListSchema.infer

export const CreateCacheClusterMessageSchema = type({
  CacheClusterId: type(StringSchema).and(
    type('unknown').describe(
      '<p>The node group (shard) identifier. This parameter is stored as a lowercase string.</p> <p> <b>Constraints:</b> </p> <ul> <li> <p>A name must contain from 1 to 50 alphanumeric characters or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>A name cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
    ),
  ),
  'ReplicationGroupId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The ID of the replication group to which this cluster should belong. If this parameter is specified, the cluster is added to the specified replication group as a read replica; otherwise, the cluster is a standalone primary that is not part of any replication group.</p> <p>If the specified replication group is Multi-AZ enabled and the Availability Zone is not specified, the cluster is created in Availability Zones that provide the best spread of read replicas across Availability Zones.</p> <note> <p>This parameter is only valid if the <code>Engine</code> parameter is <code>redis</code>.</p> </note>',
    ),
  ),
  'AZMode?': type(AZModeSchema).and(
    type('unknown').describe(
      "<p>Specifies whether the nodes in this Memcached cluster are created in a single Availability Zone or created across multiple Availability Zones in the cluster's region.</p> <p>This parameter is only supported for Memcached clusters.</p> <p>If the <code>AZMode</code> and <code>PreferredAvailabilityZones</code> are not specified, ElastiCache assumes <code>single-az</code> mode.</p>",
    ),
  ),
  'PreferredAvailabilityZone?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The EC2 Availability Zone in which the cluster is created.</p> <p>All nodes belonging to this cluster are placed in the preferred Availability Zone. If you want to create your nodes across multiple Availability Zones, use <code>PreferredAvailabilityZones</code>.</p> <p>Default: System chosen Availability Zone.</p>',
    ),
  ),
  'PreferredAvailabilityZones?': type(PreferredAvailabilityZoneListSchema).and(
    type('unknown').describe(
      '<p>A list of the Availability Zones in which cache nodes are created. The order of the zones in the list is not important.</p> <p>This option is only supported on Memcached.</p> <note> <p>If you are creating your cluster in an Amazon VPC (recommended) you can only locate nodes in Availability Zones that are associated with the subnets in the selected subnet group.</p> <p>The number of Availability Zones listed must equal the value of <code>NumCacheNodes</code>.</p> </note> <p>If you want all the nodes in the same Availability Zone, use <code>PreferredAvailabilityZone</code> instead, or repeat the Availability Zone multiple times in the list.</p> <p>Default: System chosen Availability Zones.</p>',
    ),
  ),
  'NumCacheNodes?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The initial number of cache nodes that the cluster has.</p> <p>For clusters running Redis, this value must be 1. For clusters running Memcached, this value must be between 1 and 40.</p> <p>If you need more than 40 nodes for your Memcached cluster, please fill out the ElastiCache Limit Increase Request form at <a href="http://aws.amazon.com/contact-us/elasticache-node-limit-request/">http://aws.amazon.com/contact-us/elasticache-node-limit-request/</a>.</p>',
    ),
  ),
  'CacheNodeType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The compute and memory capacity of the nodes in the node group (shard).</p> <p>The following node types are supported by ElastiCache. Generally speaking, the current generation types provide more memory and computational power at lower cost when compared to their equivalent previous generation counterparts.</p> <ul> <li> <p>General purpose:</p> <ul> <li> <p>Current generation: </p> <p> <b>M6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward): <code>cache.m6g.large</code>, <code>cache.m6g.xlarge</code>, <code>cache.m6g.2xlarge</code>, <code>cache.m6g.4xlarge</code>, <code>cache.m6g.8xlarge</code>, <code>cache.m6g.12xlarge</code>, <code>cache.m6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>M5 node types:</b> <code>cache.m5.large</code>, <code>cache.m5.xlarge</code>, <code>cache.m5.2xlarge</code>, <code>cache.m5.4xlarge</code>, <code>cache.m5.12xlarge</code>, <code>cache.m5.24xlarge</code> </p> <p> <b>M4 node types:</b> <code>cache.m4.large</code>, <code>cache.m4.xlarge</code>, <code>cache.m4.2xlarge</code>, <code>cache.m4.4xlarge</code>, <code>cache.m4.10xlarge</code> </p> <p> <b>T4g node types</b> (available only for Redis engine version 5.0.6 onward and Memcached engine version 1.5.16 onward): <code>cache.t4g.micro</code>, <code>cache.t4g.small</code>, <code>cache.t4g.medium</code> </p> <p> <b>T3 node types:</b> <code>cache.t3.micro</code>, <code>cache.t3.small</code>, <code>cache.t3.medium</code> </p> <p> <b>T2 node types:</b> <code>cache.t2.micro</code>, <code>cache.t2.small</code>, <code>cache.t2.medium</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>T1 node types:</b> <code>cache.t1.micro</code> </p> <p> <b>M1 node types:</b> <code>cache.m1.small</code>, <code>cache.m1.medium</code>, <code>cache.m1.large</code>, <code>cache.m1.xlarge</code> </p> <p> <b>M3 node types:</b> <code>cache.m3.medium</code>, <code>cache.m3.large</code>, <code>cache.m3.xlarge</code>, <code>cache.m3.2xlarge</code> </p> </li> </ul> </li> <li> <p>Compute optimized:</p> <ul> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>C1 node types:</b> <code>cache.c1.xlarge</code> </p> </li> </ul> </li> <li> <p>Memory optimized:</p> <ul> <li> <p>Current generation: </p> <p> <b>R6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward).</p> <p> <code>cache.r6g.large</code>, <code>cache.r6g.xlarge</code>, <code>cache.r6g.2xlarge</code>, <code>cache.r6g.4xlarge</code>, <code>cache.r6g.8xlarge</code>, <code>cache.r6g.12xlarge</code>, <code>cache.r6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>R5 node types:</b> <code>cache.r5.large</code>, <code>cache.r5.xlarge</code>, <code>cache.r5.2xlarge</code>, <code>cache.r5.4xlarge</code>, <code>cache.r5.12xlarge</code>, <code>cache.r5.24xlarge</code> </p> <p> <b>R4 node types:</b> <code>cache.r4.large</code>, <code>cache.r4.xlarge</code>, <code>cache.r4.2xlarge</code>, <code>cache.r4.4xlarge</code>, <code>cache.r4.8xlarge</code>, <code>cache.r4.16xlarge</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>M2 node types:</b> <code>cache.m2.xlarge</code>, <code>cache.m2.2xlarge</code>, <code>cache.m2.4xlarge</code> </p> <p> <b>R3 node types:</b> <code>cache.r3.large</code>, <code>cache.r3.xlarge</code>, <code>cache.r3.2xlarge</code>, <code>cache.r3.4xlarge</code>, <code>cache.r3.8xlarge</code> </p> </li> </ul> </li> </ul> <p> <b>Additional node type info</b> </p> <ul> <li> <p>All current generation instance types are created in Amazon VPC by default.</p> </li> <li> <p>Redis append-only files (AOF) are not supported for T1 or T2 instances.</p> </li> <li> <p>Redis Multi-AZ with automatic failover is not supported on T1 instances.</p> </li> <li> <p>Redis configuration variables <code>appendonly</code> and <code>appendfsync</code> are not supported on Redis version 2.8.22 and later.</p> </li> </ul>',
    ),
  ),
  'Engine?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the cache engine to be used for this cluster.</p> <p>Valid values for this parameter are: <code>memcached</code> | <code>redis</code> </p>',
    ),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The version number of the cache engine to be used for this cluster. To view the supported cache engine versions, use the DescribeCacheEngineVersions operation.</p> <p> <b>Important:</b> You can upgrade to a newer engine version (see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/SelectEngine.html#VersionManagement">Selecting a Cache Engine and Version</a>), but you cannot downgrade to an earlier engine version. If you want to use an earlier engine version, you must delete the existing cluster or replication group and create it anew with the earlier engine version. </p>',
    ),
  ),
  'CacheParameterGroupName?': type(StringSchema).and(
    type('unknown').describe(
      "The name of the parameter group to associate with this cluster. If this argument is omitted, the default parameter group for the specified engine is used. You cannot use any parameter group which has <code>cluster-enabled='yes'</code> when creating a cluster.",
    ),
  ),
  'CacheSubnetGroupName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the subnet group to be used for the cluster.</p> <p>Use this parameter only when you are creating a cluster in an Amazon Virtual Private Cloud (Amazon VPC).</p> <important> <p>If you\'re going to launch your cluster in an Amazon VPC, you need to create a subnet group before you start creating a cluster. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/SubnetGroups.html">Subnets and Subnet Groups</a>.</p> </important>',
    ),
  ),
  'CacheSecurityGroupNames?': type(CacheSecurityGroupNameListSchema).and(
    type('unknown').describe(
      '<p>A list of security group names to associate with this cluster.</p> <p>Use this parameter only when you are creating a cluster outside of an Amazon Virtual Private Cloud (Amazon VPC).</p>',
    ),
  ),
  'SecurityGroupIds?': type(SecurityGroupIdsListSchema).and(
    type('unknown').describe(
      '<p>One or more VPC security groups associated with the cluster.</p> <p>Use this parameter only when you are creating a cluster in an Amazon Virtual Private Cloud (Amazon VPC).</p>',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('A list of tags to be added to this resource.'),
  ),
  'SnapshotArns?': type(SnapshotArnsListSchema).and(
    type('unknown').describe(
      '<p>A single-element string list containing an Amazon Resource Name (ARN) that uniquely identifies a Redis RDB snapshot file stored in Amazon S3. The snapshot file is used to populate the node group (shard). The Amazon S3 object name in the ARN cannot contain any commas.</p> <note> <p>This parameter is only valid if the <code>Engine</code> parameter is <code>redis</code>.</p> </note> <p>Example of an Amazon S3 ARN: <code>arn:aws:s3:::my_bucket/snapshot1.rdb</code> </p>',
    ),
  ),
  'SnapshotName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of a Redis snapshot from which to restore data into the new node group (shard). The snapshot status changes to <code>restoring</code> while the new node group (shard) is being created.</p> <note> <p>This parameter is only valid if the <code>Engine</code> parameter is <code>redis</code>.</p> </note>',
    ),
  ),
  'PreferredMaintenanceWindow?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the weekly time range during which maintenance on the cluster is performed. It is specified as a range in the format ddd:hh24:mi-ddd:hh24:mi (24H Clock UTC). The minimum maintenance window is a 60 minute period. ',
    ),
  ),
  'Port?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The port number on which each of the cache nodes accepts connections.',
    ),
  ),
  'NotificationTopicArn?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the Amazon Simple Notification Service (SNS) topic to which notifications are sent.</p> <note> <p>The Amazon SNS topic owner must be the same as the cluster owner.</p> </note>',
    ),
  ),
  'AutoMinorVersionUpgrade?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      ' If you are running Redis engine version 6.0 or later, set this parameter to yes if you want to opt-in to the next auto minor version upgrade campaign. This parameter is disabled for previous versions.  ',
    ),
  ),
  'SnapshotRetentionLimit?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The number of days for which ElastiCache retains automatic snapshots before deleting them. For example, if you set <code>SnapshotRetentionLimit</code> to 5, a snapshot taken today is retained for 5 days before being deleted.</p> <note> <p>This parameter is only valid if the <code>Engine</code> parameter is <code>redis</code>.</p> </note> <p>Default: 0 (i.e., automatic backups are disabled for this cache cluster).</p>',
    ),
  ),
  'SnapshotWindow?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The daily time range (in UTC) during which ElastiCache begins taking a daily snapshot of your node group (shard).</p> <p>Example: <code>05:00-09:00</code> </p> <p>If you do not specify this parameter, ElastiCache automatically chooses an appropriate time range.</p> <note> <p>This parameter is only valid if the <code>Engine</code> parameter is <code>redis</code>.</p> </note>',
    ),
  ),
  'AuthToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p> <b>Reserved parameter.</b> The password used to access a password protected server.</p> <p>Password constraints:</p> <ul> <li> <p>Must be only printable ASCII characters.</p> </li> <li> <p>Must be at least 16 characters and no more than 128 characters in length.</p> </li> <li> <p>The only permitted printable special characters are !, &amp;, #, $, ^, &lt;, &gt;, and -. Other printable special characters cannot be used in the AUTH token.</p> </li> </ul> <p>For more information, see <a href="http://redis.io/commands/AUTH">AUTH password</a> at http://redis.io/commands/AUTH.</p>',
    ),
  ),
  'OutpostMode?': type(OutpostModeSchema).and(
    type('unknown').describe(
      'Specifies whether the nodes in the cluster are created in a single outpost or across multiple outposts.',
    ),
  ),
  'PreferredOutpostArn?': type(StringSchema).and(
    type('unknown').describe('The outpost ARN in which the cache cluster is created.'),
  ),
  'PreferredOutpostArns?': type(PreferredOutpostArnListSchema).and(
    type('unknown').describe('The outpost ARNs in which the cache cluster is created.'),
  ),
  'LogDeliveryConfigurations?': type(LogDeliveryConfigurationRequestListSchema).and(
    type('unknown').describe('Specifies the destination, format and type of the logs. '),
  ),
  'TransitEncryptionEnabled?': type(BooleanOptionalSchema).and(
    type('unknown').describe('A flag that enables in-transit encryption when set to true.'),
  ),
  'NetworkType?': type(NetworkTypeSchema).and(
    type('unknown').describe(
      'Must be either <code>ipv4</code> | <code>ipv6</code> | <code>dual_stack</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>. ',
    ),
  ),
  'IpDiscovery?': type(IpDiscoverySchema).and(
    type('unknown').describe(
      'The network type you choose when modifying a cluster, either <code>ipv4</code> | <code>ipv6</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
    ),
  ),
}).describe('Represents the input of a CreateCacheCluster operation.')

export type CreateCacheClusterMessage = typeof CreateCacheClusterMessageSchema.infer

export const CreateCacheParameterGroupMessageSchema = type({
  CacheParameterGroupName: type(StringSchema).and(
    type('unknown').describe('A user-specified name for the cache parameter group.'),
  ),
  CacheParameterGroupFamily: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the cache parameter group family that the cache parameter group can be used with.</p> <p>Valid values are: <code>memcached1.4</code> | <code>memcached1.5</code> | <code>memcached1.6</code> | <code>redis2.6</code> | <code>redis2.8</code> | <code>redis3.2</code> | <code>redis4.0</code> | <code>redis5.0</code> | <code>redis6.x</code> | <code>redis7</code> </p>',
    ),
  ),
  Description: type(StringSchema).and(
    type('unknown').describe('A user-specified description for the cache parameter group.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of tags to be added to this resource. A tag is a key-value pair. A tag key must be accompanied by a tag value, although null is accepted.',
    ),
  ),
}).describe('Represents the input of a <code>CreateCacheParameterGroup</code> operation.')

export type CreateCacheParameterGroupMessage = typeof CreateCacheParameterGroupMessageSchema.infer

export const CreateCacheSecurityGroupMessageSchema = type({
  CacheSecurityGroupName: type(StringSchema).and(
    type('unknown').describe(
      '<p>A name for the cache security group. This value is stored as a lowercase string.</p> <p>Constraints: Must contain no more than 255 alphanumeric characters. Cannot be the word "Default".</p> <p>Example: <code>mysecuritygroup</code> </p>',
    ),
  ),
  Description: type(StringSchema).and(
    type('unknown').describe('A description for the cache security group.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of tags to be added to this resource. A tag is a key-value pair. A tag key must be accompanied by a tag value, although null is accepted.',
    ),
  ),
}).describe('Represents the input of a <code>CreateCacheSecurityGroup</code> operation.')

export type CreateCacheSecurityGroupMessage = typeof CreateCacheSecurityGroupMessageSchema.infer

export const SubnetIdentifierListSchema = type(type(StringSchema).and('unknown')).array()

export type SubnetIdentifierList = typeof SubnetIdentifierListSchema.infer

export const CreateCacheSubnetGroupMessageSchema = type({
  CacheSubnetGroupName: type(StringSchema).and(
    type('unknown').describe(
      '<p>A name for the cache subnet group. This value is stored as a lowercase string.</p> <p>Constraints: Must contain no more than 255 alphanumeric characters or hyphens.</p> <p>Example: <code>mysubnetgroup</code> </p>',
    ),
  ),
  CacheSubnetGroupDescription: type(StringSchema).and(
    type('unknown').describe('A description for the cache subnet group.'),
  ),
  SubnetIds: type(SubnetIdentifierListSchema).and(
    type('unknown').describe('A list of VPC subnet IDs for the cache subnet group.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of tags to be added to this resource. A tag is a key-value pair. A tag key must be accompanied by a tag value, although null is accepted.',
    ),
  ),
}).describe('Represents the input of a <code>CreateCacheSubnetGroup</code> operation.')

export type CreateCacheSubnetGroupMessage = typeof CreateCacheSubnetGroupMessageSchema.infer

export const CreateGlobalReplicationGroupMessageSchema = type({
  GlobalReplicationGroupIdSuffix: type(StringSchema).and(
    type('unknown').describe(
      '<p>The suffix name of a Global datastore. Amazon ElastiCache automatically applies a prefix to the Global datastore ID when it is created. Each Amazon Region has its own prefix. For instance, a Global datastore ID created in the US-West-1 region will begin with "dsdfu" along with the suffix name you provide. The suffix, combined with the auto-generated prefix, guarantees uniqueness of the Global datastore name across multiple regions. </p> <p>For a full list of Amazon Regions and their respective Global datastore iD prefixes, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Redis-Global-Datastores-CLI.html">Using the Amazon CLI with Global datastores </a>.</p>',
    ),
  ),
  'GlobalReplicationGroupDescription?': type(StringSchema).and(
    type('unknown').describe('Provides details of the Global datastore'),
  ),
  PrimaryReplicationGroupId: type(StringSchema).and(
    type('unknown').describe(
      'The name of the primary cluster that accepts writes and will replicate updates to the secondary cluster.',
    ),
  ),
})

export type CreateGlobalReplicationGroupMessage =
  typeof CreateGlobalReplicationGroupMessageSchema.infer

export const NodeGroupConfigurationListSchema = type(
  type(NodeGroupConfigurationSchema).and('unknown'),
).array()

export type NodeGroupConfigurationList = typeof NodeGroupConfigurationListSchema.infer

export const UserGroupIdListInputSchema = type(type(UserGroupIdSchema).array()).and(
  type('unknown[] >= 1'),
)

export type UserGroupIdListInput = typeof UserGroupIdListInputSchema.infer

export const CreateReplicationGroupMessageSchema = type({
  ReplicationGroupId: type(StringSchema).and(
    type('unknown').describe(
      '<p>The replication group identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>A name must contain from 1 to 40 alphanumeric characters or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>A name cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
    ),
  ),
  ReplicationGroupDescription: type(StringSchema).and(
    type('unknown').describe('A user-created description for the replication group.'),
  ),
  'GlobalReplicationGroupId?': type(StringSchema).and(
    type('unknown').describe('The name of the Global datastore'),
  ),
  'PrimaryClusterId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier of the cluster that serves as the primary for this replication group. This cluster must already exist and have a status of <code>available</code>.</p> <p>This parameter is not required if <code>NumCacheClusters</code>, <code>NumNodeGroups</code>, or <code>ReplicasPerNodeGroup</code> is specified.</p>',
    ),
  ),
  'AutomaticFailoverEnabled?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>Specifies whether a read-only replica is automatically promoted to read/write primary if the existing primary fails.</p> <p> <code>AutomaticFailoverEnabled</code> must be enabled for Redis (cluster mode enabled) replication groups.</p> <p>Default: false</p>',
    ),
  ),
  'MultiAZEnabled?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'A flag indicating if you have Multi-AZ enabled to enhance fault tolerance. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/AutoFailover.html">Minimizing Downtime: Multi-AZ</a>.',
    ),
  ),
  'NumCacheClusters?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The number of clusters this replication group initially has.</p> <p>This parameter is not used if there is more than one node group (shard). You should use <code>ReplicasPerNodeGroup</code> instead.</p> <p>If <code>AutomaticFailoverEnabled</code> is <code>true</code>, the value of this parameter must be at least 2. If <code>AutomaticFailoverEnabled</code> is <code>false</code> you can omit this parameter (it will default to 1), or you can explicitly set it to a value between 2 and 6.</p> <p>The maximum permitted value for <code>NumCacheClusters</code> is 6 (1 primary plus 5 replicas).</p>',
    ),
  ),
  'PreferredCacheClusterAZs?': type(AvailabilityZonesListSchema).and(
    type('unknown').describe(
      "<p>A list of EC2 Availability Zones in which the replication group's clusters are created. The order of the Availability Zones in the list is the order in which clusters are allocated. The primary cluster is created in the first AZ in the list.</p> <p>This parameter is not used if there is more than one node group (shard). You should use <code>NodeGroupConfiguration</code> instead.</p> <note> <p>If you are creating your replication group in an Amazon VPC (recommended), you can only locate clusters in Availability Zones associated with the subnets in the selected subnet group.</p> <p>The number of Availability Zones listed must equal the value of <code>NumCacheClusters</code>.</p> </note> <p>Default: system chosen Availability Zones.</p>",
    ),
  ),
  'NumNodeGroups?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>An optional parameter that specifies the number of node groups (shards) for this Redis (cluster mode enabled) replication group. For Redis (cluster mode disabled) either omit this parameter or set it to 1.</p> <p>Default: 1</p>',
    ),
  ),
  'ReplicasPerNodeGroup?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'An optional parameter that specifies the number of replica nodes in each node group (shard). Valid values are 0 to 5.',
    ),
  ),
  'NodeGroupConfiguration?': type(NodeGroupConfigurationListSchema).and(
    type('unknown').describe(
      "<p>A list of node group (shard) configuration options. Each node group (shard) configuration has the following members: <code>PrimaryAvailabilityZone</code>, <code>ReplicaAvailabilityZones</code>, <code>ReplicaCount</code>, and <code>Slots</code>.</p> <p>If you're creating a Redis (cluster mode disabled) or a Redis (cluster mode enabled) replication group, you can use this parameter to individually configure each node group (shard), or you can omit this parameter. However, it is required when seeding a Redis (cluster mode enabled) cluster from a S3 rdb file. You must configure each node group (shard) using this parameter because you must specify the slots for each node group.</p>",
    ),
  ),
  'CacheNodeType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The compute and memory capacity of the nodes in the node group (shard).</p> <p>The following node types are supported by ElastiCache. Generally speaking, the current generation types provide more memory and computational power at lower cost when compared to their equivalent previous generation counterparts.</p> <ul> <li> <p>General purpose:</p> <ul> <li> <p>Current generation: </p> <p> <b>M6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward): <code>cache.m6g.large</code>, <code>cache.m6g.xlarge</code>, <code>cache.m6g.2xlarge</code>, <code>cache.m6g.4xlarge</code>, <code>cache.m6g.8xlarge</code>, <code>cache.m6g.12xlarge</code>, <code>cache.m6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>M5 node types:</b> <code>cache.m5.large</code>, <code>cache.m5.xlarge</code>, <code>cache.m5.2xlarge</code>, <code>cache.m5.4xlarge</code>, <code>cache.m5.12xlarge</code>, <code>cache.m5.24xlarge</code> </p> <p> <b>M4 node types:</b> <code>cache.m4.large</code>, <code>cache.m4.xlarge</code>, <code>cache.m4.2xlarge</code>, <code>cache.m4.4xlarge</code>, <code>cache.m4.10xlarge</code> </p> <p> <b>T4g node types</b> (available only for Redis engine version 5.0.6 onward and Memcached engine version 1.5.16 onward): <code>cache.t4g.micro</code>, <code>cache.t4g.small</code>, <code>cache.t4g.medium</code> </p> <p> <b>T3 node types:</b> <code>cache.t3.micro</code>, <code>cache.t3.small</code>, <code>cache.t3.medium</code> </p> <p> <b>T2 node types:</b> <code>cache.t2.micro</code>, <code>cache.t2.small</code>, <code>cache.t2.medium</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>T1 node types:</b> <code>cache.t1.micro</code> </p> <p> <b>M1 node types:</b> <code>cache.m1.small</code>, <code>cache.m1.medium</code>, <code>cache.m1.large</code>, <code>cache.m1.xlarge</code> </p> <p> <b>M3 node types:</b> <code>cache.m3.medium</code>, <code>cache.m3.large</code>, <code>cache.m3.xlarge</code>, <code>cache.m3.2xlarge</code> </p> </li> </ul> </li> <li> <p>Compute optimized:</p> <ul> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>C1 node types:</b> <code>cache.c1.xlarge</code> </p> </li> </ul> </li> <li> <p>Memory optimized:</p> <ul> <li> <p>Current generation: </p> <p> <b>R6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward).</p> <p> <code>cache.r6g.large</code>, <code>cache.r6g.xlarge</code>, <code>cache.r6g.2xlarge</code>, <code>cache.r6g.4xlarge</code>, <code>cache.r6g.8xlarge</code>, <code>cache.r6g.12xlarge</code>, <code>cache.r6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>R5 node types:</b> <code>cache.r5.large</code>, <code>cache.r5.xlarge</code>, <code>cache.r5.2xlarge</code>, <code>cache.r5.4xlarge</code>, <code>cache.r5.12xlarge</code>, <code>cache.r5.24xlarge</code> </p> <p> <b>R4 node types:</b> <code>cache.r4.large</code>, <code>cache.r4.xlarge</code>, <code>cache.r4.2xlarge</code>, <code>cache.r4.4xlarge</code>, <code>cache.r4.8xlarge</code>, <code>cache.r4.16xlarge</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>M2 node types:</b> <code>cache.m2.xlarge</code>, <code>cache.m2.2xlarge</code>, <code>cache.m2.4xlarge</code> </p> <p> <b>R3 node types:</b> <code>cache.r3.large</code>, <code>cache.r3.xlarge</code>, <code>cache.r3.2xlarge</code>, <code>cache.r3.4xlarge</code>, <code>cache.r3.8xlarge</code> </p> </li> </ul> </li> </ul> <p> <b>Additional node type info</b> </p> <ul> <li> <p>All current generation instance types are created in Amazon VPC by default.</p> </li> <li> <p>Redis append-only files (AOF) are not supported for T1 or T2 instances.</p> </li> <li> <p>Redis Multi-AZ with automatic failover is not supported on T1 instances.</p> </li> <li> <p>Redis configuration variables <code>appendonly</code> and <code>appendfsync</code> are not supported on Redis version 2.8.22 and later.</p> </li> </ul>',
    ),
  ),
  'Engine?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the cache engine to be used for the clusters in this replication group. The value must be set to <code>Redis</code>.',
    ),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The version number of the cache engine to be used for the clusters in this replication group. To view the supported cache engine versions, use the <code>DescribeCacheEngineVersions</code> operation.</p> <p> <b>Important:</b> You can upgrade to a newer engine version (see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/SelectEngine.html#VersionManagement">Selecting a Cache Engine and Version</a>) in the <i>ElastiCache User Guide</i>, but you cannot downgrade to an earlier engine version. If you want to use an earlier engine version, you must delete the existing cluster or replication group and create it anew with the earlier engine version. </p>',
    ),
  ),
  'CacheParameterGroupName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the parameter group to associate with this replication group. If this argument is omitted, the default cache parameter group for the specified engine is used.</p> <p>If you are running Redis version 3.2.4 or later, only one node group (shard), and want to use a default parameter group, we recommend that you specify the parameter group by name. </p> <ul> <li> <p>To create a Redis (cluster mode disabled) replication group, use <code>CacheParameterGroupName=default.redis3.2</code>.</p> </li> <li> <p>To create a Redis (cluster mode enabled) replication group, use <code>CacheParameterGroupName=default.redis3.2.cluster.on</code>.</p> </li> </ul>',
    ),
  ),
  'CacheSubnetGroupName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the cache subnet group to be used for the replication group.</p> <important> <p>If you\'re going to launch your cluster in an Amazon VPC, you need to create a subnet group before you start creating a cluster. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/SubnetGroups.html">Subnets and Subnet Groups</a>.</p> </important>',
    ),
  ),
  'CacheSecurityGroupNames?': type(CacheSecurityGroupNameListSchema).and(
    type('unknown').describe(
      'A list of cache security group names to associate with this replication group.',
    ),
  ),
  'SecurityGroupIds?': type(SecurityGroupIdsListSchema).and(
    type('unknown').describe(
      '<p>One or more Amazon VPC security groups associated with this replication group.</p> <p>Use this parameter only when you are creating a replication group in an Amazon Virtual Private Cloud (Amazon VPC).</p>',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of tags to be added to this resource. Tags are comma-separated key,value pairs (e.g. Key=<code>myKey</code>, Value=<code>myKeyValue</code>. You can include multiple tags as shown following: Key=<code>myKey</code>, Value=<code>myKeyValue</code> Key=<code>mySecondKey</code>, Value=<code>mySecondKeyValue</code>. Tags on replication groups will be replicated to all nodes.',
    ),
  ),
  'SnapshotArns?': type(SnapshotArnsListSchema).and(
    type('unknown').describe(
      '<p>A list of Amazon Resource Names (ARN) that uniquely identify the Redis RDB snapshot files stored in Amazon S3. The snapshot files are used to populate the new replication group. The Amazon S3 object name in the ARN cannot contain any commas. The new replication group will have the number of node groups (console: shards) specified by the parameter <i>NumNodeGroups</i> or the number of node groups configured by <i>NodeGroupConfiguration</i> regardless of the number of ARNs specified here.</p> <p>Example of an Amazon S3 ARN: <code>arn:aws:s3:::my_bucket/snapshot1.rdb</code> </p>',
    ),
  ),
  'SnapshotName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of a snapshot from which to restore data into the new replication group. The snapshot status changes to <code>restoring</code> while the new replication group is being created.',
    ),
  ),
  'PreferredMaintenanceWindow?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the weekly time range during which maintenance on the cluster is performed. It is specified as a range in the format ddd:hh24:mi-ddd:hh24:mi (24H Clock UTC). The minimum maintenance window is a 60 minute period. Valid values for <code>ddd</code> are:</p> <p>Specifies the weekly time range during which maintenance on the cluster is performed. It is specified as a range in the format ddd:hh24:mi-ddd:hh24:mi (24H Clock UTC). The minimum maintenance window is a 60 minute period.</p> <p>Valid values for <code>ddd</code> are:</p> <ul> <li> <p> <code>sun</code> </p> </li> <li> <p> <code>mon</code> </p> </li> <li> <p> <code>tue</code> </p> </li> <li> <p> <code>wed</code> </p> </li> <li> <p> <code>thu</code> </p> </li> <li> <p> <code>fri</code> </p> </li> <li> <p> <code>sat</code> </p> </li> </ul> <p>Example: <code>sun:23:00-mon:01:30</code> </p>',
    ),
  ),
  'Port?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The port number on which each member of the replication group accepts connections.',
    ),
  ),
  'NotificationTopicArn?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the Amazon Simple Notification Service (SNS) topic to which notifications are sent.</p> <note> <p>The Amazon SNS topic owner must be the same as the cluster owner.</p> </note>',
    ),
  ),
  'AutoMinorVersionUpgrade?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      ' If you are running Redis engine version 6.0 or later, set this parameter to yes if you want to opt-in to the next auto minor version upgrade campaign. This parameter is disabled for previous versions.  ',
    ),
  ),
  'SnapshotRetentionLimit?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The number of days for which ElastiCache retains automatic snapshots before deleting them. For example, if you set <code>SnapshotRetentionLimit</code> to 5, a snapshot that was taken today is retained for 5 days before being deleted.</p> <p>Default: 0 (i.e., automatic backups are disabled for this cluster).</p>',
    ),
  ),
  'SnapshotWindow?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The daily time range (in UTC) during which ElastiCache begins taking a daily snapshot of your node group (shard).</p> <p>Example: <code>05:00-09:00</code> </p> <p>If you do not specify this parameter, ElastiCache automatically chooses an appropriate time range.</p>',
    ),
  ),
  'AuthToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p> <b>Reserved parameter.</b> The password used to access a password protected server.</p> <p> <code>AuthToken</code> can be specified only on replication groups where <code>TransitEncryptionEnabled</code> is <code>true</code>.</p> <important> <p>For HIPAA compliance, you must specify <code>TransitEncryptionEnabled</code> as <code>true</code>, an <code>AuthToken</code>, and a <code>CacheSubnetGroup</code>.</p> </important> <p>Password constraints:</p> <ul> <li> <p>Must be only printable ASCII characters.</p> </li> <li> <p>Must be at least 16 characters and no more than 128 characters in length.</p> </li> <li> <p>The only permitted printable special characters are !, &amp;, #, $, ^, &lt;, &gt;, and -. Other printable special characters cannot be used in the AUTH token.</p> </li> </ul> <p>For more information, see <a href="http://redis.io/commands/AUTH">AUTH password</a> at http://redis.io/commands/AUTH.</p>',
    ),
  ),
  'TransitEncryptionEnabled?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>A flag that enables in-transit encryption when set to <code>true</code>.</p> <p>This parameter is valid only if the <code>Engine</code> parameter is <code>redis</code>, the <code>EngineVersion</code> parameter is <code>3.2.6</code>, <code>4.x</code> or later, and the cluster is being created in an Amazon VPC.</p> <p>If you enable in-transit encryption, you must also specify a value for <code>CacheSubnetGroup</code>.</p> <p> <b>Required:</b> Only available when creating a replication group in an Amazon VPC using redis version <code>3.2.6</code>, <code>4.x</code> or later.</p> <p>Default: <code>false</code> </p> <important> <p>For HIPAA compliance, you must specify <code>TransitEncryptionEnabled</code> as <code>true</code>, an <code>AuthToken</code>, and a <code>CacheSubnetGroup</code>.</p> </important>',
    ),
  ),
  'AtRestEncryptionEnabled?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>A flag that enables encryption at rest when set to <code>true</code>.</p> <p>You cannot modify the value of <code>AtRestEncryptionEnabled</code> after the replication group is created. To enable encryption at rest on a replication group you must set <code>AtRestEncryptionEnabled</code> to <code>true</code> when you create the replication group. </p> <p> <b>Required:</b> Only available when creating a replication group in an Amazon VPC using redis version <code>3.2.6</code>, <code>4.x</code> or later.</p> <p>Default: <code>false</code> </p>',
    ),
  ),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe('The ID of the KMS key used to encrypt the disk in the cluster.'),
  ),
  'UserGroupIds?': type(UserGroupIdListInputSchema).and(
    type('unknown').describe('The user group to associate with the replication group.'),
  ),
  'LogDeliveryConfigurations?': type(LogDeliveryConfigurationRequestListSchema).and(
    type('unknown').describe('Specifies the destination, format and type of the logs.'),
  ),
  'DataTieringEnabled?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Enables data tiering. Data tiering is only supported for replication groups using the r6gd node type. This parameter must be set to true when using r6gd nodes. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/data-tiering.html">Data tiering</a>.',
    ),
  ),
  'NetworkType?': type(NetworkTypeSchema).and(
    type('unknown').describe(
      'Must be either <code>ipv4</code> | <code>ipv6</code> | <code>dual_stack</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
    ),
  ),
  'IpDiscovery?': type(IpDiscoverySchema).and(
    type('unknown').describe(
      'The network type you choose when creating a replication group, either <code>ipv4</code> | <code>ipv6</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
    ),
  ),
  'TransitEncryptionMode?': type(TransitEncryptionModeSchema).and(
    type('unknown').describe(
      '<p>A setting that allows you to migrate your clients to use in-transit encryption, with no downtime.</p> <p>When setting <code>TransitEncryptionEnabled</code> to <code>true</code>, you can set your <code>TransitEncryptionMode</code> to <code>preferred</code> in the same request, to allow both encrypted and unencrypted connections at the same time. Once you migrate all your Redis clients to use encrypted connections you can modify the value to <code>required</code> to allow encrypted connections only.</p> <p>Setting <code>TransitEncryptionMode</code> to <code>required</code> is a two-step process that requires you to first set the <code>TransitEncryptionMode</code> to <code>preferred</code>, after that you can set <code>TransitEncryptionMode</code> to <code>required</code>.</p> <p>This process will not trigger the replacement of the replication group.</p>',
    ),
  ),
  'ClusterMode?': type(ClusterModeSchema).and(
    type('unknown').describe(
      'Enabled or Disabled. To modify cluster mode from Disabled to Enabled, you must first set the cluster mode to Compatible. Compatible mode allows your Redis clients to connect using both cluster mode enabled and cluster mode disabled. After you migrate all Redis clients to use cluster mode enabled, you can then complete cluster mode configuration and set the cluster mode to Enabled.',
    ),
  ),
}).describe('Represents the input of a <code>CreateReplicationGroup</code> operation.')

export type CreateReplicationGroupMessage = typeof CreateReplicationGroupMessageSchema.infer

export const CreateSnapshotMessageSchema = type({
  'ReplicationGroupId?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier of an existing replication group. The snapshot is created from this replication group.',
    ),
  ),
  'CacheClusterId?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier of an existing cluster. The snapshot is created from this cluster.',
    ),
  ),
  SnapshotName: type(StringSchema).and(
    type('unknown').describe('A name for the snapshot being created.'),
  ),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe('The ID of the KMS key used to encrypt the snapshot.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of tags to be added to this resource. A tag is a key-value pair. A tag key must be accompanied by a tag value, although null is accepted.',
    ),
  ),
}).describe('Represents the input of a <code>CreateSnapshot</code> operation.')

export type CreateSnapshotMessage = typeof CreateSnapshotMessageSchema.infer

export const UserIdListInputSchema = type(type(UserIdSchema).array()).and(type('unknown[] >= 1'))

export type UserIdListInput = typeof UserIdListInputSchema.infer

export const CreateUserGroupMessageSchema = type({
  UserGroupId: type(StringSchema).and(type('unknown').describe('The ID of the user group.')),
  Engine: type(EngineTypeSchema).and(
    type('unknown').describe('The current supported value is Redis. '),
  ),
  'UserIds?': type(UserIdListInputSchema).and(
    type('unknown').describe('The list of user IDs that belong to the user group.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of tags to be added to this resource. A tag is a key-value pair. A tag key must be accompanied by a tag value, although null is accepted.',
    ),
  ),
})

export type CreateUserGroupMessage = typeof CreateUserGroupMessageSchema.infer

export const UserNameSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type UserName = typeof UserNameSchema.infer

export const CreateUserMessageSchema = type({
  UserId: type(UserIdSchema).and(type('unknown').describe('The ID of the user.')),
  UserName: type(UserNameSchema).and(type('unknown').describe('The username of the user.')),
  Engine: type(EngineTypeSchema).and(
    type('unknown').describe('The current supported value is Redis. '),
  ),
  'Passwords?': type(PasswordListInputSchema).and(
    type('unknown').describe(
      'Passwords used for this user. You can create up to two passwords for each user.',
    ),
  ),
  AccessString: type(AccessStringSchema).and(
    type('unknown').describe('Access permissions string used for this user.'),
  ),
  'NoPasswordRequired?': type(BooleanOptionalSchema).and(
    type('unknown').describe('Indicates a password is not required for this user.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of tags to be added to this resource. A tag is a key-value pair. A tag key must be accompanied by a tag value, although null is accepted.',
    ),
  ),
  'AuthenticationMode?': type(AuthenticationModeSchema).and(
    type('unknown').describe('Specifies how to authenticate the user.'),
  ),
})

export type CreateUserMessage = typeof CreateUserMessageSchema.infer

export const CustomerNodeEndpointListSchema = type(CustomerNodeEndpointSchema).array()

export type CustomerNodeEndpointList = typeof CustomerNodeEndpointListSchema.infer

export const GlobalNodeGroupIdListSchema = type(type(StringSchema).and('unknown')).array()

export type GlobalNodeGroupIdList = typeof GlobalNodeGroupIdListSchema.infer

export const DecreaseNodeGroupsInGlobalReplicationGroupMessageSchema = type({
  GlobalReplicationGroupId: type(StringSchema).and(
    type('unknown').describe('The name of the Global datastore'),
  ),
  NodeGroupCount: type(IntegerSchema).and(
    type('unknown').describe(
      'The number of node groups (shards) that results from the modification of the shard configuration',
    ),
  ),
  'GlobalNodeGroupsToRemove?': type(GlobalNodeGroupIdListSchema).and(
    type('unknown').describe(
      'If the value of NodeGroupCount is less than the current number of node groups (shards), then either NodeGroupsToRemove or NodeGroupsToRetain is required. GlobalNodeGroupsToRemove is a list of NodeGroupIds to remove from the cluster. ElastiCache for Redis will attempt to remove all node groups listed by GlobalNodeGroupsToRemove from the cluster. ',
    ),
  ),
  'GlobalNodeGroupsToRetain?': type(GlobalNodeGroupIdListSchema).and(
    type('unknown').describe(
      'If the value of NodeGroupCount is less than the current number of node groups (shards), then either NodeGroupsToRemove or NodeGroupsToRetain is required. GlobalNodeGroupsToRetain is a list of NodeGroupIds to retain from the cluster. ElastiCache for Redis will attempt to retain all node groups listed by GlobalNodeGroupsToRetain from the cluster. ',
    ),
  ),
  ApplyImmediately: type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates that the shard reconfiguration process begins immediately. At present, the only permitted value for this parameter is true. ',
    ),
  ),
})

export type DecreaseNodeGroupsInGlobalReplicationGroupMessage =
  typeof DecreaseNodeGroupsInGlobalReplicationGroupMessageSchema.infer

export const ReplicaConfigurationListSchema = type(
  type(ConfigureShardSchema).and('unknown'),
).array()

export type ReplicaConfigurationList = typeof ReplicaConfigurationListSchema.infer

export const RemoveReplicasListSchema = type(StringSchema).array()

export type RemoveReplicasList = typeof RemoveReplicasListSchema.infer

export const DecreaseReplicaCountMessageSchema = type({
  ReplicationGroupId: type(StringSchema).and(
    type('unknown').describe(
      'The id of the replication group from which you want to remove replica nodes.',
    ),
  ),
  'NewReplicaCount?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      "<p>The number of read replica nodes you want at the completion of this operation. For Redis (cluster mode disabled) replication groups, this is the number of replica nodes in the replication group. For Redis (cluster mode enabled) replication groups, this is the number of replica nodes in each of the replication group's node groups.</p> <p>The minimum number of replicas in a shard or replication group is:</p> <ul> <li> <p>Redis (cluster mode disabled)</p> <ul> <li> <p>If Multi-AZ is enabled: 1</p> </li> <li> <p>If Multi-AZ is not enabled: 0</p> </li> </ul> </li> <li> <p>Redis (cluster mode enabled): 0 (though you will not be able to failover to a replica if your primary node fails)</p> </li> </ul>",
    ),
  ),
  'ReplicaConfiguration?': type(ReplicaConfigurationListSchema).and(
    type('unknown').describe(
      'A list of <code>ConfigureShard</code> objects that can be used to configure each shard in a Redis (cluster mode enabled) replication group. The <code>ConfigureShard</code> has three members: <code>NewReplicaCount</code>, <code>NodeGroupId</code>, and <code>PreferredAvailabilityZones</code>.',
    ),
  ),
  'ReplicasToRemove?': type(RemoveReplicasListSchema).and(
    type('unknown').describe(
      'A list of the node ids to remove from the replication group or node group (shard).',
    ),
  ),
  ApplyImmediately: type(BooleanSchema).and(
    type('unknown').describe(
      'If <code>True</code>, the number of replica nodes is decreased immediately. <code>ApplyImmediately=False</code> is not currently supported.',
    ),
  ),
})

export type DecreaseReplicaCountMessage = typeof DecreaseReplicaCountMessageSchema.infer

export const DeleteCacheClusterMessageSchema = type({
  CacheClusterId: type(StringSchema).and(
    type('unknown').describe(
      'The cluster identifier for the cluster to be deleted. This parameter is not case sensitive.',
    ),
  ),
  'FinalSnapshotIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The user-supplied name of a final cluster snapshot. This is the unique name that identifies the snapshot. ElastiCache creates the snapshot, and then deletes the cluster immediately afterward.',
    ),
  ),
}).describe('Represents the input of a <code>DeleteCacheCluster</code> operation.')

export type DeleteCacheClusterMessage = typeof DeleteCacheClusterMessageSchema.infer

export const DeleteCacheParameterGroupMessageSchema = type({
  CacheParameterGroupName: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the cache parameter group to delete.</p> <note> <p>The specified cache security group must not be associated with any clusters.</p> </note>',
    ),
  ),
}).describe('Represents the input of a <code>DeleteCacheParameterGroup</code> operation.')

export type DeleteCacheParameterGroupMessage = typeof DeleteCacheParameterGroupMessageSchema.infer

export const DeleteCacheSecurityGroupMessageSchema = type({
  CacheSecurityGroupName: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the cache security group to delete.</p> <note> <p>You cannot delete the default security group.</p> </note>',
    ),
  ),
}).describe('Represents the input of a <code>DeleteCacheSecurityGroup</code> operation.')

export type DeleteCacheSecurityGroupMessage = typeof DeleteCacheSecurityGroupMessageSchema.infer

export const DeleteCacheSubnetGroupMessageSchema = type({
  CacheSubnetGroupName: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the cache subnet group to delete.</p> <p>Constraints: Must contain no more than 255 alphanumeric characters or hyphens.</p>',
    ),
  ),
}).describe('Represents the input of a <code>DeleteCacheSubnetGroup</code> operation.')

export type DeleteCacheSubnetGroupMessage = typeof DeleteCacheSubnetGroupMessageSchema.infer

export const DeleteGlobalReplicationGroupMessageSchema = type({
  GlobalReplicationGroupId: type(StringSchema).and(
    type('unknown').describe('The name of the Global datastore'),
  ),
  RetainPrimaryReplicationGroup: type(BooleanSchema).and(
    type('unknown').describe(
      'The primary replication group is retained as a standalone replication group. ',
    ),
  ),
})

export type DeleteGlobalReplicationGroupMessage =
  typeof DeleteGlobalReplicationGroupMessageSchema.infer

export const DeleteReplicationGroupMessageSchema = type({
  ReplicationGroupId: type(StringSchema).and(
    type('unknown').describe(
      'The identifier for the cluster to be deleted. This parameter is not case sensitive.',
    ),
  ),
  'RetainPrimaryCluster?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'If set to <code>true</code>, all of the read replicas are deleted, but the primary node is retained.',
    ),
  ),
  'FinalSnapshotIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The name of a final node group (shard) snapshot. ElastiCache creates the snapshot from the primary node in the cluster, rather than one of the replicas; this is to ensure that it captures the freshest data. After the final snapshot is taken, the replication group is immediately deleted.',
    ),
  ),
}).describe('Represents the input of a <code>DeleteReplicationGroup</code> operation.')

export type DeleteReplicationGroupMessage = typeof DeleteReplicationGroupMessageSchema.infer

export const DeleteSnapshotMessageSchema = type({
  SnapshotName: type(StringSchema).and(
    type('unknown').describe('The name of the snapshot to be deleted.'),
  ),
}).describe('Represents the input of a <code>DeleteSnapshot</code> operation.')

export type DeleteSnapshotMessage = typeof DeleteSnapshotMessageSchema.infer

export const DeleteUserGroupMessageSchema = type({
  UserGroupId: type(StringSchema).and(type('unknown').describe('The ID of the user group.')),
})

export type DeleteUserGroupMessage = typeof DeleteUserGroupMessageSchema.infer

export const DeleteUserMessageSchema = type({
  UserId: type(UserIdSchema).and(type('unknown').describe('The ID of the user.')),
})

export type DeleteUserMessage = typeof DeleteUserMessageSchema.infer

export const DescribeCacheClustersMessageSchema = type({
  'CacheClusterId?': type(StringSchema).and(
    type('unknown').describe(
      "The user-supplied cluster identifier. If this parameter is specified, only information about that specific cluster is returned. This parameter isn't case sensitive.",
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
  'ShowCacheNodeInfo?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'An optional flag that can be included in the <code>DescribeCacheCluster</code> request to retrieve information about the individual cache nodes.',
    ),
  ),
  'ShowCacheClustersNotInReplicationGroups?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'An optional flag that can be included in the <code>DescribeCacheCluster</code> request to show only nodes (API/CLI: clusters) that are not members of a replication group. In practice, this mean Memcached and single node Redis clusters.',
    ),
  ),
}).describe('Represents the input of a <code>DescribeCacheClusters</code> operation.')

export type DescribeCacheClustersMessage = typeof DescribeCacheClustersMessageSchema.infer

export const DescribeCacheEngineVersionsMessageSchema = type({
  'Engine?': type(StringSchema).and(
    type('unknown').describe(
      'The cache engine to return. Valid values: <code>memcached</code> | <code>redis</code> ',
    ),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The cache engine version to return.</p> <p>Example: <code>1.4.14</code> </p>',
    ),
  ),
  'CacheParameterGroupFamily?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of a specific cache parameter group family to return details for.</p> <p>Valid values are: <code>memcached1.4</code> | <code>memcached1.5</code> | <code>memcached1.6</code> | <code>redis2.6</code> | <code>redis2.8</code> | <code>redis3.2</code> | <code>redis4.0</code> | <code>redis5.0</code> | <code>redis6.x</code> | <code>redis6.2</code> | <code>redis7</code> </p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 alphanumeric characters</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul>',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
  'DefaultOnly?': type(BooleanSchema).and(
    type('unknown').describe(
      'If <code>true</code>, specifies that only the default version of the specified engine or engine and major version combination is to be returned.',
    ),
  ),
}).describe('Represents the input of a <code>DescribeCacheEngineVersions</code> operation.')

export type DescribeCacheEngineVersionsMessage =
  typeof DescribeCacheEngineVersionsMessageSchema.infer

export const DescribeCacheParameterGroupsMessageSchema = type({
  'CacheParameterGroupName?': type(StringSchema).and(
    type('unknown').describe('The name of a specific cache parameter group to return details for.'),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
}).describe('Represents the input of a <code>DescribeCacheParameterGroups</code> operation.')

export type DescribeCacheParameterGroupsMessage =
  typeof DescribeCacheParameterGroupsMessageSchema.infer

export const DescribeCacheParametersMessageSchema = type({
  CacheParameterGroupName: type(StringSchema).and(
    type('unknown').describe('The name of a specific cache parameter group to return details for.'),
  ),
  'Source?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The parameter types to return.</p> <p>Valid values: <code>user</code> | <code>system</code> | <code>engine-default</code> </p>',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
}).describe('Represents the input of a <code>DescribeCacheParameters</code> operation.')

export type DescribeCacheParametersMessage = typeof DescribeCacheParametersMessageSchema.infer

export const DescribeCacheSecurityGroupsMessageSchema = type({
  'CacheSecurityGroupName?': type(StringSchema).and(
    type('unknown').describe('The name of the cache security group to return details for.'),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
}).describe('Represents the input of a <code>DescribeCacheSecurityGroups</code> operation.')

export type DescribeCacheSecurityGroupsMessage =
  typeof DescribeCacheSecurityGroupsMessageSchema.infer

export const DescribeCacheSubnetGroupsMessageSchema = type({
  'CacheSubnetGroupName?': type(StringSchema).and(
    type('unknown').describe('The name of the cache subnet group to return details for.'),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
}).describe('Represents the input of a <code>DescribeCacheSubnetGroups</code> operation.')

export type DescribeCacheSubnetGroupsMessage = typeof DescribeCacheSubnetGroupsMessageSchema.infer

export const DescribeEngineDefaultParametersMessageSchema = type({
  CacheParameterGroupFamily: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the cache parameter group family.</p> <p>Valid values are: <code>memcached1.4</code> | <code>memcached1.5</code> | <code>memcached1.6</code> | <code>redis2.6</code> | <code>redis2.8</code> | <code>redis3.2</code> | <code>redis4.0</code> | <code>redis5.0</code> | <code>redis6.x</code> | <code>redis6.2</code> | <code>redis7</code> </p>',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
}).describe('Represents the input of a <code>DescribeEngineDefaultParameters</code> operation.')

export type DescribeEngineDefaultParametersMessage =
  typeof DescribeEngineDefaultParametersMessageSchema.infer

export const DescribeEventsMessageSchema = type({
  'SourceIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier of the event source for which events are returned. If not specified, all sources are included in the response.',
    ),
  ),
  'SourceType?': type(SourceTypeSchema).and(
    type('unknown').describe(
      'The event source to retrieve events for. If no value is specified, all events are returned.',
    ),
  ),
  'StartTime?': type(TStampSchema).and(
    type('unknown').describe(
      '<p>The beginning of the time interval to retrieve events for, specified in ISO 8601 format.</p> <p> <b>Example:</b> 2017-03-30T07:03:49.555Z</p>',
    ),
  ),
  'EndTime?': type(TStampSchema).and(
    type('unknown').describe(
      '<p>The end of the time interval for which to retrieve events, specified in ISO 8601 format.</p> <p> <b>Example:</b> 2017-03-30T07:03:49.555Z</p>',
    ),
  ),
  'Duration?': type(IntegerOptionalSchema).and(
    type('unknown').describe('The number of minutes worth of events to retrieve.'),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
}).describe('Represents the input of a <code>DescribeEvents</code> operation.')

export type DescribeEventsMessage = typeof DescribeEventsMessageSchema.infer

export const DescribeGlobalReplicationGroupsMessageSchema = type({
  'GlobalReplicationGroupId?': type(StringSchema).and(
    type('unknown').describe('The name of the Global datastore'),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The maximum number of records to include in the response. If more records exist than the specified MaxRecords value, a marker is included in the response so that the remaining results can be retrieved. ',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
    ),
  ),
  'ShowMemberInfo?': type(BooleanOptionalSchema).and(
    type('unknown').describe('Returns the list of members that comprise the Global datastore.'),
  ),
})

export type DescribeGlobalReplicationGroupsMessage =
  typeof DescribeGlobalReplicationGroupsMessageSchema.infer

export const DescribeReplicationGroupsMessageSchema = type({
  'ReplicationGroupId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier for the replication group to be described. This parameter is not case sensitive.</p> <p>If you do not specify this parameter, information about all replication groups is returned.</p>',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
}).describe('Represents the input of a <code>DescribeReplicationGroups</code> operation.')

export type DescribeReplicationGroupsMessage = typeof DescribeReplicationGroupsMessageSchema.infer

export const DescribeReservedCacheNodesMessageSchema = type({
  'ReservedCacheNodeId?': type(StringSchema).and(
    type('unknown').describe(
      'The reserved cache node identifier filter value. Use this parameter to show only the reservation that matches the specified reservation ID.',
    ),
  ),
  'ReservedCacheNodesOfferingId?': type(StringSchema).and(
    type('unknown').describe(
      'The offering identifier filter value. Use this parameter to show only purchased reservations matching the specified offering identifier.',
    ),
  ),
  'CacheNodeType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The cache node type filter value. Use this parameter to show only those reservations matching the specified cache node type.</p> <p>The following node types are supported by ElastiCache. Generally speaking, the current generation types provide more memory and computational power at lower cost when compared to their equivalent previous generation counterparts.</p> <ul> <li> <p>General purpose:</p> <ul> <li> <p>Current generation: </p> <p> <b>M6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward): <code>cache.m6g.large</code>, <code>cache.m6g.xlarge</code>, <code>cache.m6g.2xlarge</code>, <code>cache.m6g.4xlarge</code>, <code>cache.m6g.8xlarge</code>, <code>cache.m6g.12xlarge</code>, <code>cache.m6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>M5 node types:</b> <code>cache.m5.large</code>, <code>cache.m5.xlarge</code>, <code>cache.m5.2xlarge</code>, <code>cache.m5.4xlarge</code>, <code>cache.m5.12xlarge</code>, <code>cache.m5.24xlarge</code> </p> <p> <b>M4 node types:</b> <code>cache.m4.large</code>, <code>cache.m4.xlarge</code>, <code>cache.m4.2xlarge</code>, <code>cache.m4.4xlarge</code>, <code>cache.m4.10xlarge</code> </p> <p> <b>T4g node types</b> (available only for Redis engine version 5.0.6 onward and Memcached engine version 1.5.16 onward): <code>cache.t4g.micro</code>, <code>cache.t4g.small</code>, <code>cache.t4g.medium</code> </p> <p> <b>T3 node types:</b> <code>cache.t3.micro</code>, <code>cache.t3.small</code>, <code>cache.t3.medium</code> </p> <p> <b>T2 node types:</b> <code>cache.t2.micro</code>, <code>cache.t2.small</code>, <code>cache.t2.medium</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>T1 node types:</b> <code>cache.t1.micro</code> </p> <p> <b>M1 node types:</b> <code>cache.m1.small</code>, <code>cache.m1.medium</code>, <code>cache.m1.large</code>, <code>cache.m1.xlarge</code> </p> <p> <b>M3 node types:</b> <code>cache.m3.medium</code>, <code>cache.m3.large</code>, <code>cache.m3.xlarge</code>, <code>cache.m3.2xlarge</code> </p> </li> </ul> </li> <li> <p>Compute optimized:</p> <ul> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>C1 node types:</b> <code>cache.c1.xlarge</code> </p> </li> </ul> </li> <li> <p>Memory optimized:</p> <ul> <li> <p>Current generation: </p> <p> <b>R6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward).</p> <p> <code>cache.r6g.large</code>, <code>cache.r6g.xlarge</code>, <code>cache.r6g.2xlarge</code>, <code>cache.r6g.4xlarge</code>, <code>cache.r6g.8xlarge</code>, <code>cache.r6g.12xlarge</code>, <code>cache.r6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>R5 node types:</b> <code>cache.r5.large</code>, <code>cache.r5.xlarge</code>, <code>cache.r5.2xlarge</code>, <code>cache.r5.4xlarge</code>, <code>cache.r5.12xlarge</code>, <code>cache.r5.24xlarge</code> </p> <p> <b>R4 node types:</b> <code>cache.r4.large</code>, <code>cache.r4.xlarge</code>, <code>cache.r4.2xlarge</code>, <code>cache.r4.4xlarge</code>, <code>cache.r4.8xlarge</code>, <code>cache.r4.16xlarge</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>M2 node types:</b> <code>cache.m2.xlarge</code>, <code>cache.m2.2xlarge</code>, <code>cache.m2.4xlarge</code> </p> <p> <b>R3 node types:</b> <code>cache.r3.large</code>, <code>cache.r3.xlarge</code>, <code>cache.r3.2xlarge</code>, <code>cache.r3.4xlarge</code>, <code>cache.r3.8xlarge</code> </p> </li> </ul> </li> </ul> <p> <b>Additional node type info</b> </p> <ul> <li> <p>All current generation instance types are created in Amazon VPC by default.</p> </li> <li> <p>Redis append-only files (AOF) are not supported for T1 or T2 instances.</p> </li> <li> <p>Redis Multi-AZ with automatic failover is not supported on T1 instances.</p> </li> <li> <p>Redis configuration variables <code>appendonly</code> and <code>appendfsync</code> are not supported on Redis version 2.8.22 and later.</p> </li> </ul>',
    ),
  ),
  'Duration?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The duration filter value, specified in years or seconds. Use this parameter to show only reservations for this duration.</p> <p>Valid Values: <code>1 | 3 | 31536000 | 94608000</code> </p>',
    ),
  ),
  'ProductDescription?': type(StringSchema).and(
    type('unknown').describe(
      'The product description filter value. Use this parameter to show only those reservations matching the specified product description.',
    ),
  ),
  'OfferingType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The offering type filter value. Use this parameter to show only the available offerings matching the specified offering type.</p> <p>Valid values: <code>"Light Utilization"|"Medium Utilization"|"Heavy Utilization"|"All Upfront"|"Partial Upfront"| "No Upfront"</code> </p>',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
}).describe('Represents the input of a <code>DescribeReservedCacheNodes</code> operation.')

export type DescribeReservedCacheNodesMessage = typeof DescribeReservedCacheNodesMessageSchema.infer

export const DescribeReservedCacheNodesOfferingsMessageSchema = type({
  'ReservedCacheNodesOfferingId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The offering identifier filter value. Use this parameter to show only the available offering that matches the specified reservation identifier.</p> <p>Example: <code>438012d3-4052-4cc7-b2e3-8d3372e0e706</code> </p>',
    ),
  ),
  'CacheNodeType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The cache node type filter value. Use this parameter to show only the available offerings matching the specified cache node type.</p> <p>The following node types are supported by ElastiCache. Generally speaking, the current generation types provide more memory and computational power at lower cost when compared to their equivalent previous generation counterparts.</p> <ul> <li> <p>General purpose:</p> <ul> <li> <p>Current generation: </p> <p> <b>M6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward): <code>cache.m6g.large</code>, <code>cache.m6g.xlarge</code>, <code>cache.m6g.2xlarge</code>, <code>cache.m6g.4xlarge</code>, <code>cache.m6g.8xlarge</code>, <code>cache.m6g.12xlarge</code>, <code>cache.m6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>M5 node types:</b> <code>cache.m5.large</code>, <code>cache.m5.xlarge</code>, <code>cache.m5.2xlarge</code>, <code>cache.m5.4xlarge</code>, <code>cache.m5.12xlarge</code>, <code>cache.m5.24xlarge</code> </p> <p> <b>M4 node types:</b> <code>cache.m4.large</code>, <code>cache.m4.xlarge</code>, <code>cache.m4.2xlarge</code>, <code>cache.m4.4xlarge</code>, <code>cache.m4.10xlarge</code> </p> <p> <b>T4g node types</b> (available only for Redis engine version 5.0.6 onward and Memcached engine version 1.5.16 onward): <code>cache.t4g.micro</code>, <code>cache.t4g.small</code>, <code>cache.t4g.medium</code> </p> <p> <b>T3 node types:</b> <code>cache.t3.micro</code>, <code>cache.t3.small</code>, <code>cache.t3.medium</code> </p> <p> <b>T2 node types:</b> <code>cache.t2.micro</code>, <code>cache.t2.small</code>, <code>cache.t2.medium</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>T1 node types:</b> <code>cache.t1.micro</code> </p> <p> <b>M1 node types:</b> <code>cache.m1.small</code>, <code>cache.m1.medium</code>, <code>cache.m1.large</code>, <code>cache.m1.xlarge</code> </p> <p> <b>M3 node types:</b> <code>cache.m3.medium</code>, <code>cache.m3.large</code>, <code>cache.m3.xlarge</code>, <code>cache.m3.2xlarge</code> </p> </li> </ul> </li> <li> <p>Compute optimized:</p> <ul> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>C1 node types:</b> <code>cache.c1.xlarge</code> </p> </li> </ul> </li> <li> <p>Memory optimized:</p> <ul> <li> <p>Current generation: </p> <p> <b>R6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward).</p> <p> <code>cache.r6g.large</code>, <code>cache.r6g.xlarge</code>, <code>cache.r6g.2xlarge</code>, <code>cache.r6g.4xlarge</code>, <code>cache.r6g.8xlarge</code>, <code>cache.r6g.12xlarge</code>, <code>cache.r6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>R5 node types:</b> <code>cache.r5.large</code>, <code>cache.r5.xlarge</code>, <code>cache.r5.2xlarge</code>, <code>cache.r5.4xlarge</code>, <code>cache.r5.12xlarge</code>, <code>cache.r5.24xlarge</code> </p> <p> <b>R4 node types:</b> <code>cache.r4.large</code>, <code>cache.r4.xlarge</code>, <code>cache.r4.2xlarge</code>, <code>cache.r4.4xlarge</code>, <code>cache.r4.8xlarge</code>, <code>cache.r4.16xlarge</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>M2 node types:</b> <code>cache.m2.xlarge</code>, <code>cache.m2.2xlarge</code>, <code>cache.m2.4xlarge</code> </p> <p> <b>R3 node types:</b> <code>cache.r3.large</code>, <code>cache.r3.xlarge</code>, <code>cache.r3.2xlarge</code>, <code>cache.r3.4xlarge</code>, <code>cache.r3.8xlarge</code> </p> </li> </ul> </li> </ul> <p> <b>Additional node type info</b> </p> <ul> <li> <p>All current generation instance types are created in Amazon VPC by default.</p> </li> <li> <p>Redis append-only files (AOF) are not supported for T1 or T2 instances.</p> </li> <li> <p>Redis Multi-AZ with automatic failover is not supported on T1 instances.</p> </li> <li> <p>Redis configuration variables <code>appendonly</code> and <code>appendfsync</code> are not supported on Redis version 2.8.22 and later.</p> </li> </ul>',
    ),
  ),
  'Duration?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Duration filter value, specified in years or seconds. Use this parameter to show only reservations for a given duration.</p> <p>Valid Values: <code>1 | 3 | 31536000 | 94608000</code> </p>',
    ),
  ),
  'ProductDescription?': type(StringSchema).and(
    type('unknown').describe(
      'The product description filter value. Use this parameter to show only the available offerings matching the specified product description.',
    ),
  ),
  'OfferingType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The offering type filter value. Use this parameter to show only the available offerings matching the specified offering type.</p> <p>Valid Values: <code>"Light Utilization"|"Medium Utilization"|"Heavy Utilization" |"All Upfront"|"Partial Upfront"| "No Upfront"</code> </p>',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
}).describe('Represents the input of a <code>DescribeReservedCacheNodesOfferings</code> operation.')

export type DescribeReservedCacheNodesOfferingsMessage =
  typeof DescribeReservedCacheNodesOfferingsMessageSchema.infer

export const ServiceUpdateStatusListSchema = type(type(ServiceUpdateStatusSchema).array()).and(
  type('unknown[] <= 3'),
)

export type ServiceUpdateStatusList = typeof ServiceUpdateStatusListSchema.infer

export const DescribeServiceUpdatesMessageSchema = type({
  'ServiceUpdateName?': type(StringSchema).and(
    type('unknown').describe('The unique ID of the service update'),
  ),
  'ServiceUpdateStatus?': type(ServiceUpdateStatusListSchema).and(
    type('unknown').describe('The status of the service update'),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe('The maximum number of records to include in the response'),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
})

export type DescribeServiceUpdatesMessage = typeof DescribeServiceUpdatesMessageSchema.infer

export const DescribeSnapshotsMessageSchema = type({
  'ReplicationGroupId?': type(StringSchema).and(
    type('unknown').describe(
      'A user-supplied replication group identifier. If this parameter is specified, only snapshots associated with that specific replication group are described.',
    ),
  ),
  'CacheClusterId?': type(StringSchema).and(
    type('unknown').describe(
      'A user-supplied cluster identifier. If this parameter is specified, only snapshots associated with that specific cluster are described.',
    ),
  ),
  'SnapshotName?': type(StringSchema).and(
    type('unknown').describe(
      'A user-supplied name of the snapshot. If this parameter is specified, only this snapshot are described.',
    ),
  ),
  'SnapshotSource?': type(StringSchema).and(
    type('unknown').describe(
      'If set to <code>system</code>, the output shows snapshots that were automatically created by ElastiCache. If set to <code>user</code> the output shows snapshots that were manually created. If omitted, the output shows both automatically and manually created snapshots.',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 50</p> <p>Constraints: minimum 20; maximum 50.</p>',
    ),
  ),
  'ShowNodeGroupConfig?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'A Boolean value which if true, the node group (shard) configuration is included in the snapshot description.',
    ),
  ),
}).describe('Represents the input of a <code>DescribeSnapshotsMessage</code> operation.')

export type DescribeSnapshotsMessage = typeof DescribeSnapshotsMessageSchema.infer

export const TimeRangeFilterSchema = type({
  'StartTime?': type(TStampSchema).and(
    type('unknown').describe('The start time of the time range filter'),
  ),
  'EndTime?': type(TStampSchema).and(
    type('unknown').describe('The end time of the time range filter'),
  ),
}).describe(
  'Filters update actions from the service updates that are in available status during the time range.',
)

export type TimeRangeFilter = typeof TimeRangeFilterSchema.infer

export const UpdateActionStatusListSchema = type(type(UpdateActionStatusSchema).array()).and(
  type('unknown[] <= 9'),
)

export type UpdateActionStatusList = typeof UpdateActionStatusListSchema.infer

export const DescribeUpdateActionsMessageSchema = type({
  'ServiceUpdateName?': type(StringSchema).and(
    type('unknown').describe('The unique ID of the service update'),
  ),
  'ReplicationGroupIds?': type(ReplicationGroupIdListSchema).and(
    type('unknown').describe('The replication group IDs'),
  ),
  'CacheClusterIds?': type(CacheClusterIdListSchema).and(
    type('unknown').describe('The cache cluster IDs'),
  ),
  'Engine?': type(StringSchema).and(
    type('unknown').describe(
      'The Elasticache engine to which the update applies. Either Redis or Memcached ',
    ),
  ),
  'ServiceUpdateStatus?': type(ServiceUpdateStatusListSchema).and(
    type('unknown').describe('The status of the service update'),
  ),
  'ServiceUpdateTimeRange?': type(TimeRangeFilterSchema).and(
    type('unknown').describe(
      'The range of time specified to search for service updates that are in available status',
    ),
  ),
  'UpdateActionStatus?': type(UpdateActionStatusListSchema).and(
    type('unknown').describe('The status of the update action.'),
  ),
  'ShowNodeLevelUpdateStatus?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Dictates whether to include node level update status in the response ',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe('The maximum number of records to include in the response'),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
})

export type DescribeUpdateActionsMessage = typeof DescribeUpdateActionsMessageSchema.infer

export const DescribeUserGroupsMessageSchema = type({
  'UserGroupId?': type(StringSchema).and(type('unknown').describe('The ID of the user group.')),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The maximum number of records to include in the response. If more records exist than the specified MaxRecords value, a marker is included in the response so that the remaining results can be retrieved. ',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by MaxRecords. &gt;',
    ),
  ),
})

export type DescribeUserGroupsMessage = typeof DescribeUserGroupsMessageSchema.infer

export const FilterListSchema = type(FilterSchema).array()

export type FilterList = typeof FilterListSchema.infer

export const DescribeUsersMessageSchema = type({
  'Engine?': type(EngineTypeSchema).and(type('unknown').describe('The Redis engine. ')),
  'UserId?': type(UserIdSchema).and(type('unknown').describe('The ID of the user.')),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe('Filter to determine the list of User IDs to return.'),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The maximum number of records to include in the response. If more records exist than the specified MaxRecords value, a marker is included in the response so that the remaining results can be retrieved. ',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by MaxRecords. &gt;',
    ),
  ),
})

export type DescribeUsersMessage = typeof DescribeUsersMessageSchema.infer

export const DisassociateGlobalReplicationGroupMessageSchema = type({
  GlobalReplicationGroupId: type(StringSchema).and(
    type('unknown').describe('The name of the Global datastore'),
  ),
  ReplicationGroupId: type(StringSchema).and(
    type('unknown').describe(
      'The name of the secondary cluster you wish to remove from the Global datastore',
    ),
  ),
  ReplicationGroupRegion: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon region of secondary cluster you wish to remove from the Global datastore',
    ),
  ),
})

export type DisassociateGlobalReplicationGroupMessage =
  typeof DisassociateGlobalReplicationGroupMessageSchema.infer

export const FailoverGlobalReplicationGroupMessageSchema = type({
  GlobalReplicationGroupId: type(StringSchema).and(
    type('unknown').describe('The name of the Global datastore'),
  ),
  PrimaryRegion: type(StringSchema).and(
    type('unknown').describe('The Amazon region of the primary cluster of the Global datastore'),
  ),
  PrimaryReplicationGroupId: type(StringSchema).and(
    type('unknown').describe('The name of the primary replication group'),
  ),
})

export type FailoverGlobalReplicationGroupMessage =
  typeof FailoverGlobalReplicationGroupMessageSchema.infer

export const RegionalConfigurationListSchema = type(
  type(RegionalConfigurationSchema).and('unknown'),
).array()

export type RegionalConfigurationList = typeof RegionalConfigurationListSchema.infer

export const IncreaseNodeGroupsInGlobalReplicationGroupMessageSchema = type({
  GlobalReplicationGroupId: type(StringSchema).and(
    type('unknown').describe('The name of the Global datastore'),
  ),
  NodeGroupCount: type(IntegerSchema).and(
    type('unknown').describe('The number of node groups you wish to add'),
  ),
  'RegionalConfigurations?': type(RegionalConfigurationListSchema).and(
    type('unknown').describe(
      'Describes the replication group IDs, the Amazon regions where they are stored and the shard configuration for each that comprise the Global datastore',
    ),
  ),
  ApplyImmediately: type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates that the process begins immediately. At present, the only permitted value for this parameter is true.',
    ),
  ),
})

export type IncreaseNodeGroupsInGlobalReplicationGroupMessage =
  typeof IncreaseNodeGroupsInGlobalReplicationGroupMessageSchema.infer

export const IncreaseReplicaCountMessageSchema = type({
  ReplicationGroupId: type(StringSchema).and(
    type('unknown').describe(
      'The id of the replication group to which you want to add replica nodes.',
    ),
  ),
  'NewReplicaCount?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      "The number of read replica nodes you want at the completion of this operation. For Redis (cluster mode disabled) replication groups, this is the number of replica nodes in the replication group. For Redis (cluster mode enabled) replication groups, this is the number of replica nodes in each of the replication group's node groups.",
    ),
  ),
  'ReplicaConfiguration?': type(ReplicaConfigurationListSchema).and(
    type('unknown').describe(
      'A list of <code>ConfigureShard</code> objects that can be used to configure each shard in a Redis (cluster mode enabled) replication group. The <code>ConfigureShard</code> has three members: <code>NewReplicaCount</code>, <code>NodeGroupId</code>, and <code>PreferredAvailabilityZones</code>.',
    ),
  ),
  ApplyImmediately: type(BooleanSchema).and(
    type('unknown').describe(
      'If <code>True</code>, the number of replica nodes is increased immediately. <code>ApplyImmediately=False</code> is not currently supported.',
    ),
  ),
})

export type IncreaseReplicaCountMessage = typeof IncreaseReplicaCountMessageSchema.infer

export const KeyListSchema = type(StringSchema).array()

export type KeyList = typeof KeyListSchema.infer

export const ListAllowedNodeTypeModificationsMessageSchema = type({
  'CacheClusterId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the cluster you want to scale up to a larger node instanced type. ElastiCache uses the cluster id to identify the current node type of this cluster and from that to create a list of node types you can scale up to.</p> <important> <p>You must provide a value for either the <code>CacheClusterId</code> or the <code>ReplicationGroupId</code>.</p> </important>',
    ),
  ),
  'ReplicationGroupId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the replication group want to scale up to a larger node type. ElastiCache uses the replication group id to identify the current node type being used by this replication group, and from that to create a list of node types you can scale up to.</p> <important> <p>You must provide a value for either the <code>CacheClusterId</code> or the <code>ReplicationGroupId</code>.</p> </important>',
    ),
  ),
}).describe('The input parameters for the <code>ListAllowedNodeTypeModifications</code> operation.')

export type ListAllowedNodeTypeModificationsMessage =
  typeof ListAllowedNodeTypeModificationsMessageSchema.infer

export const ListTagsForResourceMessageSchema = type({
  ResourceName: type(StringSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the resource for which you want the list of tags, for example <code>arn:aws:elasticache:us-west-2:0123456789:cluster:myCluster</code> or <code>arn:aws:elasticache:us-west-2:0123456789:snapshot:mySnapshot</code>.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.</p>',
    ),
  ),
}).describe('The input parameters for the <code>ListTagsForResource</code> operation.')

export type ListTagsForResourceMessage = typeof ListTagsForResourceMessageSchema.infer

export const ModifyCacheClusterMessageSchema = type({
  CacheClusterId: type(StringSchema).and(
    type('unknown').describe('The cluster identifier. This value is stored as a lowercase string.'),
  ),
  'NumCacheNodes?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      "<p>The number of cache nodes that the cluster should have. If the value for <code>NumCacheNodes</code> is greater than the sum of the number of current cache nodes and the number of cache nodes pending creation (which may be zero), more nodes are added. If the value is less than the number of existing cache nodes, nodes are removed. If the value is equal to the number of current cache nodes, any pending add or remove requests are canceled.</p> <p>If you are removing cache nodes, you must use the <code>CacheNodeIdsToRemove</code> parameter to provide the IDs of the specific cache nodes to remove.</p> <p>For clusters running Redis, this value must be 1. For clusters running Memcached, this value must be between 1 and 40.</p> <note> <p>Adding or removing Memcached cache nodes can be applied immediately or as a pending operation (see <code>ApplyImmediately</code>).</p> <p>A pending operation to modify the number of cache nodes in a cluster during its maintenance window, whether by adding or removing nodes in accordance with the scale out architecture, is not queued. The customer's latest request to add or remove nodes to the cluster overrides any previous pending operations to modify the number of cache nodes in the cluster. For example, a request to remove 2 nodes would override a previous pending operation to remove 3 nodes. Similarly, a request to add 2 nodes would override a previous pending operation to remove 3 nodes and vice versa. As Memcached cache nodes may now be provisioned in different Availability Zones with flexible cache node placement, a request to add nodes does not automatically override a previous pending operation to add nodes. The customer can modify the previous pending operation to add more nodes or explicitly cancel the pending request and retry the new request. To cancel pending operations to modify the number of cache nodes in a cluster, use the <code>ModifyCacheCluster</code> request and set <code>NumCacheNodes</code> equal to the number of cache nodes currently in the cluster.</p> </note>",
    ),
  ),
  'CacheNodeIdsToRemove?': type(CacheNodeIdsListSchema).and(
    type('unknown').describe(
      '<p>A list of cache node IDs to be removed. A node ID is a numeric identifier (0001, 0002, etc.). This parameter is only valid when <code>NumCacheNodes</code> is less than the existing number of cache nodes. The number of cache node IDs supplied in this parameter must match the difference between the existing number of cache nodes in the cluster or pending cache nodes, whichever is greater, and the value of <code>NumCacheNodes</code> in the request.</p> <p>For example: If you have 3 active cache nodes, 7 pending cache nodes, and the number of cache nodes in this <code>ModifyCacheCluster</code> call is 5, you must list 2 (7 - 5) cache node IDs to remove.</p>',
    ),
  ),
  'AZMode?': type(AZModeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether the new nodes in this Memcached cluster are all created in a single Availability Zone or created across multiple Availability Zones.</p> <p>Valid values: <code>single-az</code> | <code>cross-az</code>.</p> <p>This option is only supported for Memcached clusters.</p> <note> <p>You cannot specify <code>single-az</code> if the Memcached cluster already has cache nodes in different Availability Zones. If <code>cross-az</code> is specified, existing Memcached nodes remain in their current Availability Zone.</p> <p>Only newly created nodes are located in different Availability Zones. </p> </note>',
    ),
  ),
  'NewAvailabilityZones?': type(PreferredAvailabilityZoneListSchema).and(
    type('unknown').describe(
      '<note> <p>This option is only supported on Memcached clusters.</p> </note> <p>The list of Availability Zones where the new Memcached cache nodes are created.</p> <p>This parameter is only valid when <code>NumCacheNodes</code> in the request is greater than the sum of the number of active cache nodes and the number of cache nodes pending creation (which may be zero). The number of Availability Zones supplied in this list must match the cache nodes being added in this request.</p> <p>Scenarios:</p> <ul> <li> <p> <b>Scenario 1:</b> You have 3 active nodes and wish to add 2 nodes. Specify <code>NumCacheNodes=5</code> (3 + 2) and optionally specify two Availability Zones for the two new nodes.</p> </li> <li> <p> <b>Scenario 2:</b> You have 3 active nodes and 2 nodes pending creation (from the scenario 1 call) and want to add 1 more node. Specify <code>NumCacheNodes=6</code> ((3 + 2) + 1) and optionally specify an Availability Zone for the new node.</p> </li> <li> <p> <b>Scenario 3:</b> You want to cancel all pending operations. Specify <code>NumCacheNodes=3</code> to cancel all pending operations.</p> </li> </ul> <p>The Availability Zone placement of nodes pending creation cannot be modified. If you wish to cancel any nodes pending creation, add 0 nodes by setting <code>NumCacheNodes</code> to the number of current nodes.</p> <p>If <code>cross-az</code> is specified, existing Memcached nodes remain in their current Availability Zone. Only newly created nodes can be located in different Availability Zones. For guidance on how to move existing Memcached nodes to different Availability Zones, see the <b>Availability Zone Considerations</b> section of <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/mem-ug/CacheNodes.SupportedTypes.html">Cache Node Considerations for Memcached</a>.</p> <p> <b>Impact of new add/remove requests upon pending requests</b> </p> <ul> <li> <p>Scenario-1</p> <ul> <li> <p>Pending Action: Delete</p> </li> <li> <p>New Request: Delete</p> </li> <li> <p>Result: The new delete, pending or immediate, replaces the pending delete.</p> </li> </ul> </li> <li> <p>Scenario-2</p> <ul> <li> <p>Pending Action: Delete</p> </li> <li> <p>New Request: Create</p> </li> <li> <p>Result: The new create, pending or immediate, replaces the pending delete.</p> </li> </ul> </li> <li> <p>Scenario-3</p> <ul> <li> <p>Pending Action: Create</p> </li> <li> <p>New Request: Delete</p> </li> <li> <p>Result: The new delete, pending or immediate, replaces the pending create.</p> </li> </ul> </li> <li> <p>Scenario-4</p> <ul> <li> <p>Pending Action: Create</p> </li> <li> <p>New Request: Create</p> </li> <li> <p>Result: The new create is added to the pending create.</p> <important> <p> <b>Important:</b> If the new create request is <b>Apply Immediately - Yes</b>, all creates are performed immediately. If the new create request is <b>Apply Immediately - No</b>, all creates are pending.</p> </important> </li> </ul> </li> </ul>',
    ),
  ),
  'CacheSecurityGroupNames?': type(CacheSecurityGroupNameListSchema).and(
    type('unknown').describe(
      '<p>A list of cache security group names to authorize on this cluster. This change is asynchronously applied as soon as possible.</p> <p>You can use this parameter only with clusters that are created outside of an Amazon Virtual Private Cloud (Amazon VPC).</p> <p>Constraints: Must contain no more than 255 alphanumeric characters. Must not be "Default".</p>',
    ),
  ),
  'SecurityGroupIds?': type(SecurityGroupIdsListSchema).and(
    type('unknown').describe(
      '<p>Specifies the VPC Security Groups associated with the cluster.</p> <p>This parameter can be used only with clusters that are created in an Amazon Virtual Private Cloud (Amazon VPC).</p>',
    ),
  ),
  'PreferredMaintenanceWindow?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the weekly time range during which maintenance on the cluster is performed. It is specified as a range in the format ddd:hh24:mi-ddd:hh24:mi (24H Clock UTC). The minimum maintenance window is a 60 minute period.</p> <p>Valid values for <code>ddd</code> are:</p> <ul> <li> <p> <code>sun</code> </p> </li> <li> <p> <code>mon</code> </p> </li> <li> <p> <code>tue</code> </p> </li> <li> <p> <code>wed</code> </p> </li> <li> <p> <code>thu</code> </p> </li> <li> <p> <code>fri</code> </p> </li> <li> <p> <code>sat</code> </p> </li> </ul> <p>Example: <code>sun:23:00-mon:01:30</code> </p>',
    ),
  ),
  'NotificationTopicArn?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the Amazon SNS topic to which notifications are sent.</p> <note> <p>The Amazon SNS topic owner must be same as the cluster owner.</p> </note>',
    ),
  ),
  'CacheParameterGroupName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the cache parameter group to apply to this cluster. This change is asynchronously applied as soon as possible for parameters when the <code>ApplyImmediately</code> parameter is specified as <code>true</code> for this request.',
    ),
  ),
  'NotificationTopicStatus?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The status of the Amazon SNS notification topic. Notifications are sent only if the status is <code>active</code>.</p> <p>Valid values: <code>active</code> | <code>inactive</code> </p>',
    ),
  ),
  'ApplyImmediately?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>If <code>true</code>, this parameter causes the modifications in this request and any pending modifications to be applied, asynchronously and as soon as possible, regardless of the <code>PreferredMaintenanceWindow</code> setting for the cluster.</p> <p>If <code>false</code>, changes to the cluster are applied on the next maintenance reboot, or the next failure reboot, whichever occurs first.</p> <important> <p>If you perform a <code>ModifyCacheCluster</code> before a pending modification is applied, the pending modification is replaced by the newer modification.</p> </important> <p>Valid values: <code>true</code> | <code>false</code> </p> <p>Default: <code>false</code> </p>',
    ),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The upgraded version of the cache engine to be run on the cache nodes.</p> <p> <b>Important:</b> You can upgrade to a newer engine version (see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/SelectEngine.html#VersionManagement">Selecting a Cache Engine and Version</a>), but you cannot downgrade to an earlier engine version. If you want to use an earlier engine version, you must delete the existing cluster and create it anew with the earlier engine version. </p>',
    ),
  ),
  'AutoMinorVersionUpgrade?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      ' If you are running Redis engine version 6.0 or later, set this parameter to yes if you want to opt-in to the next auto minor version upgrade campaign. This parameter is disabled for previous versions.  ',
    ),
  ),
  'SnapshotRetentionLimit?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The number of days for which ElastiCache retains automatic cluster snapshots before deleting them. For example, if you set <code>SnapshotRetentionLimit</code> to 5, a snapshot that was taken today is retained for 5 days before being deleted.</p> <note> <p>If the value of <code>SnapshotRetentionLimit</code> is set to zero (0), backups are turned off.</p> </note>',
    ),
  ),
  'SnapshotWindow?': type(StringSchema).and(
    type('unknown').describe(
      'The daily time range (in UTC) during which ElastiCache begins taking a daily snapshot of your cluster. ',
    ),
  ),
  'CacheNodeType?': type(StringSchema).and(
    type('unknown').describe('A valid cache node type that you want to scale this cluster up to.'),
  ),
  'AuthToken?': type(StringSchema).and(
    type('unknown').describe(
      "<p>Reserved parameter. The password used to access a password protected server. This parameter must be specified with the <code>auth-token-update</code> parameter. Password constraints:</p> <ul> <li> <p>Must be only printable ASCII characters</p> </li> <li> <p>Must be at least 16 characters and no more than 128 characters in length</p> </li> <li> <p>Cannot contain any of the following characters: '/', '\"', or '@', '%'</p> </li> </ul> <p> For more information, see AUTH password at <a href=\"http://redis.io/commands/AUTH\">AUTH</a>.</p>",
    ),
  ),
  'AuthTokenUpdateStrategy?': type(AuthTokenUpdateStrategyTypeSchema).and(
    type('unknown').describe(
      '<p>Specifies the strategy to use to update the AUTH token. This parameter must be specified with the <code>auth-token</code> parameter. Possible values:</p> <ul> <li> <p>Rotate</p> </li> <li> <p>Set</p> </li> </ul> <p> For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/auth.html">Authenticating Users with Redis AUTH</a> </p>',
    ),
  ),
  'LogDeliveryConfigurations?': type(LogDeliveryConfigurationRequestListSchema).and(
    type('unknown').describe('Specifies the destination, format and type of the logs.'),
  ),
  'IpDiscovery?': type(IpDiscoverySchema).and(
    type('unknown').describe(
      'The network type you choose when modifying a cluster, either <code>ipv4</code> | <code>ipv6</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
    ),
  ),
}).describe('Represents the input of a <code>ModifyCacheCluster</code> operation.')

export type ModifyCacheClusterMessage = typeof ModifyCacheClusterMessageSchema.infer

export const ParameterNameValueListSchema = type(
  type(ParameterNameValueSchema).and('unknown'),
).array()

export type ParameterNameValueList = typeof ParameterNameValueListSchema.infer

export const ModifyCacheParameterGroupMessageSchema = type({
  CacheParameterGroupName: type(StringSchema).and(
    type('unknown').describe('The name of the cache parameter group to modify.'),
  ),
  ParameterNameValues: type(ParameterNameValueListSchema).and(
    type('unknown').describe(
      'An array of parameter names and values for the parameter update. You must supply at least one parameter name and value; subsequent arguments are optional. A maximum of 20 parameters may be modified per request.',
    ),
  ),
}).describe('Represents the input of a <code>ModifyCacheParameterGroup</code> operation.')

export type ModifyCacheParameterGroupMessage = typeof ModifyCacheParameterGroupMessageSchema.infer

export const ModifyCacheSubnetGroupMessageSchema = type({
  CacheSubnetGroupName: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name for the cache subnet group. This value is stored as a lowercase string.</p> <p>Constraints: Must contain no more than 255 alphanumeric characters or hyphens.</p> <p>Example: <code>mysubnetgroup</code> </p>',
    ),
  ),
  'CacheSubnetGroupDescription?': type(StringSchema).and(
    type('unknown').describe('A description of the cache subnet group.'),
  ),
  'SubnetIds?': type(SubnetIdentifierListSchema).and(
    type('unknown').describe('The EC2 subnet IDs for the cache subnet group.'),
  ),
}).describe('Represents the input of a <code>ModifyCacheSubnetGroup</code> operation.')

export type ModifyCacheSubnetGroupMessage = typeof ModifyCacheSubnetGroupMessageSchema.infer

export const ModifyGlobalReplicationGroupMessageSchema = type({
  GlobalReplicationGroupId: type(StringSchema).and(
    type('unknown').describe('The name of the Global datastore'),
  ),
  ApplyImmediately: type(BooleanSchema).and(
    type('unknown').describe(
      'This parameter causes the modifications in this request and any pending modifications to be applied, asynchronously and as soon as possible. Modifications to Global Replication Groups cannot be requested to be applied in PreferredMaintenceWindow. ',
    ),
  ),
  'CacheNodeType?': type(StringSchema).and(
    type('unknown').describe(
      'A valid cache node type that you want to scale this Global datastore to.',
    ),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The upgraded version of the cache engine to be run on the clusters in the Global datastore. ',
    ),
  ),
  'CacheParameterGroupName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the cache parameter group to use with the Global datastore. It must be compatible with the major engine version used by the Global datastore.',
    ),
  ),
  'GlobalReplicationGroupDescription?': type(StringSchema).and(
    type('unknown').describe('A description of the Global datastore'),
  ),
  'AutomaticFailoverEnabled?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Determines whether a read replica is automatically promoted to read/write primary if the existing primary encounters a failure. ',
    ),
  ),
})

export type ModifyGlobalReplicationGroupMessage =
  typeof ModifyGlobalReplicationGroupMessageSchema.infer

export const ModifyReplicationGroupMessageSchema = type({
  ReplicationGroupId: type(StringSchema).and(
    type('unknown').describe('The identifier of the replication group to modify.'),
  ),
  'ReplicationGroupDescription?': type(StringSchema).and(
    type('unknown').describe(
      'A description for the replication group. Maximum length is 255 characters.',
    ),
  ),
  'PrimaryClusterId?': type(StringSchema).and(
    type('unknown').describe(
      'For replication groups with a single primary, if this parameter is specified, ElastiCache promotes the specified cluster in the specified replication group to the primary role. The nodes of all other clusters in the replication group are read replicas.',
    ),
  ),
  'SnapshottingClusterId?': type(StringSchema).and(
    type('unknown').describe(
      'The cluster ID that is used as the daily snapshot source for the replication group. This parameter cannot be set for Redis (cluster mode enabled) replication groups.',
    ),
  ),
  'AutomaticFailoverEnabled?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>Determines whether a read replica is automatically promoted to read/write primary if the existing primary encounters a failure.</p> <p>Valid values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  'MultiAZEnabled?': type(BooleanOptionalSchema).and(
    type('unknown').describe('A flag to indicate MultiAZ is enabled.'),
  ),
  'NodeGroupId?': type(StringSchema).and(
    type('unknown').describe('Deprecated. This parameter is not used.'),
  ),
  'CacheSecurityGroupNames?': type(CacheSecurityGroupNameListSchema).and(
    type('unknown').describe(
      '<p>A list of cache security group names to authorize for the clusters in this replication group. This change is asynchronously applied as soon as possible.</p> <p>This parameter can be used only with replication group containing clusters running outside of an Amazon Virtual Private Cloud (Amazon VPC).</p> <p>Constraints: Must contain no more than 255 alphanumeric characters. Must not be <code>Default</code>.</p>',
    ),
  ),
  'SecurityGroupIds?': type(SecurityGroupIdsListSchema).and(
    type('unknown').describe(
      '<p>Specifies the VPC Security Groups associated with the clusters in the replication group.</p> <p>This parameter can be used only with replication group containing clusters running in an Amazon Virtual Private Cloud (Amazon VPC).</p>',
    ),
  ),
  'PreferredMaintenanceWindow?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the weekly time range during which maintenance on the cluster is performed. It is specified as a range in the format ddd:hh24:mi-ddd:hh24:mi (24H Clock UTC). The minimum maintenance window is a 60 minute period.</p> <p>Valid values for <code>ddd</code> are:</p> <ul> <li> <p> <code>sun</code> </p> </li> <li> <p> <code>mon</code> </p> </li> <li> <p> <code>tue</code> </p> </li> <li> <p> <code>wed</code> </p> </li> <li> <p> <code>thu</code> </p> </li> <li> <p> <code>fri</code> </p> </li> <li> <p> <code>sat</code> </p> </li> </ul> <p>Example: <code>sun:23:00-mon:01:30</code> </p>',
    ),
  ),
  'NotificationTopicArn?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the Amazon SNS topic to which notifications are sent.</p> <note> <p>The Amazon SNS topic owner must be same as the replication group owner. </p> </note>',
    ),
  ),
  'CacheParameterGroupName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the cache parameter group to apply to all of the clusters in this replication group. This change is asynchronously applied as soon as possible for parameters when the <code>ApplyImmediately</code> parameter is specified as <code>true</code> for this request.',
    ),
  ),
  'NotificationTopicStatus?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The status of the Amazon SNS notification topic for the replication group. Notifications are sent only if the status is <code>active</code>.</p> <p>Valid values: <code>active</code> | <code>inactive</code> </p>',
    ),
  ),
  'ApplyImmediately?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>If <code>true</code>, this parameter causes the modifications in this request and any pending modifications to be applied, asynchronously and as soon as possible, regardless of the <code>PreferredMaintenanceWindow</code> setting for the replication group.</p> <p>If <code>false</code>, changes to the nodes in the replication group are applied on the next maintenance reboot, or the next failure reboot, whichever occurs first.</p> <p>Valid values: <code>true</code> | <code>false</code> </p> <p>Default: <code>false</code> </p>',
    ),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The upgraded version of the cache engine to be run on the clusters in the replication group.</p> <p> <b>Important:</b> You can upgrade to a newer engine version (see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/SelectEngine.html#VersionManagement">Selecting a Cache Engine and Version</a>), but you cannot downgrade to an earlier engine version. If you want to use an earlier engine version, you must delete the existing replication group and create it anew with the earlier engine version. </p>',
    ),
  ),
  'AutoMinorVersionUpgrade?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      ' If you are running Redis engine version 6.0 or later, set this parameter to yes if you want to opt-in to the next auto minor version upgrade campaign. This parameter is disabled for previous versions.  ',
    ),
  ),
  'SnapshotRetentionLimit?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The number of days for which ElastiCache retains automatic node group (shard) snapshots before deleting them. For example, if you set <code>SnapshotRetentionLimit</code> to 5, a snapshot that was taken today is retained for 5 days before being deleted.</p> <p> <b>Important</b> If the value of SnapshotRetentionLimit is set to zero (0), backups are turned off.</p>',
    ),
  ),
  'SnapshotWindow?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The daily time range (in UTC) during which ElastiCache begins taking a daily snapshot of the node group (shard) specified by <code>SnapshottingClusterId</code>.</p> <p>Example: <code>05:00-09:00</code> </p> <p>If you do not specify this parameter, ElastiCache automatically chooses an appropriate time range.</p>',
    ),
  ),
  'CacheNodeType?': type(StringSchema).and(
    type('unknown').describe(
      'A valid cache node type that you want to scale this replication group to.',
    ),
  ),
  'AuthToken?': type(StringSchema).and(
    type('unknown').describe(
      "<p>Reserved parameter. The password used to access a password protected server. This parameter must be specified with the <code>auth-token-update-strategy </code> parameter. Password constraints:</p> <ul> <li> <p>Must be only printable ASCII characters</p> </li> <li> <p>Must be at least 16 characters and no more than 128 characters in length</p> </li> <li> <p>Cannot contain any of the following characters: '/', '\"', or '@', '%'</p> </li> </ul> <p> For more information, see AUTH password at <a href=\"http://redis.io/commands/AUTH\">AUTH</a>.</p>",
    ),
  ),
  'AuthTokenUpdateStrategy?': type(AuthTokenUpdateStrategyTypeSchema).and(
    type('unknown').describe(
      '<p>Specifies the strategy to use to update the AUTH token. This parameter must be specified with the <code>auth-token</code> parameter. Possible values:</p> <ul> <li> <p>Rotate</p> </li> <li> <p>Set</p> </li> </ul> <p> For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/auth.html">Authenticating Users with Redis AUTH</a> </p>',
    ),
  ),
  'UserGroupIdsToAdd?': type(UserGroupIdListSchema).and(
    type('unknown').describe(
      'The ID of the user group you are associating with the replication group.',
    ),
  ),
  'UserGroupIdsToRemove?': type(UserGroupIdListSchema).and(
    type('unknown').describe(
      'The ID of the user group to disassociate from the replication group, meaning the users in the group no longer can access the replication group.',
    ),
  ),
  'RemoveUserGroups?': type(BooleanOptionalSchema).and(
    type('unknown').describe('Removes the user group associated with this replication group.'),
  ),
  'LogDeliveryConfigurations?': type(LogDeliveryConfigurationRequestListSchema).and(
    type('unknown').describe('Specifies the destination, format and type of the logs.'),
  ),
  'IpDiscovery?': type(IpDiscoverySchema).and(
    type('unknown').describe(
      'The network type you choose when modifying a cluster, either <code>ipv4</code> | <code>ipv6</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
    ),
  ),
  'TransitEncryptionEnabled?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'A flag that enables in-transit encryption when set to true. If you are enabling in-transit encryption for an existing cluster, you must also set <code>TransitEncryptionMode</code> to <code>preferred</code>.',
    ),
  ),
  'TransitEncryptionMode?': type(TransitEncryptionModeSchema).and(
    type('unknown').describe(
      '<p>A setting that allows you to migrate your clients to use in-transit encryption, with no downtime.</p> <p>You must set <code>TransitEncryptionEnabled</code> to <code>true</code>, for your existing cluster, and set <code>TransitEncryptionMode</code> to <code>preferred</code> in the same request to allow both encrypted and unencrypted connections at the same time. Once you migrate all your Redis clients to use encrypted connections you can set the value to <code>required</code> to allow encrypted connections only.</p> <p>Setting <code>TransitEncryptionMode</code> to <code>required</code> is a two-step process that requires you to first set the <code>TransitEncryptionMode</code> to <code>preferred</code>, after that you can set <code>TransitEncryptionMode</code> to <code>required</code>. </p>',
    ),
  ),
  'ClusterMode?': type(ClusterModeSchema).and(
    type('unknown').describe(
      'Enabled or Disabled. To modify cluster mode from Disabled to Enabled, you must first set the cluster mode to Compatible. Compatible mode allows your Redis clients to connect using both cluster mode enabled and cluster mode disabled. After you migrate all Redis clients to use cluster mode enabled, you can then complete cluster mode configuration and set the cluster mode to Enabled.',
    ),
  ),
}).describe('Represents the input of a <code>ModifyReplicationGroups</code> operation.')

export type ModifyReplicationGroupMessage = typeof ModifyReplicationGroupMessageSchema.infer

export const NodeGroupsToRemoveListSchema = type(
  type(AllowedNodeGroupIdSchema).and('unknown'),
).array()

export type NodeGroupsToRemoveList = typeof NodeGroupsToRemoveListSchema.infer

export const NodeGroupsToRetainListSchema = type(
  type(AllowedNodeGroupIdSchema).and('unknown'),
).array()

export type NodeGroupsToRetainList = typeof NodeGroupsToRetainListSchema.infer

export const ModifyReplicationGroupShardConfigurationMessageSchema = type({
  ReplicationGroupId: type(StringSchema).and(
    type('unknown').describe(
      'The name of the Redis (cluster mode enabled) cluster (replication group) on which the shards are to be configured.',
    ),
  ),
  NodeGroupCount: type(IntegerSchema).and(
    type('unknown').describe(
      'The number of node groups (shards) that results from the modification of the shard configuration.',
    ),
  ),
  ApplyImmediately: type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Indicates that the shard reconfiguration process begins immediately. At present, the only permitted value for this parameter is <code>true</code>.</p> <p>Value: true</p>',
    ),
  ),
  'ReshardingConfiguration?': type(ReshardingConfigurationListSchema).and(
    type('unknown').describe(
      "<p>Specifies the preferred availability zones for each node group in the cluster. If the value of <code>NodeGroupCount</code> is greater than the current number of node groups (shards), you can use this parameter to specify the preferred availability zones of the cluster's shards. If you omit this parameter ElastiCache selects availability zones for you.</p> <p>You can specify this parameter only if the value of <code>NodeGroupCount</code> is greater than the current number of node groups (shards).</p>",
    ),
  ),
  'NodeGroupsToRemove?': type(NodeGroupsToRemoveListSchema).and(
    type('unknown').describe(
      '<p>If the value of <code>NodeGroupCount</code> is less than the current number of node groups (shards), then either <code>NodeGroupsToRemove</code> or <code>NodeGroupsToRetain</code> is required. <code>NodeGroupsToRemove</code> is a list of <code>NodeGroupId</code>s to remove from the cluster.</p> <p>ElastiCache for Redis will attempt to remove all node groups listed by <code>NodeGroupsToRemove</code> from the cluster.</p>',
    ),
  ),
  'NodeGroupsToRetain?': type(NodeGroupsToRetainListSchema).and(
    type('unknown').describe(
      '<p>If the value of <code>NodeGroupCount</code> is less than the current number of node groups (shards), then either <code>NodeGroupsToRemove</code> or <code>NodeGroupsToRetain</code> is required. <code>NodeGroupsToRetain</code> is a list of <code>NodeGroupId</code>s to retain in the cluster.</p> <p>ElastiCache for Redis will attempt to remove all node groups except those listed by <code>NodeGroupsToRetain</code> from the cluster.</p>',
    ),
  ),
}).describe(
  'Represents the input for a <code>ModifyReplicationGroupShardConfiguration</code> operation.',
)

export type ModifyReplicationGroupShardConfigurationMessage =
  typeof ModifyReplicationGroupShardConfigurationMessageSchema.infer

export const ModifyUserGroupMessageSchema = type({
  UserGroupId: type(StringSchema).and(type('unknown').describe('The ID of the user group.')),
  'UserIdsToAdd?': type(UserIdListInputSchema).and(
    type('unknown').describe('The list of user IDs to add to the user group.'),
  ),
  'UserIdsToRemove?': type(UserIdListInputSchema).and(
    type('unknown').describe('The list of user IDs to remove from the user group.'),
  ),
})

export type ModifyUserGroupMessage = typeof ModifyUserGroupMessageSchema.infer

export const ModifyUserMessageSchema = type({
  UserId: type(UserIdSchema).and(type('unknown').describe('The ID of the user.')),
  'AccessString?': type(AccessStringSchema).and(
    type('unknown').describe('Access permissions string used for this user.'),
  ),
  'AppendAccessString?': type(AccessStringSchema).and(
    type('unknown').describe('Adds additional user permissions to the access string.'),
  ),
  'Passwords?': type(PasswordListInputSchema).and(
    type('unknown').describe('The passwords belonging to the user. You are allowed up to two.'),
  ),
  'NoPasswordRequired?': type(BooleanOptionalSchema).and(
    type('unknown').describe('Indicates no password is required for the user.'),
  ),
  'AuthenticationMode?': type(AuthenticationModeSchema).and(
    type('unknown').describe('Specifies how to authenticate the user.'),
  ),
})

export type ModifyUserMessage = typeof ModifyUserMessageSchema.infer

export const PurchaseReservedCacheNodesOfferingMessageSchema = type({
  ReservedCacheNodesOfferingId: type(StringSchema).and(
    type('unknown').describe(
      '<p>The ID of the reserved cache node offering to purchase.</p> <p>Example: <code>438012d3-4052-4cc7-b2e3-8d3372e0e706</code> </p>',
    ),
  ),
  'ReservedCacheNodeId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A customer-specified identifier to track this reservation.</p> <note> <p>The Reserved Cache Node ID is an unique customer-specified identifier to track this reservation. If this parameter is not specified, ElastiCache automatically generates an identifier for the reservation.</p> </note> <p>Example: myreservationID</p>',
    ),
  ),
  'CacheNodeCount?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The number of cache node instances to reserve.</p> <p>Default: <code>1</code> </p>',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of tags to be added to this resource. A tag is a key-value pair. A tag key must be accompanied by a tag value, although null is accepted.',
    ),
  ),
}).describe('Represents the input of a <code>PurchaseReservedCacheNodesOffering</code> operation.')

export type PurchaseReservedCacheNodesOfferingMessage =
  typeof PurchaseReservedCacheNodesOfferingMessageSchema.infer

export const RebalanceSlotsInGlobalReplicationGroupMessageSchema = type({
  GlobalReplicationGroupId: type(StringSchema).and(
    type('unknown').describe('The name of the Global datastore'),
  ),
  ApplyImmediately: type(BooleanSchema).and(
    type('unknown').describe('If <code>True</code>, redistribution is applied immediately.'),
  ),
})

export type RebalanceSlotsInGlobalReplicationGroupMessage =
  typeof RebalanceSlotsInGlobalReplicationGroupMessageSchema.infer

export const RebootCacheClusterMessageSchema = type({
  CacheClusterId: type(StringSchema).and(
    type('unknown').describe(
      'The cluster identifier. This parameter is stored as a lowercase string.',
    ),
  ),
  CacheNodeIdsToReboot: type(CacheNodeIdsListSchema).and(
    type('unknown').describe(
      'A list of cache node IDs to reboot. A node ID is a numeric identifier (0001, 0002, etc.). To reboot an entire cluster, specify all of the cache node IDs.',
    ),
  ),
}).describe('Represents the input of a <code>RebootCacheCluster</code> operation.')

export type RebootCacheClusterMessage = typeof RebootCacheClusterMessageSchema.infer

export const RemoveTagsFromResourceMessageSchema = type({
  ResourceName: type(StringSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the resource from which you want the tags removed, for example <code>arn:aws:elasticache:us-west-2:0123456789:cluster:myCluster</code> or <code>arn:aws:elasticache:us-west-2:0123456789:snapshot:mySnapshot</code>.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Service Namespaces</a>.</p>',
    ),
  ),
  TagKeys: type(KeyListSchema).and(
    type('unknown').describe(
      'A list of <code>TagKeys</code> identifying the tags you want removed from the named resource.',
    ),
  ),
}).describe('Represents the input of a <code>RemoveTagsFromResource</code> operation.')

export type RemoveTagsFromResourceMessage = typeof RemoveTagsFromResourceMessageSchema.infer

export const ResetCacheParameterGroupMessageSchema = type({
  CacheParameterGroupName: type(StringSchema).and(
    type('unknown').describe('The name of the cache parameter group to reset.'),
  ),
  'ResetAllParameters?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>If <code>true</code>, all parameters in the cache parameter group are reset to their default values. If <code>false</code>, only the parameters listed by <code>ParameterNameValues</code> are reset to their default values.</p> <p>Valid values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  'ParameterNameValues?': type(ParameterNameValueListSchema).and(
    type('unknown').describe(
      'An array of parameter names to reset to their default values. If <code>ResetAllParameters</code> is <code>true</code>, do not use <code>ParameterNameValues</code>. If <code>ResetAllParameters</code> is <code>false</code>, you must specify the name of at least one parameter to reset.',
    ),
  ),
}).describe('Represents the input of a <code>ResetCacheParameterGroup</code> operation.')

export type ResetCacheParameterGroupMessage = typeof ResetCacheParameterGroupMessageSchema.infer

export const RevokeCacheSecurityGroupIngressMessageSchema = type({
  CacheSecurityGroupName: type(StringSchema).and(
    type('unknown').describe('The name of the cache security group to revoke ingress from.'),
  ),
  EC2SecurityGroupName: type(StringSchema).and(
    type('unknown').describe('The name of the Amazon EC2 security group to revoke access from.'),
  ),
  EC2SecurityGroupOwnerId: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon account number of the Amazon EC2 security group owner. Note that this is not the same thing as an Amazon access key ID - you must provide a valid Amazon account number for this parameter.',
    ),
  ),
}).describe('Represents the input of a <code>RevokeCacheSecurityGroupIngress</code> operation.')

export type RevokeCacheSecurityGroupIngressMessage =
  typeof RevokeCacheSecurityGroupIngressMessageSchema.infer

export const StartMigrationMessageSchema = type({
  ReplicationGroupId: type(StringSchema).and(
    type('unknown').describe('The ID of the replication group to which data should be migrated.'),
  ),
  CustomerNodeEndpointList: type(CustomerNodeEndpointListSchema).and(
    type('unknown').describe(
      'List of endpoints from which data should be migrated. For Redis (cluster mode disabled), list should have only one element.',
    ),
  ),
})

export type StartMigrationMessage = typeof StartMigrationMessageSchema.infer

export const TestFailoverMessageSchema = type({
  ReplicationGroupId: type(StringSchema).and(
    type('unknown').describe(
      'The name of the replication group (console: cluster) whose automatic failover is being tested by this operation.',
    ),
  ),
  NodeGroupId: type(AllowedNodeGroupIdSchema).and(
    type('unknown').describe(
      'The name of the node group (called shard in the console) in this replication group on which automatic failover is to be tested. You may test automatic failover on up to 5 node groups in any rolling 24-hour period.',
    ),
  ),
})

export type TestFailoverMessage = typeof TestFailoverMessageSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getActionAddTagsToResourceHandler = defineHandler({
  query: {
    '~standard': type({
      ResourceName: 'string',
      Tags: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      Action: "'AddTagsToResource'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionAddTagsToResourceHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'AddTagsToResource'", Version: "'2015-02-02'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionAuthorizeCacheSecurityGroupIngressHandler = defineHandler({
  query: {
    '~standard': type({
      CacheSecurityGroupName: 'string',
      EC2SecurityGroupName: 'string',
      EC2SecurityGroupOwnerId: 'string',
      Action: "'AuthorizeCacheSecurityGroupIngress'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionAuthorizeCacheSecurityGroupIngressHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'AuthorizeCacheSecurityGroupIngress'", Version: "'2015-02-02'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionBatchApplyUpdateActionHandler = defineHandler({
  query: {
    '~standard': type({
      'ReplicationGroupIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).array()).and(type('unknown[] <= 20')),
      ),
      'CacheClusterIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).array()).and(type('unknown[] <= 20')),
      ),
      ServiceUpdateName: 'string',
      Action: "'BatchApplyUpdateAction'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionBatchApplyUpdateActionHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'BatchApplyUpdateAction'", Version: "'2015-02-02'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionBatchStopUpdateActionHandler = defineHandler({
  query: {
    '~standard': type({
      'ReplicationGroupIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).array()).and(type('unknown[] <= 20')),
      ),
      'CacheClusterIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).array()).and(type('unknown[] <= 20')),
      ),
      ServiceUpdateName: 'string',
      Action: "'BatchStopUpdateAction'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionBatchStopUpdateActionHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'BatchStopUpdateAction'", Version: "'2015-02-02'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCompleteMigrationHandler = defineHandler({
  query: {
    '~standard': type({
      ReplicationGroupId: 'string',
      'Force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'CompleteMigration'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCompleteMigrationHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CompleteMigration'", Version: "'2015-02-02'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCopySnapshotHandler = defineHandler({
  query: {
    '~standard': type({
      SourceSnapshotName: 'string',
      TargetSnapshotName: 'string',
      'TargetBucket?': 'string',
      'KmsKeyId?': 'string',
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      Action: "'CopySnapshot'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCopySnapshotHandler = defineHandler({
  query: { '~standard': type({ Action: "'CopySnapshot'", Version: "'2015-02-02'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCreateCacheClusterHandler = defineHandler({
  query: {
    '~standard': type({
      CacheClusterId: 'string',
      'ReplicationGroupId?': 'string',
      'AZMode?': "'single-az' | 'cross-az'",
      'PreferredAvailabilityZone?': 'string',
      'PreferredAvailabilityZones?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'NumCacheNodes?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
      'OutpostMode?': "'single-outpost' | 'cross-outpost'",
      'PreferredOutpostArn?': 'string',
      'PreferredOutpostArns?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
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
      'TransitEncryptionEnabled?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'NetworkType?': "'ipv4' | 'ipv6' | 'dual_stack'",
      'IpDiscovery?': "'ipv4' | 'ipv6'",
      Action: "'CreateCacheCluster'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCreateCacheClusterHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateCacheCluster'", Version: "'2015-02-02'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCreateCacheParameterGroupHandler = defineHandler({
  query: {
    '~standard': type({
      CacheParameterGroupName: 'string',
      CacheParameterGroupFamily: 'string',
      Description: 'string',
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      Action: "'CreateCacheParameterGroup'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCreateCacheParameterGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateCacheParameterGroup'", Version: "'2015-02-02'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCreateCacheSecurityGroupHandler = defineHandler({
  query: {
    '~standard': type({
      CacheSecurityGroupName: 'string',
      Description: 'string',
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      Action: "'CreateCacheSecurityGroup'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCreateCacheSecurityGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateCacheSecurityGroup'", Version: "'2015-02-02'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCreateCacheSubnetGroupHandler = defineHandler({
  query: {
    '~standard': type({
      CacheSubnetGroupName: 'string',
      CacheSubnetGroupDescription: 'string',
      SubnetIds: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      Action: "'CreateCacheSubnetGroup'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCreateCacheSubnetGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateCacheSubnetGroup'", Version: "'2015-02-02'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCreateGlobalReplicationGroupHandler = defineHandler({
  query: {
    '~standard': type({
      GlobalReplicationGroupIdSuffix: 'string',
      'GlobalReplicationGroupDescription?': 'string',
      PrimaryReplicationGroupId: 'string',
      Action: "'CreateGlobalReplicationGroup'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCreateGlobalReplicationGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateGlobalReplicationGroup'", Version: "'2015-02-02'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCreateReplicationGroupHandler = defineHandler({
  query: {
    '~standard': type({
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
      'DataTieringEnabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'NetworkType?': "'ipv4' | 'ipv6' | 'dual_stack'",
      'IpDiscovery?': "'ipv4' | 'ipv6'",
      'TransitEncryptionMode?': "'preferred' | 'required'",
      'ClusterMode?': "'enabled' | 'disabled' | 'compatible'",
      Action: "'CreateReplicationGroup'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCreateReplicationGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateReplicationGroup'", Version: "'2015-02-02'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCreateSnapshotHandler = defineHandler({
  query: {
    '~standard': type({
      'ReplicationGroupId?': 'string',
      'CacheClusterId?': 'string',
      SnapshotName: 'string',
      'KmsKeyId?': 'string',
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      Action: "'CreateSnapshot'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCreateSnapshotHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateSnapshot'", Version: "'2015-02-02'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCreateUserHandler = defineHandler({
  query: {
    '~standard': type({
      UserId: type('string')
        .and(/[a-zA-Z][a-zA-Z0-9\-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      UserName: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      Engine: type('string').and(/[a-zA-Z]*/),
      'Passwords?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).array()).and(type('unknown[] >= 1')),
      ),
      AccessString: type('string').and(/.*\S.*/),
      'NoPasswordRequired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      'AuthenticationMode?': type({
        'Type?': type(InputAuthenticationTypeSchema).and(
          type('unknown').describe(
            'Specifies the authentication type. Possible options are IAM authentication, password and no password.',
          ),
        ),
        'Passwords?': type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(StringSchema).array()).and(type('unknown[] >= 1')),
          ),
        ).and(
          type('unknown').describe(
            'Specifies the passwords to use for authentication if <code>Type</code> is set to <code>password</code>.',
          ),
        ),
      }).describe('Specifies the authentication mode to use.'),
      Action: "'CreateUser'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCreateUserHandler = defineHandler({
  query: { '~standard': type({ Action: "'CreateUser'", Version: "'2015-02-02'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCreateUserGroupHandler = defineHandler({
  query: {
    '~standard': type({
      UserGroupId: 'string',
      Engine: type('string').and(/[a-zA-Z]*/),
      'UserIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(UserIdSchema).array()).and(type('unknown[] >= 1')),
      ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      Action: "'CreateUserGroup'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCreateUserGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateUserGroup'", Version: "'2015-02-02'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDecreaseNodeGroupsInGlobalReplicationGroupHandler = defineHandler({
  query: {
    '~standard': type({
      GlobalReplicationGroupId: 'string',
      NodeGroupCount: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'GlobalNodeGroupsToRemove?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'GlobalNodeGroupsToRetain?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      ApplyImmediately: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'DecreaseNodeGroupsInGlobalReplicationGroup'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDecreaseNodeGroupsInGlobalReplicationGroupHandler = defineHandler({
  query: {
    '~standard': type({
      Action: "'DecreaseNodeGroupsInGlobalReplicationGroup'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDecreaseReplicaCountHandler = defineHandler({
  query: {
    '~standard': type({
      ReplicationGroupId: 'string',
      'NewReplicaCount?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ReplicaConfiguration?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type({
              NodeGroupId: type(AllowedNodeGroupIdSchema).and(
                type('unknown').describe(
                  "The 4-digit id for the node group you are configuring. For Redis (cluster mode disabled) replication groups, the node group id is always 0001. To find a Redis (cluster mode enabled)'s node group's (shard's) id, see <a href=\"https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/shard-find-id.html\">Finding a Shard's Id</a>.",
                ),
              ),
              NewReplicaCount: type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              ).and(
                type('unknown').describe(
                  '<p>The number of replicas you want in this node group at the end of this operation. The maximum value for <code>NewReplicaCount</code> is 5. The minimum value depends upon the type of Redis replication group you are working with.</p> <p>The minimum number of replicas in a shard or replication group is:</p> <ul> <li> <p>Redis (cluster mode disabled)</p> <ul> <li> <p>If Multi-AZ: 1</p> </li> <li> <p>If Multi-AZ: 0</p> </li> </ul> </li> <li> <p>Redis (cluster mode enabled): 0 (though you will not be able to failover to a replica if your primary node fails)</p> </li> </ul>',
                ),
              ),
              'PreferredAvailabilityZones?': type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(
                type('unknown').describe(
                  "A list of <code>PreferredAvailabilityZone</code> strings that specify which availability zones the replication group's nodes are to be in. The nummber of <code>PreferredAvailabilityZone</code> values must equal the value of <code>NewReplicaCount</code> plus 1 to account for the primary node. If this member of <code>ReplicaConfiguration</code> is omitted, ElastiCache for Redis selects the availability zone for each of the replicas.",
                ),
              ),
              'PreferredOutpostArns?': type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(
                type('unknown').describe('The outpost ARNs in which the cache cluster is created.'),
              ),
            }).describe(
              'Node group (shard) configuration options when adding or removing replicas. Each node group (shard) configuration has the following members: NodeGroupId, NewReplicaCount, and PreferredAvailabilityZones. ',
            ),
          ).and('unknown'),
        ).array(),
      ),
      'ReplicasToRemove?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
      ApplyImmediately: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'DecreaseReplicaCount'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDecreaseReplicaCountHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DecreaseReplicaCount'", Version: "'2015-02-02'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteCacheClusterHandler = defineHandler({
  query: {
    '~standard': type({
      CacheClusterId: 'string',
      'FinalSnapshotIdentifier?': 'string',
      Action: "'DeleteCacheCluster'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteCacheClusterHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteCacheCluster'", Version: "'2015-02-02'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteCacheParameterGroupHandler = defineHandler({
  query: {
    '~standard': type({
      CacheParameterGroupName: 'string',
      Action: "'DeleteCacheParameterGroup'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteCacheParameterGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteCacheParameterGroup'", Version: "'2015-02-02'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteCacheSecurityGroupHandler = defineHandler({
  query: {
    '~standard': type({
      CacheSecurityGroupName: 'string',
      Action: "'DeleteCacheSecurityGroup'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteCacheSecurityGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteCacheSecurityGroup'", Version: "'2015-02-02'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteCacheSubnetGroupHandler = defineHandler({
  query: {
    '~standard': type({
      CacheSubnetGroupName: 'string',
      Action: "'DeleteCacheSubnetGroup'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteCacheSubnetGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteCacheSubnetGroup'", Version: "'2015-02-02'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteGlobalReplicationGroupHandler = defineHandler({
  query: {
    '~standard': type({
      GlobalReplicationGroupId: 'string',
      RetainPrimaryReplicationGroup: type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      Action: "'DeleteGlobalReplicationGroup'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteGlobalReplicationGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteGlobalReplicationGroup'", Version: "'2015-02-02'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteReplicationGroupHandler = defineHandler({
  query: {
    '~standard': type({
      ReplicationGroupId: 'string',
      'RetainPrimaryCluster?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'FinalSnapshotIdentifier?': 'string',
      Action: "'DeleteReplicationGroup'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteReplicationGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteReplicationGroup'", Version: "'2015-02-02'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteSnapshotHandler = defineHandler({
  query: {
    '~standard': type({
      SnapshotName: 'string',
      Action: "'DeleteSnapshot'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteSnapshotHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteSnapshot'", Version: "'2015-02-02'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteUserHandler = defineHandler({
  query: {
    '~standard': type({
      UserId: type('string')
        .and(/[a-zA-Z][a-zA-Z0-9\-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      Action: "'DeleteUser'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteUserHandler = defineHandler({
  query: { '~standard': type({ Action: "'DeleteUser'", Version: "'2015-02-02'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteUserGroupHandler = defineHandler({
  query: {
    '~standard': type({
      UserGroupId: 'string',
      Action: "'DeleteUserGroup'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteUserGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteUserGroup'", Version: "'2015-02-02'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeCacheClustersHandler = defineHandler({
  query: {
    '~standard': type({
      'CacheClusterId?': 'string',
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': 'string',
      'ShowCacheNodeInfo?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ShowCacheClustersNotInReplicationGroups?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      Action: "'DescribeCacheClusters'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeCacheClustersHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'Marker?': 'string',
      Action: "'DescribeCacheClusters'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeCacheEngineVersionsHandler = defineHandler({
  query: {
    '~standard': type({
      'Engine?': 'string',
      'EngineVersion?': 'string',
      'CacheParameterGroupFamily?': 'string',
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': 'string',
      'DefaultOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'DescribeCacheEngineVersions'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeCacheEngineVersionsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'Marker?': 'string',
      Action: "'DescribeCacheEngineVersions'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeCacheParameterGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'CacheParameterGroupName?': 'string',
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': 'string',
      Action: "'DescribeCacheParameterGroups'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeCacheParameterGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'Marker?': 'string',
      Action: "'DescribeCacheParameterGroups'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeCacheParametersHandler = defineHandler({
  query: {
    '~standard': type({
      CacheParameterGroupName: 'string',
      'Source?': 'string',
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': 'string',
      Action: "'DescribeCacheParameters'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeCacheParametersHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'Marker?': 'string',
      Action: "'DescribeCacheParameters'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeCacheSecurityGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'CacheSecurityGroupName?': 'string',
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': 'string',
      Action: "'DescribeCacheSecurityGroups'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeCacheSecurityGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'Marker?': 'string',
      Action: "'DescribeCacheSecurityGroups'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeCacheSubnetGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'CacheSubnetGroupName?': 'string',
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': 'string',
      Action: "'DescribeCacheSubnetGroups'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeCacheSubnetGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'Marker?': 'string',
      Action: "'DescribeCacheSubnetGroups'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeEngineDefaultParametersHandler = defineHandler({
  query: {
    '~standard': type({
      CacheParameterGroupFamily: 'string',
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': 'string',
      Action: "'DescribeEngineDefaultParameters'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeEngineDefaultParametersHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'Marker?': 'string',
      Action: "'DescribeEngineDefaultParameters'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'SourceIdentifier?': 'string',
      'SourceType?':
        "'cache-cluster' | 'cache-parameter-group' | 'cache-security-group' | 'cache-subnet-group' | 'replication-group' | 'user' | 'user-group'",
      'StartTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'EndTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'Duration?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': 'string',
      Action: "'DescribeEvents'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'Marker?': 'string',
      Action: "'DescribeEvents'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeGlobalReplicationGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'GlobalReplicationGroupId?': 'string',
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': 'string',
      'ShowMemberInfo?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'DescribeGlobalReplicationGroups'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeGlobalReplicationGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'Marker?': 'string',
      Action: "'DescribeGlobalReplicationGroups'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeReplicationGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'ReplicationGroupId?': 'string',
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': 'string',
      Action: "'DescribeReplicationGroups'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeReplicationGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'Marker?': 'string',
      Action: "'DescribeReplicationGroups'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeReservedCacheNodesHandler = defineHandler({
  query: {
    '~standard': type({
      'ReservedCacheNodeId?': 'string',
      'ReservedCacheNodesOfferingId?': 'string',
      'CacheNodeType?': 'string',
      'Duration?': 'string',
      'ProductDescription?': 'string',
      'OfferingType?': 'string',
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': 'string',
      Action: "'DescribeReservedCacheNodes'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeReservedCacheNodesHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'Marker?': 'string',
      Action: "'DescribeReservedCacheNodes'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeReservedCacheNodesOfferingsHandler = defineHandler({
  query: {
    '~standard': type({
      'ReservedCacheNodesOfferingId?': 'string',
      'CacheNodeType?': 'string',
      'Duration?': 'string',
      'ProductDescription?': 'string',
      'OfferingType?': 'string',
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': 'string',
      Action: "'DescribeReservedCacheNodesOfferings'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeReservedCacheNodesOfferingsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'Marker?': 'string',
      Action: "'DescribeReservedCacheNodesOfferings'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeServiceUpdatesHandler = defineHandler({
  query: {
    '~standard': type({
      'ServiceUpdateName?': 'string',
      'ServiceUpdateStatus?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(ServiceUpdateStatusSchema).array()).and(type('unknown[] <= 3')),
      ),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': 'string',
      Action: "'DescribeServiceUpdates'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeServiceUpdatesHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'Marker?': 'string',
      Action: "'DescribeServiceUpdates'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeSnapshotsHandler = defineHandler({
  query: {
    '~standard': type({
      'ReplicationGroupId?': 'string',
      'CacheClusterId?': 'string',
      'SnapshotName?': 'string',
      'SnapshotSource?': 'string',
      'Marker?': 'string',
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ShowNodeGroupConfig?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'DescribeSnapshots'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeSnapshotsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'Marker?': 'string',
      Action: "'DescribeSnapshots'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeUpdateActionsHandler = defineHandler({
  query: {
    '~standard': type({
      'ServiceUpdateName?': 'string',
      'ReplicationGroupIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).array()).and(type('unknown[] <= 20')),
      ),
      'CacheClusterIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).array()).and(type('unknown[] <= 20')),
      ),
      'Engine?': 'string',
      'ServiceUpdateStatus?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(ServiceUpdateStatusSchema).array()).and(type('unknown[] <= 3')),
      ),
      'ServiceUpdateTimeRange?': type({
        'StartTime?': type(TStampSchema).and(
          type('unknown').describe('The start time of the time range filter'),
        ),
        'EndTime?': type(TStampSchema).and(
          type('unknown').describe('The end time of the time range filter'),
        ),
      }).describe(
        'Filters update actions from the service updates that are in available status during the time range.',
      ),
      'UpdateActionStatus?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(UpdateActionStatusSchema).array()).and(type('unknown[] <= 9')),
      ),
      'ShowNodeLevelUpdateStatus?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': 'string',
      Action: "'DescribeUpdateActions'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeUpdateActionsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'Marker?': 'string',
      Action: "'DescribeUpdateActions'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeUserGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'UserGroupId?': 'string',
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': 'string',
      Action: "'DescribeUserGroups'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeUserGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'Marker?': 'string',
      Action: "'DescribeUserGroups'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'Engine?': type('string').and(/[a-zA-Z]*/),
      'UserId?': type('string')
        .and(/[a-zA-Z][a-zA-Z0-9\-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            Name: type(FilterNameSchema).and(
              type('unknown').describe('The property being filtered. For example, UserId.'),
            ),
            Values: type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type(FilterValueSchema).array()).and(type('unknown[] >= 1')),
              ),
            ).and(
              type('unknown').describe(
                'The property values to filter on. For example, "user-123".',
              ),
            ),
          }).describe(
            'Used to streamline results of a search based on the property being filtered.',
          ),
        ).array(),
      ),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': 'string',
      Action: "'DescribeUsers'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'Marker?': 'string',
      Action: "'DescribeUsers'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDisassociateGlobalReplicationGroupHandler = defineHandler({
  query: {
    '~standard': type({
      GlobalReplicationGroupId: 'string',
      ReplicationGroupId: 'string',
      ReplicationGroupRegion: 'string',
      Action: "'DisassociateGlobalReplicationGroup'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDisassociateGlobalReplicationGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DisassociateGlobalReplicationGroup'", Version: "'2015-02-02'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionFailoverGlobalReplicationGroupHandler = defineHandler({
  query: {
    '~standard': type({
      GlobalReplicationGroupId: 'string',
      PrimaryRegion: 'string',
      PrimaryReplicationGroupId: 'string',
      Action: "'FailoverGlobalReplicationGroup'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionFailoverGlobalReplicationGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'FailoverGlobalReplicationGroup'", Version: "'2015-02-02'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionIncreaseNodeGroupsInGlobalReplicationGroupHandler = defineHandler({
  query: {
    '~standard': type({
      GlobalReplicationGroupId: 'string',
      NodeGroupCount: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'RegionalConfigurations?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type({
              ReplicationGroupId: type(StringSchema).and(
                type('unknown').describe('The name of the secondary cluster'),
              ),
              ReplicationGroupRegion: type(StringSchema).and(
                type('unknown').describe('The Amazon region where the cluster is stored'),
              ),
              ReshardingConfiguration: type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type(
                      type({
                        'NodeGroupId?': type(AllowedNodeGroupIdSchema).and(
                          type('unknown').describe(
                            'Either the ElastiCache for Redis supplied 4-digit id or a user supplied id for the node group these configuration values apply to.',
                          ),
                        ),
                        'PreferredAvailabilityZones?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(StringSchema).and('unknown')).array(),
                          ),
                        ).and(
                          type('unknown').describe(
                            'A list of preferred availability zones for the nodes in this cluster.',
                          ),
                        ),
                      }).describe(
                        'A list of <code>PreferredAvailabilityZones</code> objects that specifies the configuration of a node group in the resharded cluster.',
                      ),
                    ).and('unknown'),
                  ).array(),
                ),
              ).and(
                type('unknown').describe(
                  'A list of <code>PreferredAvailabilityZones</code> objects that specifies the configuration of a node group in the resharded cluster. ',
                ),
              ),
            }).describe('A list of the replication groups '),
          ).and('unknown'),
        ).array(),
      ),
      ApplyImmediately: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'IncreaseNodeGroupsInGlobalReplicationGroup'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionIncreaseNodeGroupsInGlobalReplicationGroupHandler = defineHandler({
  query: {
    '~standard': type({
      Action: "'IncreaseNodeGroupsInGlobalReplicationGroup'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionIncreaseReplicaCountHandler = defineHandler({
  query: {
    '~standard': type({
      ReplicationGroupId: 'string',
      'NewReplicaCount?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ReplicaConfiguration?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type({
              NodeGroupId: type(AllowedNodeGroupIdSchema).and(
                type('unknown').describe(
                  "The 4-digit id for the node group you are configuring. For Redis (cluster mode disabled) replication groups, the node group id is always 0001. To find a Redis (cluster mode enabled)'s node group's (shard's) id, see <a href=\"https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/shard-find-id.html\">Finding a Shard's Id</a>.",
                ),
              ),
              NewReplicaCount: type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              ).and(
                type('unknown').describe(
                  '<p>The number of replicas you want in this node group at the end of this operation. The maximum value for <code>NewReplicaCount</code> is 5. The minimum value depends upon the type of Redis replication group you are working with.</p> <p>The minimum number of replicas in a shard or replication group is:</p> <ul> <li> <p>Redis (cluster mode disabled)</p> <ul> <li> <p>If Multi-AZ: 1</p> </li> <li> <p>If Multi-AZ: 0</p> </li> </ul> </li> <li> <p>Redis (cluster mode enabled): 0 (though you will not be able to failover to a replica if your primary node fails)</p> </li> </ul>',
                ),
              ),
              'PreferredAvailabilityZones?': type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(
                type('unknown').describe(
                  "A list of <code>PreferredAvailabilityZone</code> strings that specify which availability zones the replication group's nodes are to be in. The nummber of <code>PreferredAvailabilityZone</code> values must equal the value of <code>NewReplicaCount</code> plus 1 to account for the primary node. If this member of <code>ReplicaConfiguration</code> is omitted, ElastiCache for Redis selects the availability zone for each of the replicas.",
                ),
              ),
              'PreferredOutpostArns?': type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(
                type('unknown').describe('The outpost ARNs in which the cache cluster is created.'),
              ),
            }).describe(
              'Node group (shard) configuration options when adding or removing replicas. Each node group (shard) configuration has the following members: NodeGroupId, NewReplicaCount, and PreferredAvailabilityZones. ',
            ),
          ).and('unknown'),
        ).array(),
      ),
      ApplyImmediately: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'IncreaseReplicaCount'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionIncreaseReplicaCountHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'IncreaseReplicaCount'", Version: "'2015-02-02'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionListAllowedNodeTypeModificationsHandler = defineHandler({
  query: {
    '~standard': type({
      'CacheClusterId?': 'string',
      'ReplicationGroupId?': 'string',
      Action: "'ListAllowedNodeTypeModifications'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionListAllowedNodeTypeModificationsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ListAllowedNodeTypeModifications'", Version: "'2015-02-02'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionListTagsForResourceHandler = defineHandler({
  query: {
    '~standard': type({
      ResourceName: 'string',
      Action: "'ListTagsForResource'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionListTagsForResourceHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ListTagsForResource'", Version: "'2015-02-02'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionModifyCacheClusterHandler = defineHandler({
  query: {
    '~standard': type({
      CacheClusterId: 'string',
      'NumCacheNodes?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'CacheNodeIdsToRemove?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'AZMode?': "'single-az' | 'cross-az'",
      'NewAvailabilityZones?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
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
      Action: "'ModifyCacheCluster'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionModifyCacheClusterHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ModifyCacheCluster'", Version: "'2015-02-02'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionModifyCacheParameterGroupHandler = defineHandler({
  query: {
    '~standard': type({
      CacheParameterGroupName: 'string',
      ParameterNameValues: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(ParameterNameValueSchema).and('unknown')).array(),
      ),
      Action: "'ModifyCacheParameterGroup'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionModifyCacheParameterGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ModifyCacheParameterGroup'", Version: "'2015-02-02'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionModifyCacheSubnetGroupHandler = defineHandler({
  query: {
    '~standard': type({
      CacheSubnetGroupName: 'string',
      'CacheSubnetGroupDescription?': 'string',
      'SubnetIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      Action: "'ModifyCacheSubnetGroup'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionModifyCacheSubnetGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ModifyCacheSubnetGroup'", Version: "'2015-02-02'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionModifyGlobalReplicationGroupHandler = defineHandler({
  query: {
    '~standard': type({
      GlobalReplicationGroupId: 'string',
      ApplyImmediately: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'CacheNodeType?': 'string',
      'EngineVersion?': 'string',
      'CacheParameterGroupName?': 'string',
      'GlobalReplicationGroupDescription?': 'string',
      'AutomaticFailoverEnabled?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      Action: "'ModifyGlobalReplicationGroup'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionModifyGlobalReplicationGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ModifyGlobalReplicationGroup'", Version: "'2015-02-02'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionModifyReplicationGroupHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionModifyReplicationGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ModifyReplicationGroup'", Version: "'2015-02-02'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionModifyReplicationGroupShardConfigurationHandler = defineHandler({
  query: {
    '~standard': type({
      ReplicationGroupId: 'string',
      NodeGroupCount: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      ApplyImmediately: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ReshardingConfiguration?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type({
              'NodeGroupId?': type(AllowedNodeGroupIdSchema).and(
                type('unknown').describe(
                  'Either the ElastiCache for Redis supplied 4-digit id or a user supplied id for the node group these configuration values apply to.',
                ),
              ),
              'PreferredAvailabilityZones?': type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(StringSchema).and('unknown')).array(),
                ),
              ).and(
                type('unknown').describe(
                  'A list of preferred availability zones for the nodes in this cluster.',
                ),
              ),
            }).describe(
              'A list of <code>PreferredAvailabilityZones</code> objects that specifies the configuration of a node group in the resharded cluster.',
            ),
          ).and('unknown'),
        ).array(),
      ),
      'NodeGroupsToRemove?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(AllowedNodeGroupIdSchema).and('unknown')).array(),
      ),
      'NodeGroupsToRetain?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(AllowedNodeGroupIdSchema).and('unknown')).array(),
      ),
      Action: "'ModifyReplicationGroupShardConfiguration'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionModifyReplicationGroupShardConfigurationHandler = defineHandler({
  query: {
    '~standard': type({
      Action: "'ModifyReplicationGroupShardConfiguration'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionModifyUserHandler = defineHandler({
  query: {
    '~standard': type({
      UserId: type('string')
        .and(/[a-zA-Z][a-zA-Z0-9\-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      'AccessString?': type('string').and(/.*\S.*/),
      'AppendAccessString?': type('string').and(/.*\S.*/),
      'Passwords?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).array()).and(type('unknown[] >= 1')),
      ),
      'NoPasswordRequired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'AuthenticationMode?': type({
        'Type?': type(InputAuthenticationTypeSchema).and(
          type('unknown').describe(
            'Specifies the authentication type. Possible options are IAM authentication, password and no password.',
          ),
        ),
        'Passwords?': type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(StringSchema).array()).and(type('unknown[] >= 1')),
          ),
        ).and(
          type('unknown').describe(
            'Specifies the passwords to use for authentication if <code>Type</code> is set to <code>password</code>.',
          ),
        ),
      }).describe('Specifies the authentication mode to use.'),
      Action: "'ModifyUser'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionModifyUserHandler = defineHandler({
  query: { '~standard': type({ Action: "'ModifyUser'", Version: "'2015-02-02'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionModifyUserGroupHandler = defineHandler({
  query: {
    '~standard': type({
      UserGroupId: 'string',
      'UserIdsToAdd?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(UserIdSchema).array()).and(type('unknown[] >= 1')),
      ),
      'UserIdsToRemove?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(UserIdSchema).array()).and(type('unknown[] >= 1')),
      ),
      Action: "'ModifyUserGroup'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionModifyUserGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ModifyUserGroup'", Version: "'2015-02-02'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionPurchaseReservedCacheNodesOfferingHandler = defineHandler({
  query: {
    '~standard': type({
      ReservedCacheNodesOfferingId: 'string',
      'ReservedCacheNodeId?': 'string',
      'CacheNodeCount?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      Action: "'PurchaseReservedCacheNodesOffering'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionPurchaseReservedCacheNodesOfferingHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'PurchaseReservedCacheNodesOffering'", Version: "'2015-02-02'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionRebalanceSlotsInGlobalReplicationGroupHandler = defineHandler({
  query: {
    '~standard': type({
      GlobalReplicationGroupId: 'string',
      ApplyImmediately: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'RebalanceSlotsInGlobalReplicationGroup'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionRebalanceSlotsInGlobalReplicationGroupHandler = defineHandler({
  query: {
    '~standard': type({
      Action: "'RebalanceSlotsInGlobalReplicationGroup'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionRebootCacheClusterHandler = defineHandler({
  query: {
    '~standard': type({
      CacheClusterId: 'string',
      CacheNodeIdsToReboot: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      Action: "'RebootCacheCluster'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionRebootCacheClusterHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'RebootCacheCluster'", Version: "'2015-02-02'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionRemoveTagsFromResourceHandler = defineHandler({
  query: {
    '~standard': type({
      ResourceName: 'string',
      TagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
      Action: "'RemoveTagsFromResource'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionRemoveTagsFromResourceHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'RemoveTagsFromResource'", Version: "'2015-02-02'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionResetCacheParameterGroupHandler = defineHandler({
  query: {
    '~standard': type({
      CacheParameterGroupName: 'string',
      'ResetAllParameters?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ParameterNameValues?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(ParameterNameValueSchema).and('unknown')).array(),
      ),
      Action: "'ResetCacheParameterGroup'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionResetCacheParameterGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ResetCacheParameterGroup'", Version: "'2015-02-02'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionRevokeCacheSecurityGroupIngressHandler = defineHandler({
  query: {
    '~standard': type({
      CacheSecurityGroupName: 'string',
      EC2SecurityGroupName: 'string',
      EC2SecurityGroupOwnerId: 'string',
      Action: "'RevokeCacheSecurityGroupIngress'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionRevokeCacheSecurityGroupIngressHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'RevokeCacheSecurityGroupIngress'", Version: "'2015-02-02'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionStartMigrationHandler = defineHandler({
  query: {
    '~standard': type({
      ReplicationGroupId: 'string',
      CustomerNodeEndpointList: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'Address?': type(StringSchema).and(
              type('unknown').describe('The address of the node endpoint'),
            ),
            'Port?': type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).and(type('unknown').describe('The port of the node endpoint')),
          }).describe('The endpoint from which data should be migrated.'),
        ).array(),
      ),
      Action: "'StartMigration'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionStartMigrationHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'StartMigration'", Version: "'2015-02-02'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionTestFailoverHandler = defineHandler({
  query: {
    '~standard': type({
      ReplicationGroupId: 'string',
      NodeGroupId: type('string')
        .and(/\d+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters')),
      Action: "'TestFailover'",
      Version: "'2015-02-02'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionTestFailoverHandler = defineHandler({
  query: { '~standard': type({ Action: "'TestFailover'", Version: "'2015-02-02'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

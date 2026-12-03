import { t } from 'elysia'

export const StringSchema = t.String()

export const TagSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'A tag that can be added to an ElastiCache cluster or replication group. Tags are composed of a Key/Value pair. You can use tags to categorize and track all your ElastiCache resources, with the exception of global replication group. When you add or remove tags on replication groups, those actions will be replicated to all nodes in the replication group. A tag with a null Value is permitted.',
  },
)

export const TagListSchema = t.Array(t.Intersect([TagSchema, t.Unknown()]))

export const TagListMessageSchema = t.Object(
  { TagList: t.Optional(t.Intersect([TagListSchema, t.Unknown()])) },
  {
    description:
      'Represents the output from the <code>AddTagsToResource</code>, <code>ListTagsForResource</code>, and <code>RemoveTagsFromResource</code> operations.',
  },
)

export const CacheClusterNotFoundFaultSchema = t.Unknown()

export const CacheParameterGroupNotFoundFaultSchema = t.Unknown()

export const CacheSecurityGroupNotFoundFaultSchema = t.Unknown()

export const CacheSubnetGroupNotFoundFaultSchema = t.Unknown()

export const InvalidReplicationGroupStateFaultSchema = t.Unknown()

export const ReplicationGroupNotFoundFaultSchema = t.Unknown()

export const ReservedCacheNodeNotFoundFaultSchema = t.Unknown()

export const SnapshotNotFoundFaultSchema = t.Unknown()

export const UserNotFoundFaultSchema = t.Unknown()

export const UserGroupNotFoundFaultSchema = t.Unknown()

export const TagQuotaPerResourceExceededSchema = t.Unknown()

export const InvalidARNFaultSchema = t.Unknown()

export const EC2SecurityGroupSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EC2SecurityGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EC2SecurityGroupOwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Provides ownership and status information for an Amazon EC2 security group.' },
)

export const EC2SecurityGroupListSchema = t.Array(
  t.Intersect([EC2SecurityGroupSchema, t.Unknown()]),
)

export const CacheSecurityGroupSchema = t.Object(
  {
    OwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheSecurityGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EC2SecurityGroups: t.Optional(t.Intersect([EC2SecurityGroupListSchema, t.Unknown()])),
    ARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Represents the output of one of the following operations:</p> <ul> <li> <p> <code>AuthorizeCacheSecurityGroupIngress</code> </p> </li> <li> <p> <code>CreateCacheSecurityGroup</code> </p> </li> <li> <p> <code>RevokeCacheSecurityGroupIngress</code> </p> </li> </ul>',
  },
)

export const AuthorizeCacheSecurityGroupIngressResultSchema = t.Object({
  CacheSecurityGroup: t.Optional(CacheSecurityGroupSchema),
})

export const InvalidCacheSecurityGroupStateFaultSchema = t.Unknown()

export const AuthorizationAlreadyExistsFaultSchema = t.Unknown()

export const InvalidParameterValueExceptionSchema = t.Unknown()

export const InvalidParameterCombinationExceptionSchema = t.Unknown()

export const UpdateActionStatusSchema = t.UnionEnum(
  [
    'not-applied',
    'waiting-to-start',
    'in-progress',
    'stopping',
    'stopped',
    'complete',
    'scheduling',
    'scheduled',
    'not-applicable',
  ],
  { default: undefined },
)

export const ProcessedUpdateActionSchema = t.Object(
  {
    ReplicationGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheClusterId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ServiceUpdateName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UpdateActionStatus: t.Optional(t.Intersect([UpdateActionStatusSchema, t.Unknown()])),
  },
  { description: 'Update action that has been processed for the corresponding apply/stop request' },
)

export const ProcessedUpdateActionListSchema = t.Array(
  t.Intersect([ProcessedUpdateActionSchema, t.Unknown()]),
)

export const UnprocessedUpdateActionSchema = t.Object(
  {
    ReplicationGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheClusterId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ServiceUpdateName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ErrorType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Update action that has failed to be processed for the corresponding apply/stop request',
  },
)

export const UnprocessedUpdateActionListSchema = t.Array(
  t.Intersect([UnprocessedUpdateActionSchema, t.Unknown()]),
)

export const UpdateActionResultsMessageSchema = t.Object({
  ProcessedUpdateActions: t.Optional(t.Intersect([ProcessedUpdateActionListSchema, t.Unknown()])),
  UnprocessedUpdateActions: t.Optional(
    t.Intersect([UnprocessedUpdateActionListSchema, t.Unknown()]),
  ),
})

export const ServiceUpdateNotFoundFaultSchema = t.Unknown()

export const GlobalReplicationGroupInfoSchema = t.Object(
  {
    GlobalReplicationGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GlobalReplicationGroupMemberRole: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'The name of the Global datastore and role of this replication group in the Global datastore.',
  },
)

export const PendingAutomaticFailoverStatusSchema = t.UnionEnum(['enabled', 'disabled'], {
  default: undefined,
})

export const DoubleSchema = t.Number({ format: 'double' })

export const SlotMigrationSchema = t.Object(
  { ProgressPercentage: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])) },
  { description: 'Represents the progress of an online resharding operation.' },
)

export const ReshardingStatusSchema = t.Object(
  { SlotMigration: t.Optional(t.Intersect([SlotMigrationSchema, t.Unknown()])) },
  { description: 'The status of an online resharding operation.' },
)

export const AuthTokenUpdateStatusSchema = t.UnionEnum(['SETTING', 'ROTATING'], {
  default: undefined,
})

export const UserGroupIdSchema = t.String({ pattern: '[a-zA-Z][a-zA-Z0-9\\-]*', minLength: 1 })

export const UserGroupIdListSchema = t.Array(UserGroupIdSchema)

export const UserGroupsUpdateStatusSchema = t.Object(
  {
    UserGroupIdsToAdd: t.Optional(t.Intersect([UserGroupIdListSchema, t.Unknown()])),
    UserGroupIdsToRemove: t.Optional(t.Intersect([UserGroupIdListSchema, t.Unknown()])),
  },
  { description: 'The status of the user group update.' },
)

export const LogTypeSchema = t.UnionEnum(['slow-log', 'engine-log'], { default: undefined })

export const DestinationTypeSchema = t.UnionEnum(['cloudwatch-logs', 'kinesis-firehose'], {
  default: undefined,
})

export const CloudWatchLogsDestinationDetailsSchema = t.Object(
  { LogGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'The configuration details of the CloudWatch Logs destination.' },
)

export const KinesisFirehoseDestinationDetailsSchema = t.Object(
  { DeliveryStream: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'The configuration details of the Kinesis Data Firehose destination.' },
)

export const DestinationDetailsSchema = t.Object(
  {
    CloudWatchLogsDetails: t.Optional(
      t.Intersect([CloudWatchLogsDestinationDetailsSchema, t.Unknown()]),
    ),
    KinesisFirehoseDetails: t.Optional(
      t.Intersect([KinesisFirehoseDestinationDetailsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Configuration details of either a CloudWatch Logs destination or Kinesis Data Firehose destination.',
  },
)

export const LogFormatSchema = t.UnionEnum(['text', 'json'], { default: undefined })

export const PendingLogDeliveryConfigurationSchema = t.Object(
  {
    LogType: t.Optional(t.Intersect([LogTypeSchema, t.Unknown()])),
    DestinationType: t.Optional(t.Intersect([DestinationTypeSchema, t.Unknown()])),
    DestinationDetails: t.Optional(t.Intersect([DestinationDetailsSchema, t.Unknown()])),
    LogFormat: t.Optional(t.Intersect([LogFormatSchema, t.Unknown()])),
  },
  { description: 'The log delivery configurations being modified ' },
)

export const PendingLogDeliveryConfigurationListSchema = t.Array(
  PendingLogDeliveryConfigurationSchema,
)

export const BooleanOptionalSchema = t.Boolean()

export const TransitEncryptionModeSchema = t.UnionEnum(['preferred', 'required'], {
  default: undefined,
})

export const ClusterModeSchema = t.UnionEnum(['enabled', 'disabled', 'compatible'], {
  default: undefined,
})

export const ReplicationGroupPendingModifiedValuesSchema = t.Object(
  {
    PrimaryClusterId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutomaticFailoverStatus: t.Optional(
      t.Intersect([PendingAutomaticFailoverStatusSchema, t.Unknown()]),
    ),
    Resharding: t.Optional(t.Intersect([ReshardingStatusSchema, t.Unknown()])),
    AuthTokenStatus: t.Optional(t.Intersect([AuthTokenUpdateStatusSchema, t.Unknown()])),
    UserGroups: t.Optional(t.Intersect([UserGroupsUpdateStatusSchema, t.Unknown()])),
    LogDeliveryConfigurations: t.Optional(
      t.Intersect([PendingLogDeliveryConfigurationListSchema, t.Unknown()]),
    ),
    TransitEncryptionEnabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    TransitEncryptionMode: t.Optional(t.Intersect([TransitEncryptionModeSchema, t.Unknown()])),
    ClusterMode: t.Optional(t.Intersect([ClusterModeSchema, t.Unknown()])),
  },
  {
    description:
      'The settings to be applied to the Redis replication group, either immediately or during the next maintenance window.',
  },
)

export const ClusterIdListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const EndpointSchema = t.Object(
  {
    Address: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the information required for client programs to connect to a cache node.',
  },
)

export const NodeGroupMemberSchema = t.Object(
  {
    CacheClusterId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheNodeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReadEndpoint: t.Optional(t.Intersect([EndpointSchema, t.Unknown()])),
    PreferredAvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreferredOutpostArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CurrentRole: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Represents a single node within a node group (shard).' },
)

export const NodeGroupMemberListSchema = t.Array(t.Intersect([NodeGroupMemberSchema, t.Unknown()]))

export const NodeGroupSchema = t.Object(
  {
    NodeGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrimaryEndpoint: t.Optional(t.Intersect([EndpointSchema, t.Unknown()])),
    ReaderEndpoint: t.Optional(t.Intersect([EndpointSchema, t.Unknown()])),
    Slots: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NodeGroupMembers: t.Optional(t.Intersect([NodeGroupMemberListSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a collection of cache nodes in a replication group. One node in the node group is the read/write primary node. All the other nodes are read-only Replica nodes.',
  },
)

export const NodeGroupListSchema = t.Array(t.Intersect([NodeGroupSchema, t.Unknown()]))

export const AutomaticFailoverStatusSchema = t.UnionEnum(
  ['enabled', 'disabled', 'enabling', 'disabling'],
  { default: undefined },
)

export const MultiAZStatusSchema = t.UnionEnum(['enabled', 'disabled'], { default: undefined })

export const IntegerOptionalSchema = t.Integer({ maximum: 9007199254740991 })

export const TStampSchema = t.Date()

export const ReplicationGroupOutpostArnListSchema = t.Array(
  t.Intersect([StringSchema, t.Unknown()]),
)

export const LogDeliveryConfigurationStatusSchema = t.UnionEnum(
  ['active', 'enabling', 'modifying', 'disabling', 'error'],
  { default: undefined },
)

export const LogDeliveryConfigurationSchema = t.Object(
  {
    LogType: t.Optional(t.Intersect([LogTypeSchema, t.Unknown()])),
    DestinationType: t.Optional(t.Intersect([DestinationTypeSchema, t.Unknown()])),
    DestinationDetails: t.Optional(t.Intersect([DestinationDetailsSchema, t.Unknown()])),
    LogFormat: t.Optional(t.Intersect([LogFormatSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([LogDeliveryConfigurationStatusSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Returns the destination, format and type of the logs. ' },
)

export const LogDeliveryConfigurationListSchema = t.Array(
  t.Intersect([LogDeliveryConfigurationSchema, t.Unknown()]),
)

export const DataTieringStatusSchema = t.UnionEnum(['enabled', 'disabled'], { default: undefined })

export const BooleanSchema = t.Boolean()

export const NetworkTypeSchema = t.UnionEnum(['ipv4', 'ipv6', 'dual_stack'], { default: undefined })

export const IpDiscoverySchema = t.UnionEnum(['ipv4', 'ipv6'], { default: undefined })

export const ReplicationGroupSchema = t.Object(
  {
    ReplicationGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GlobalReplicationGroupInfo: t.Optional(
      t.Intersect([GlobalReplicationGroupInfoSchema, t.Unknown()]),
    ),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PendingModifiedValues: t.Optional(
      t.Intersect([ReplicationGroupPendingModifiedValuesSchema, t.Unknown()]),
    ),
    MemberClusters: t.Optional(t.Intersect([ClusterIdListSchema, t.Unknown()])),
    NodeGroups: t.Optional(t.Intersect([NodeGroupListSchema, t.Unknown()])),
    SnapshottingClusterId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutomaticFailover: t.Optional(t.Intersect([AutomaticFailoverStatusSchema, t.Unknown()])),
    MultiAZ: t.Optional(t.Intersect([MultiAZStatusSchema, t.Unknown()])),
    ConfigurationEndpoint: t.Optional(t.Intersect([EndpointSchema, t.Unknown()])),
    SnapshotRetentionLimit: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    SnapshotWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterEnabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    CacheNodeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AuthTokenEnabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    AuthTokenLastModifiedDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    TransitEncryptionEnabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    AtRestEncryptionEnabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    MemberClustersOutpostArns: t.Optional(
      t.Intersect([ReplicationGroupOutpostArnListSchema, t.Unknown()]),
    ),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UserGroupIds: t.Optional(t.Intersect([UserGroupIdListSchema, t.Unknown()])),
    LogDeliveryConfigurations: t.Optional(
      t.Intersect([LogDeliveryConfigurationListSchema, t.Unknown()]),
    ),
    ReplicationGroupCreateTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    DataTiering: t.Optional(t.Intersect([DataTieringStatusSchema, t.Unknown()])),
    AutoMinorVersionUpgrade: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NetworkType: t.Optional(t.Intersect([NetworkTypeSchema, t.Unknown()])),
    IpDiscovery: t.Optional(t.Intersect([IpDiscoverySchema, t.Unknown()])),
    TransitEncryptionMode: t.Optional(t.Intersect([TransitEncryptionModeSchema, t.Unknown()])),
    ClusterMode: t.Optional(t.Intersect([ClusterModeSchema, t.Unknown()])),
  },
  { description: 'Contains all of the attributes of a specific Redis replication group.' },
)

export const CompleteMigrationResponseSchema = t.Object({
  ReplicationGroup: t.Optional(ReplicationGroupSchema),
})

export const ReplicationGroupNotUnderMigrationFaultSchema = t.Unknown()

export const AllowedNodeGroupIdSchema = t.String({ pattern: '\\d+', minLength: 1, maxLength: 4 })

export const AvailabilityZonesListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const OutpostArnsListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const NodeGroupConfigurationSchema = t.Object(
  {
    NodeGroupId: t.Optional(t.Intersect([AllowedNodeGroupIdSchema, t.Unknown()])),
    Slots: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicaCount: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    PrimaryAvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicaAvailabilityZones: t.Optional(t.Intersect([AvailabilityZonesListSchema, t.Unknown()])),
    PrimaryOutpostArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicaOutpostArns: t.Optional(t.Intersect([OutpostArnsListSchema, t.Unknown()])),
  },
  {
    description:
      'Node group (shard) configuration options. Each node group (shard) configuration has the following: <code>Slots</code>, <code>PrimaryAvailabilityZone</code>, <code>ReplicaAvailabilityZones</code>, <code>ReplicaCount</code>.',
  },
)

export const NodeSnapshotSchema = t.Object(
  {
    CacheClusterId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NodeGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheNodeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NodeGroupConfiguration: t.Optional(t.Intersect([NodeGroupConfigurationSchema, t.Unknown()])),
    CacheSize: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheNodeCreateTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    SnapshotCreateTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
  },
  { description: 'Represents an individual cache node in a snapshot of a cluster.' },
)

export const NodeSnapshotListSchema = t.Array(t.Intersect([NodeSnapshotSchema, t.Unknown()]))

export const SnapshotSchema = t.Object(
  {
    SnapshotName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationGroupDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheClusterId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotSource: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheNodeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NumCacheNodes: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    PreferredAvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreferredOutpostArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheClusterCreateTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    PreferredMaintenanceWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TopicArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    CacheParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheSubnetGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutoMinorVersionUpgrade: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SnapshotRetentionLimit: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    SnapshotWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NumNodeGroups: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    AutomaticFailover: t.Optional(t.Intersect([AutomaticFailoverStatusSchema, t.Unknown()])),
    NodeSnapshots: t.Optional(t.Intersect([NodeSnapshotListSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DataTiering: t.Optional(t.Intersect([DataTieringStatusSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a copy of an entire Redis cluster as of the time when the snapshot was taken.',
  },
)

export const CopySnapshotResultSchema = t.Object({ Snapshot: t.Optional(SnapshotSchema) })

export const SnapshotAlreadyExistsFaultSchema = t.Unknown()

export const SnapshotQuotaExceededFaultSchema = t.Unknown()

export const InvalidSnapshotStateFaultSchema = t.Unknown()

export const CacheNodeIdsListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const PendingModifiedValuesSchema = t.Object(
  {
    NumCacheNodes: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    CacheNodeIdsToRemove: t.Optional(t.Intersect([CacheNodeIdsListSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheNodeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AuthTokenStatus: t.Optional(t.Intersect([AuthTokenUpdateStatusSchema, t.Unknown()])),
    LogDeliveryConfigurations: t.Optional(
      t.Intersect([PendingLogDeliveryConfigurationListSchema, t.Unknown()]),
    ),
    TransitEncryptionEnabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    TransitEncryptionMode: t.Optional(t.Intersect([TransitEncryptionModeSchema, t.Unknown()])),
  },
  {
    description:
      'A group of settings that are applied to the cluster in the future, or that are currently being applied.',
  },
)

export const NotificationConfigurationSchema = t.Object(
  {
    TopicArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TopicStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a notification topic and its status. Notification topics are used for publishing ElastiCache events to subscribers using Amazon Simple Notification Service (SNS).',
  },
)

export const CacheSecurityGroupMembershipSchema = t.Object(
  {
    CacheSecurityGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: "Represents a cluster's status within a particular cache security group." },
)

export const CacheSecurityGroupMembershipListSchema = t.Array(
  t.Intersect([CacheSecurityGroupMembershipSchema, t.Unknown()]),
)

export const CacheParameterGroupStatusSchema = t.Object(
  {
    CacheParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ParameterApplyStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheNodeIdsToReboot: t.Optional(t.Intersect([CacheNodeIdsListSchema, t.Unknown()])),
  },
  { description: 'Status of the cache parameter group.' },
)

export const CacheNodeSchema = t.Object(
  {
    CacheNodeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheNodeStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheNodeCreateTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    Endpoint: t.Optional(t.Intersect([EndpointSchema, t.Unknown()])),
    ParameterGroupStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceCacheNodeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CustomerAvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CustomerOutpostArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Represents an individual cache node within a cluster. Each cache node runs its own instance of the cluster\'s protocol-compliant caching software - either Memcached or Redis.</p> <p>The following node types are supported by ElastiCache. Generally speaking, the current generation types provide more memory and computational power at lower cost when compared to their equivalent previous generation counterparts.</p> <ul> <li> <p>General purpose:</p> <ul> <li> <p>Current generation: </p> <p> <b>M6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward): <code>cache.m6g.large</code>, <code>cache.m6g.xlarge</code>, <code>cache.m6g.2xlarge</code>, <code>cache.m6g.4xlarge</code>, <code>cache.m6g.8xlarge</code>, <code>cache.m6g.12xlarge</code>, <code>cache.m6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>M5 node types:</b> <code>cache.m5.large</code>, <code>cache.m5.xlarge</code>, <code>cache.m5.2xlarge</code>, <code>cache.m5.4xlarge</code>, <code>cache.m5.12xlarge</code>, <code>cache.m5.24xlarge</code> </p> <p> <b>M4 node types:</b> <code>cache.m4.large</code>, <code>cache.m4.xlarge</code>, <code>cache.m4.2xlarge</code>, <code>cache.m4.4xlarge</code>, <code>cache.m4.10xlarge</code> </p> <p> <b>T4g node types</b> (available only for Redis engine version 5.0.6 onward and Memcached engine version 1.5.16 onward): <code>cache.t4g.micro</code>, <code>cache.t4g.small</code>, <code>cache.t4g.medium</code> </p> <p> <b>T3 node types:</b> <code>cache.t3.micro</code>, <code>cache.t3.small</code>, <code>cache.t3.medium</code> </p> <p> <b>T2 node types:</b> <code>cache.t2.micro</code>, <code>cache.t2.small</code>, <code>cache.t2.medium</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>T1 node types:</b> <code>cache.t1.micro</code> </p> <p> <b>M1 node types:</b> <code>cache.m1.small</code>, <code>cache.m1.medium</code>, <code>cache.m1.large</code>, <code>cache.m1.xlarge</code> </p> <p> <b>M3 node types:</b> <code>cache.m3.medium</code>, <code>cache.m3.large</code>, <code>cache.m3.xlarge</code>, <code>cache.m3.2xlarge</code> </p> </li> </ul> </li> <li> <p>Compute optimized:</p> <ul> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>C1 node types:</b> <code>cache.c1.xlarge</code> </p> </li> </ul> </li> <li> <p>Memory optimized:</p> <ul> <li> <p>Current generation: </p> <p> <b>R6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward).</p> <p> <code>cache.r6g.large</code>, <code>cache.r6g.xlarge</code>, <code>cache.r6g.2xlarge</code>, <code>cache.r6g.4xlarge</code>, <code>cache.r6g.8xlarge</code>, <code>cache.r6g.12xlarge</code>, <code>cache.r6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>R5 node types:</b> <code>cache.r5.large</code>, <code>cache.r5.xlarge</code>, <code>cache.r5.2xlarge</code>, <code>cache.r5.4xlarge</code>, <code>cache.r5.12xlarge</code>, <code>cache.r5.24xlarge</code> </p> <p> <b>R4 node types:</b> <code>cache.r4.large</code>, <code>cache.r4.xlarge</code>, <code>cache.r4.2xlarge</code>, <code>cache.r4.4xlarge</code>, <code>cache.r4.8xlarge</code>, <code>cache.r4.16xlarge</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>M2 node types:</b> <code>cache.m2.xlarge</code>, <code>cache.m2.2xlarge</code>, <code>cache.m2.4xlarge</code> </p> <p> <b>R3 node types:</b> <code>cache.r3.large</code>, <code>cache.r3.xlarge</code>, <code>cache.r3.2xlarge</code>, <code>cache.r3.4xlarge</code>, <code>cache.r3.8xlarge</code> </p> </li> </ul> </li> </ul> <p> <b>Additional node type info</b> </p> <ul> <li> <p>All current generation instance types are created in Amazon VPC by default.</p> </li> <li> <p>Redis append-only files (AOF) are not supported for T1 or T2 instances.</p> </li> <li> <p>Redis Multi-AZ with automatic failover is not supported on T1 instances.</p> </li> <li> <p>Redis configuration variables <code>appendonly</code> and <code>appendfsync</code> are not supported on Redis version 2.8.22 and later.</p> </li> </ul>',
  },
)

export const CacheNodeListSchema = t.Array(t.Intersect([CacheNodeSchema, t.Unknown()]))

export const SecurityGroupMembershipSchema = t.Object(
  {
    SecurityGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Represents a single cache security group and its status.' },
)

export const SecurityGroupMembershipListSchema = t.Array(SecurityGroupMembershipSchema)

export const CacheClusterSchema = t.Object(
  {
    CacheClusterId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ConfigurationEndpoint: t.Optional(t.Intersect([EndpointSchema, t.Unknown()])),
    ClientDownloadLandingPage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheNodeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheClusterStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NumCacheNodes: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    PreferredAvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreferredOutpostArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheClusterCreateTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    PreferredMaintenanceWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PendingModifiedValues: t.Optional(PendingModifiedValuesSchema),
    NotificationConfiguration: t.Optional(
      t.Intersect([NotificationConfigurationSchema, t.Unknown()]),
    ),
    CacheSecurityGroups: t.Optional(
      t.Intersect([CacheSecurityGroupMembershipListSchema, t.Unknown()]),
    ),
    CacheParameterGroup: t.Optional(t.Intersect([CacheParameterGroupStatusSchema, t.Unknown()])),
    CacheSubnetGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheNodes: t.Optional(t.Intersect([CacheNodeListSchema, t.Unknown()])),
    AutoMinorVersionUpgrade: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SecurityGroups: t.Optional(t.Intersect([SecurityGroupMembershipListSchema, t.Unknown()])),
    ReplicationGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotRetentionLimit: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    SnapshotWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AuthTokenEnabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    AuthTokenLastModifiedDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    TransitEncryptionEnabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    AtRestEncryptionEnabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    ARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationGroupLogDeliveryEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LogDeliveryConfigurations: t.Optional(
      t.Intersect([LogDeliveryConfigurationListSchema, t.Unknown()]),
    ),
    NetworkType: t.Optional(t.Intersect([NetworkTypeSchema, t.Unknown()])),
    IpDiscovery: t.Optional(t.Intersect([IpDiscoverySchema, t.Unknown()])),
    TransitEncryptionMode: t.Optional(t.Intersect([TransitEncryptionModeSchema, t.Unknown()])),
  },
  { description: 'Contains all of the attributes of a specific cluster.' },
)

export const CreateCacheClusterResultSchema = t.Object({
  CacheCluster: t.Optional(CacheClusterSchema),
})

export const LogDeliveryConfigurationRequestSchema = t.Object(
  {
    LogType: t.Optional(t.Intersect([LogTypeSchema, t.Unknown()])),
    DestinationType: t.Optional(t.Intersect([DestinationTypeSchema, t.Unknown()])),
    DestinationDetails: t.Optional(t.Intersect([DestinationDetailsSchema, t.Unknown()])),
    LogFormat: t.Optional(t.Intersect([LogFormatSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { description: 'Specifies the destination, format and type of the logs. ' },
)

export const CacheClusterAlreadyExistsFaultSchema = t.Unknown()

export const InsufficientCacheClusterCapacityFaultSchema = t.Unknown()

export const ClusterQuotaForCustomerExceededFaultSchema = t.Unknown()

export const NodeQuotaForClusterExceededFaultSchema = t.Unknown()

export const NodeQuotaForCustomerExceededFaultSchema = t.Unknown()

export const InvalidVPCNetworkStateFaultSchema = t.Unknown()

export const CacheParameterGroupSchema = t.Object(
  {
    CacheParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheParameterGroupFamily: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IsGlobal: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <code>CreateCacheParameterGroup</code> operation.' },
)

export const CreateCacheParameterGroupResultSchema = t.Object({
  CacheParameterGroup: t.Optional(CacheParameterGroupSchema),
})

export const CacheParameterGroupQuotaExceededFaultSchema = t.Unknown()

export const CacheParameterGroupAlreadyExistsFaultSchema = t.Unknown()

export const InvalidCacheParameterGroupStateFaultSchema = t.Unknown()

export const CreateCacheSecurityGroupResultSchema = t.Object({
  CacheSecurityGroup: t.Optional(CacheSecurityGroupSchema),
})

export const CacheSecurityGroupAlreadyExistsFaultSchema = t.Unknown()

export const CacheSecurityGroupQuotaExceededFaultSchema = t.Unknown()

export const AvailabilityZoneSchema = t.Object(
  { Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Describes an Availability Zone in which the cluster is launched.' },
)

export const SubnetOutpostSchema = t.Object(
  { SubnetOutpostArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'The ID of the outpost subnet.' },
)

export const NetworkTypeListSchema = t.Array(NetworkTypeSchema)

export const SubnetSchema = t.Object(
  {
    SubnetIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubnetAvailabilityZone: t.Optional(t.Intersect([AvailabilityZoneSchema, t.Unknown()])),
    SubnetOutpost: t.Optional(t.Intersect([SubnetOutpostSchema, t.Unknown()])),
    SupportedNetworkTypes: t.Optional(t.Intersect([NetworkTypeListSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the subnet associated with a cluster. This parameter refers to subnets defined in Amazon Virtual Private Cloud (Amazon VPC) and used with ElastiCache.',
  },
)

export const SubnetListSchema = t.Array(t.Intersect([SubnetSchema, t.Unknown()]))

export const CacheSubnetGroupSchema = t.Object(
  {
    CacheSubnetGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheSubnetGroupDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Subnets: t.Optional(t.Intersect([SubnetListSchema, t.Unknown()])),
    ARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SupportedNetworkTypes: t.Optional(t.Intersect([NetworkTypeListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Represents the output of one of the following operations:</p> <ul> <li> <p> <code>CreateCacheSubnetGroup</code> </p> </li> <li> <p> <code>ModifyCacheSubnetGroup</code> </p> </li> </ul>',
  },
)

export const CreateCacheSubnetGroupResultSchema = t.Object({
  CacheSubnetGroup: t.Optional(CacheSubnetGroupSchema),
})

export const CacheSubnetGroupAlreadyExistsFaultSchema = t.Unknown()

export const CacheSubnetGroupQuotaExceededFaultSchema = t.Unknown()

export const CacheSubnetQuotaExceededFaultSchema = t.Unknown()

export const InvalidSubnetSchema = t.Unknown()

export const SubnetNotAllowedFaultSchema = t.Unknown()

export const GlobalReplicationGroupMemberSchema = t.Object(
  {
    ReplicationGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationGroupRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Role: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutomaticFailover: t.Optional(t.Intersect([AutomaticFailoverStatusSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'A member of a Global datastore. It contains the Replication Group Id, the Amazon region and the role of the replication group. ',
  },
)

export const GlobalReplicationGroupMemberListSchema = t.Array(
  t.Intersect([GlobalReplicationGroupMemberSchema, t.Unknown()]),
)

export const GlobalNodeGroupSchema = t.Object(
  {
    GlobalNodeGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Slots: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Indicates the slot configuration and global identifier for a slice group.' },
)

export const GlobalNodeGroupListSchema = t.Array(t.Intersect([GlobalNodeGroupSchema, t.Unknown()]))

export const GlobalReplicationGroupSchema = t.Object(
  {
    GlobalReplicationGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GlobalReplicationGroupDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheNodeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Members: t.Optional(t.Intersect([GlobalReplicationGroupMemberListSchema, t.Unknown()])),
    ClusterEnabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    GlobalNodeGroups: t.Optional(t.Intersect([GlobalNodeGroupListSchema, t.Unknown()])),
    AuthTokenEnabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    TransitEncryptionEnabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    AtRestEncryptionEnabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    ARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Consists of a primary cluster that accepts writes and an associated secondary cluster that resides in a different Amazon region. The secondary cluster accepts only reads. The primary cluster automatically replicates updates to the secondary cluster.</p> <ul> <li> <p>The <b>GlobalReplicationGroupIdSuffix</b> represents the name of the Global datastore, which is what you use to associate a secondary cluster.</p> </li> </ul>',
  },
)

export const CreateGlobalReplicationGroupResultSchema = t.Object({
  GlobalReplicationGroup: t.Optional(GlobalReplicationGroupSchema),
})

export const GlobalReplicationGroupAlreadyExistsFaultSchema = t.Unknown()

export const ServiceLinkedRoleNotFoundFaultSchema = t.Unknown()

export const CreateReplicationGroupResultSchema = t.Object({
  ReplicationGroup: t.Optional(ReplicationGroupSchema),
})

export const InvalidCacheClusterStateFaultSchema = t.Unknown()

export const ReplicationGroupAlreadyExistsFaultSchema = t.Unknown()

export const InvalidUserGroupStateFaultSchema = t.Unknown()

export const NodeGroupsPerReplicationGroupQuotaExceededFaultSchema = t.Unknown()

export const GlobalReplicationGroupNotFoundFaultSchema = t.Unknown()

export const InvalidGlobalReplicationGroupStateFaultSchema = t.Unknown()

export const CreateSnapshotResultSchema = t.Object({ Snapshot: t.Optional(SnapshotSchema) })

export const SnapshotFeatureNotSupportedFaultSchema = t.Unknown()

export const EngineTypeSchema = t.String({ pattern: '[a-zA-Z]*' })

export const AuthenticationTypeSchema = t.UnionEnum(['password', 'no-password', 'iam'], {
  default: undefined,
})

export const AuthenticationSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([AuthenticationTypeSchema, t.Unknown()])),
    PasswordCount: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
  },
  { description: 'Indicates whether the user requires a password to authenticate.' },
)

export const UserSchema = t.Object({
  UserId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  UserName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Engine: t.Optional(t.Intersect([EngineTypeSchema, t.Unknown()])),
  MinimumEngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  AccessString: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  UserGroupIds: t.Optional(t.Intersect([UserGroupIdListSchema, t.Unknown()])),
  Authentication: t.Optional(t.Intersect([AuthenticationSchema, t.Unknown()])),
  ARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const InputAuthenticationTypeSchema = t.UnionEnum(
  ['password', 'no-password-required', 'iam'],
  { default: undefined },
)

export const PasswordListInputSchema = t.Array(StringSchema, { minItems: 1 })

export const UserAlreadyExistsFaultSchema = t.Unknown()

export const UserQuotaExceededFaultSchema = t.Unknown()

export const DuplicateUserNameFaultSchema = t.Unknown()

export const UserIdSchema = t.String({ pattern: '[a-zA-Z][a-zA-Z0-9\\-]*', minLength: 1 })

export const UserIdListSchema = t.Array(UserIdSchema)

export const UserGroupPendingChangesSchema = t.Object(
  {
    UserIdsToRemove: t.Optional(t.Intersect([UserIdListSchema, t.Unknown()])),
    UserIdsToAdd: t.Optional(t.Intersect([UserIdListSchema, t.Unknown()])),
  },
  { description: 'Returns the updates being applied to the user group.' },
)

export const UGReplicationGroupIdListSchema = t.Array(StringSchema)

export const UserGroupSchema = t.Object({
  UserGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Engine: t.Optional(t.Intersect([EngineTypeSchema, t.Unknown()])),
  UserIds: t.Optional(t.Intersect([UserIdListSchema, t.Unknown()])),
  MinimumEngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  PendingChanges: t.Optional(t.Intersect([UserGroupPendingChangesSchema, t.Unknown()])),
  ReplicationGroups: t.Optional(t.Intersect([UGReplicationGroupIdListSchema, t.Unknown()])),
  ARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const UserGroupAlreadyExistsFaultSchema = t.Unknown()

export const DefaultUserRequiredSchema = t.Unknown()

export const UserGroupQuotaExceededFaultSchema = t.Unknown()

export const DecreaseNodeGroupsInGlobalReplicationGroupResultSchema = t.Object({
  GlobalReplicationGroup: t.Optional(GlobalReplicationGroupSchema),
})

export const DecreaseReplicaCountResultSchema = t.Object({
  ReplicationGroup: t.Optional(ReplicationGroupSchema),
})

export const PreferredAvailabilityZoneListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const PreferredOutpostArnListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const ConfigureShardSchema = t.Object(
  {
    NodeGroupId: t.Intersect([AllowedNodeGroupIdSchema, t.Unknown()]),
    NewReplicaCount: t.Intersect([IntegerSchema, t.Unknown()]),
    PreferredAvailabilityZones: t.Optional(
      t.Intersect([PreferredAvailabilityZoneListSchema, t.Unknown()]),
    ),
    PreferredOutpostArns: t.Optional(t.Intersect([PreferredOutpostArnListSchema, t.Unknown()])),
  },
  {
    description:
      'Node group (shard) configuration options when adding or removing replicas. Each node group (shard) configuration has the following members: NodeGroupId, NewReplicaCount, and PreferredAvailabilityZones. ',
  },
)

export const NoOperationFaultSchema = t.Unknown()

export const DeleteCacheClusterResultSchema = t.Object({
  CacheCluster: t.Optional(CacheClusterSchema),
})

export const CacheSubnetGroupInUseSchema = t.Unknown()

export const DeleteGlobalReplicationGroupResultSchema = t.Object({
  GlobalReplicationGroup: t.Optional(GlobalReplicationGroupSchema),
})

export const DeleteReplicationGroupResultSchema = t.Object({
  ReplicationGroup: t.Optional(ReplicationGroupSchema),
})

export const DeleteSnapshotResultSchema = t.Object({ Snapshot: t.Optional(SnapshotSchema) })

export const InvalidUserStateFaultSchema = t.Unknown()

export const DefaultUserAssociatedToUserGroupFaultSchema = t.Unknown()

export const CacheClusterListSchema = t.Array(t.Intersect([CacheClusterSchema, t.Unknown()]))

export const CacheClusterMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheClusters: t.Optional(t.Intersect([CacheClusterListSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <code>DescribeCacheClusters</code> operation.' },
)

export const CacheEngineVersionSchema = t.Object(
  {
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheParameterGroupFamily: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheEngineDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheEngineVersionDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Provides all of the details about a particular cache engine version.' },
)

export const CacheEngineVersionListSchema = t.Array(
  t.Intersect([CacheEngineVersionSchema, t.Unknown()]),
)

export const CacheEngineVersionMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheEngineVersions: t.Optional(t.Intersect([CacheEngineVersionListSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <a>DescribeCacheEngineVersions</a> operation.' },
)

export const CacheParameterGroupListSchema = t.Array(
  t.Intersect([CacheParameterGroupSchema, t.Unknown()]),
)

export const CacheParameterGroupsMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheParameterGroups: t.Optional(t.Intersect([CacheParameterGroupListSchema, t.Unknown()])),
  },
  {
    description: 'Represents the output of a <code>DescribeCacheParameterGroups</code> operation.',
  },
)

export const ChangeTypeSchema = t.UnionEnum(['immediate', 'requires-reboot'], {
  default: undefined,
})

export const ParameterSchema = t.Object(
  {
    ParameterName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ParameterValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Source: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DataType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AllowedValues: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IsModifiable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MinimumEngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ChangeType: t.Optional(t.Intersect([ChangeTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Describes an individual setting that controls some aspect of ElastiCache behavior.',
  },
)

export const ParametersListSchema = t.Array(t.Intersect([ParameterSchema, t.Unknown()]))

export const CacheNodeTypeSpecificValueSchema = t.Object(
  {
    CacheNodeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'A value that applies only to a certain cache node type.' },
)

export const CacheNodeTypeSpecificValueListSchema = t.Array(
  t.Intersect([CacheNodeTypeSpecificValueSchema, t.Unknown()]),
)

export const CacheNodeTypeSpecificParameterSchema = t.Object(
  {
    ParameterName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Source: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DataType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AllowedValues: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IsModifiable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MinimumEngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheNodeTypeSpecificValues: t.Optional(
      t.Intersect([CacheNodeTypeSpecificValueListSchema, t.Unknown()]),
    ),
    ChangeType: t.Optional(t.Intersect([ChangeTypeSchema, t.Unknown()])),
  },
  {
    description:
      'A parameter that has a different value for each cache node type it is applied to. For example, in a Redis cluster, a <code>cache.m1.large</code> cache node type would have a larger <code>maxmemory</code> value than a <code>cache.m1.small</code> type.',
  },
)

export const CacheNodeTypeSpecificParametersListSchema = t.Array(
  t.Intersect([CacheNodeTypeSpecificParameterSchema, t.Unknown()]),
)

export const CacheParameterGroupDetailsSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersListSchema, t.Unknown()])),
    CacheNodeTypeSpecificParameters: t.Optional(
      t.Intersect([CacheNodeTypeSpecificParametersListSchema, t.Unknown()]),
    ),
  },
  { description: 'Represents the output of a <code>DescribeCacheParameters</code> operation.' },
)

export const CacheSecurityGroupsSchema = t.Array(
  t.Intersect([CacheSecurityGroupSchema, t.Unknown()]),
)

export const CacheSecurityGroupMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheSecurityGroups: t.Optional(t.Intersect([CacheSecurityGroupsSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <code>DescribeCacheSecurityGroups</code> operation.' },
)

export const CacheSubnetGroupsSchema = t.Array(t.Intersect([CacheSubnetGroupSchema, t.Unknown()]))

export const CacheSubnetGroupMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheSubnetGroups: t.Optional(t.Intersect([CacheSubnetGroupsSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <code>DescribeCacheSubnetGroups</code> operation.' },
)

export const EngineDefaultsSchema = t.Object(
  {
    CacheParameterGroupFamily: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersListSchema, t.Unknown()])),
    CacheNodeTypeSpecificParameters: t.Optional(
      t.Intersect([CacheNodeTypeSpecificParametersListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Represents the output of a <code>DescribeEngineDefaultParameters</code> operation.',
  },
)

export const DescribeEngineDefaultParametersResultSchema = t.Object({
  EngineDefaults: t.Optional(EngineDefaultsSchema),
})

export const SourceTypeSchema = t.UnionEnum(
  [
    'cache-cluster',
    'cache-parameter-group',
    'cache-security-group',
    'cache-subnet-group',
    'replication-group',
    'user',
    'user-group',
  ],
  { default: undefined },
)

export const EventSchema = t.Object(
  {
    SourceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceType: t.Optional(t.Intersect([SourceTypeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Date: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a single occurrence of something interesting within the system. Some examples of events are creating a cluster, adding or removing a cache node, or rebooting a node.',
  },
)

export const EventListSchema = t.Array(t.Intersect([EventSchema, t.Unknown()]))

export const EventsMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Events: t.Optional(t.Intersect([EventListSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <code>DescribeEvents</code> operation.' },
)

export const GlobalReplicationGroupListSchema = t.Array(
  t.Intersect([GlobalReplicationGroupSchema, t.Unknown()]),
)

export const DescribeGlobalReplicationGroupsResultSchema = t.Object({
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  GlobalReplicationGroups: t.Optional(t.Intersect([GlobalReplicationGroupListSchema, t.Unknown()])),
})

export const ReplicationGroupListSchema = t.Array(
  t.Intersect([ReplicationGroupSchema, t.Unknown()]),
)

export const ReplicationGroupMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationGroups: t.Optional(t.Intersect([ReplicationGroupListSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <code>DescribeReplicationGroups</code> operation.' },
)

export const RecurringChargeSchema = t.Object(
  {
    RecurringChargeAmount: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    RecurringChargeFrequency: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the specific price and frequency of a recurring charges for a reserved cache node, or for a reserved cache node offering.',
  },
)

export const RecurringChargeListSchema = t.Array(t.Intersect([RecurringChargeSchema, t.Unknown()]))

export const ReservedCacheNodeSchema = t.Object(
  {
    ReservedCacheNodeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReservedCacheNodesOfferingId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheNodeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    Duration: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    FixedPrice: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    UsagePrice: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    CacheNodeCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ProductDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OfferingType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RecurringCharges: t.Optional(t.Intersect([RecurringChargeListSchema, t.Unknown()])),
    ReservationARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the output of a <code>PurchaseReservedCacheNodesOffering</code> operation.',
  },
)

export const ReservedCacheNodeListSchema = t.Array(
  t.Intersect([ReservedCacheNodeSchema, t.Unknown()]),
)

export const ReservedCacheNodeMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReservedCacheNodes: t.Optional(t.Intersect([ReservedCacheNodeListSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <code>DescribeReservedCacheNodes</code> operation.' },
)

export const ReservedCacheNodesOfferingSchema = t.Object(
  {
    ReservedCacheNodesOfferingId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheNodeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Duration: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    FixedPrice: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    UsagePrice: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    ProductDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OfferingType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RecurringCharges: t.Optional(t.Intersect([RecurringChargeListSchema, t.Unknown()])),
  },
  { description: 'Describes all of the attributes of a reserved cache node offering.' },
)

export const ReservedCacheNodesOfferingListSchema = t.Array(
  t.Intersect([ReservedCacheNodesOfferingSchema, t.Unknown()]),
)

export const ReservedCacheNodesOfferingMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReservedCacheNodesOfferings: t.Optional(
      t.Intersect([ReservedCacheNodesOfferingListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Represents the output of a <code>DescribeReservedCacheNodesOfferings</code> operation.',
  },
)

export const ReservedCacheNodesOfferingNotFoundFaultSchema = t.Unknown()

export const ServiceUpdateSeveritySchema = t.UnionEnum(['critical', 'important', 'medium', 'low'], {
  default: undefined,
})

export const ServiceUpdateStatusSchema = t.UnionEnum(['available', 'cancelled', 'expired'], {
  default: undefined,
})

export const ServiceUpdateTypeSchema = t.Literal('security-update')

export const ServiceUpdateSchema = t.Object(
  {
    ServiceUpdateName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ServiceUpdateReleaseDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    ServiceUpdateEndDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    ServiceUpdateSeverity: t.Optional(t.Intersect([ServiceUpdateSeveritySchema, t.Unknown()])),
    ServiceUpdateRecommendedApplyByDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    ServiceUpdateStatus: t.Optional(t.Intersect([ServiceUpdateStatusSchema, t.Unknown()])),
    ServiceUpdateDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ServiceUpdateType: t.Optional(t.Intersect([ServiceUpdateTypeSchema, t.Unknown()])),
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutoUpdateAfterRecommendedApplyByDate: t.Optional(
      t.Intersect([BooleanOptionalSchema, t.Unknown()]),
    ),
    EstimatedUpdateTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'An update that you can apply to your Redis clusters.' },
)

export const ServiceUpdateListSchema = t.Array(t.Intersect([ServiceUpdateSchema, t.Unknown()]))

export const ServiceUpdatesMessageSchema = t.Object({
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ServiceUpdates: t.Optional(t.Intersect([ServiceUpdateListSchema, t.Unknown()])),
})

export const SnapshotListSchema = t.Array(t.Intersect([SnapshotSchema, t.Unknown()]))

export const DescribeSnapshotsListMessageSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Snapshots: t.Optional(t.Intersect([SnapshotListSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <code>DescribeSnapshots</code> operation.' },
)

export const SlaMetSchema = t.UnionEnum(['yes', 'no', 'n/a'], { default: undefined })

export const NodeUpdateStatusSchema = t.UnionEnum(
  ['not-applied', 'waiting-to-start', 'in-progress', 'stopping', 'stopped', 'complete'],
  { default: undefined },
)

export const NodeUpdateInitiatedBySchema = t.UnionEnum(['system', 'customer'], {
  default: undefined,
})

export const NodeGroupMemberUpdateStatusSchema = t.Object(
  {
    CacheClusterId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheNodeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NodeUpdateStatus: t.Optional(t.Intersect([NodeUpdateStatusSchema, t.Unknown()])),
    NodeDeletionDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    NodeUpdateStartDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    NodeUpdateEndDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    NodeUpdateInitiatedBy: t.Optional(t.Intersect([NodeUpdateInitiatedBySchema, t.Unknown()])),
    NodeUpdateInitiatedDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    NodeUpdateStatusModifiedDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
  },
  { description: 'The status of the service update on the node group member ' },
)

export const NodeGroupMemberUpdateStatusListSchema = t.Array(
  t.Intersect([NodeGroupMemberUpdateStatusSchema, t.Unknown()]),
)

export const NodeGroupUpdateStatusSchema = t.Object(
  {
    NodeGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NodeGroupMemberUpdateStatus: t.Optional(
      t.Intersect([NodeGroupMemberUpdateStatusListSchema, t.Unknown()]),
    ),
  },
  { description: 'The status of the service update on the node group ' },
)

export const NodeGroupUpdateStatusListSchema = t.Array(
  t.Intersect([NodeGroupUpdateStatusSchema, t.Unknown()]),
)

export const CacheNodeUpdateStatusSchema = t.Object(
  {
    CacheNodeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NodeUpdateStatus: t.Optional(t.Intersect([NodeUpdateStatusSchema, t.Unknown()])),
    NodeDeletionDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    NodeUpdateStartDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    NodeUpdateEndDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    NodeUpdateInitiatedBy: t.Optional(t.Intersect([NodeUpdateInitiatedBySchema, t.Unknown()])),
    NodeUpdateInitiatedDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    NodeUpdateStatusModifiedDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
  },
  { description: 'The status of the service update on the cache node' },
)

export const CacheNodeUpdateStatusListSchema = t.Array(
  t.Intersect([CacheNodeUpdateStatusSchema, t.Unknown()]),
)

export const UpdateActionSchema = t.Object(
  {
    ReplicationGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheClusterId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ServiceUpdateName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ServiceUpdateReleaseDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    ServiceUpdateSeverity: t.Optional(t.Intersect([ServiceUpdateSeveritySchema, t.Unknown()])),
    ServiceUpdateStatus: t.Optional(t.Intersect([ServiceUpdateStatusSchema, t.Unknown()])),
    ServiceUpdateRecommendedApplyByDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    ServiceUpdateType: t.Optional(t.Intersect([ServiceUpdateTypeSchema, t.Unknown()])),
    UpdateActionAvailableDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    UpdateActionStatus: t.Optional(t.Intersect([UpdateActionStatusSchema, t.Unknown()])),
    NodesUpdated: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UpdateActionStatusModifiedDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    SlaMet: t.Optional(t.Intersect([SlaMetSchema, t.Unknown()])),
    NodeGroupUpdateStatus: t.Optional(t.Intersect([NodeGroupUpdateStatusListSchema, t.Unknown()])),
    CacheNodeUpdateStatus: t.Optional(t.Intersect([CacheNodeUpdateStatusListSchema, t.Unknown()])),
    EstimatedUpdateTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The status of the service update for a specific replication group' },
)

export const UpdateActionListSchema = t.Array(t.Intersect([UpdateActionSchema, t.Unknown()]))

export const UpdateActionsMessageSchema = t.Object({
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  UpdateActions: t.Optional(t.Intersect([UpdateActionListSchema, t.Unknown()])),
})

export const UserGroupListSchema = t.Array(UserGroupSchema)

export const DescribeUserGroupsResultSchema = t.Object({
  UserGroups: t.Optional(t.Intersect([UserGroupListSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const UserListSchema = t.Array(UserSchema)

export const DescribeUsersResultSchema = t.Object({
  Users: t.Optional(t.Intersect([UserListSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const FilterNameSchema = t.String({ pattern: '.*\\S.*' })

export const FilterValueSchema = t.String({ pattern: '.*\\S.*' })

export const FilterValueListSchema = t.Array(FilterValueSchema, { minItems: 1 })

export const FilterSchema = t.Object(
  {
    Name: t.Intersect([FilterNameSchema, t.Unknown()]),
    Values: t.Intersect([FilterValueListSchema, t.Unknown()]),
  },
  { description: 'Used to streamline results of a search based on the property being filtered.' },
)

export const DisassociateGlobalReplicationGroupResultSchema = t.Object({
  GlobalReplicationGroup: t.Optional(GlobalReplicationGroupSchema),
})

export const FailoverGlobalReplicationGroupResultSchema = t.Object({
  GlobalReplicationGroup: t.Optional(GlobalReplicationGroupSchema),
})

export const IncreaseNodeGroupsInGlobalReplicationGroupResultSchema = t.Object({
  GlobalReplicationGroup: t.Optional(GlobalReplicationGroupSchema),
})

export const ReshardingConfigurationSchema = t.Object(
  {
    NodeGroupId: t.Optional(t.Intersect([AllowedNodeGroupIdSchema, t.Unknown()])),
    PreferredAvailabilityZones: t.Optional(t.Intersect([AvailabilityZonesListSchema, t.Unknown()])),
  },
  {
    description:
      'A list of <code>PreferredAvailabilityZones</code> objects that specifies the configuration of a node group in the resharded cluster.',
  },
)

export const ReshardingConfigurationListSchema = t.Array(
  t.Intersect([ReshardingConfigurationSchema, t.Unknown()]),
)

export const RegionalConfigurationSchema = t.Object(
  {
    ReplicationGroupId: t.Intersect([StringSchema, t.Unknown()]),
    ReplicationGroupRegion: t.Intersect([StringSchema, t.Unknown()]),
    ReshardingConfiguration: t.Intersect([ReshardingConfigurationListSchema, t.Unknown()]),
  },
  { description: 'A list of the replication groups ' },
)

export const IncreaseReplicaCountResultSchema = t.Object({
  ReplicationGroup: t.Optional(ReplicationGroupSchema),
})

export const InvalidKMSKeyFaultSchema = t.Unknown()

export const NodeTypeListSchema = t.Array(StringSchema)

export const AllowedNodeTypeModificationsMessageSchema = t.Object(
  {
    ScaleUpModifications: t.Optional(t.Intersect([NodeTypeListSchema, t.Unknown()])),
    ScaleDownModifications: t.Optional(t.Intersect([NodeTypeListSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the allowed node types you can use to modify your cluster or replication group.',
  },
)

export const ModifyCacheClusterResultSchema = t.Object({
  CacheCluster: t.Optional(CacheClusterSchema),
})

export const CacheParameterGroupNameMessageSchema = t.Object(
  { CacheParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      '<p>Represents the output of one of the following operations:</p> <ul> <li> <p> <code>ModifyCacheParameterGroup</code> </p> </li> <li> <p> <code>ResetCacheParameterGroup</code> </p> </li> </ul>',
  },
)

export const ParameterNameValueSchema = t.Object(
  {
    ParameterName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ParameterValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a name-value pair that is used to update the value of a parameter.' },
)

export const ModifyCacheSubnetGroupResultSchema = t.Object({
  CacheSubnetGroup: t.Optional(CacheSubnetGroupSchema),
})

export const SubnetInUseSchema = t.Unknown()

export const ModifyGlobalReplicationGroupResultSchema = t.Object({
  GlobalReplicationGroup: t.Optional(GlobalReplicationGroupSchema),
})

export const ModifyReplicationGroupResultSchema = t.Object({
  ReplicationGroup: t.Optional(ReplicationGroupSchema),
})

export const ModifyReplicationGroupShardConfigurationResultSchema = t.Object({
  ReplicationGroup: t.Optional(ReplicationGroupSchema),
})

export const PurchaseReservedCacheNodesOfferingResultSchema = t.Object({
  ReservedCacheNode: t.Optional(ReservedCacheNodeSchema),
})

export const ReservedCacheNodeAlreadyExistsFaultSchema = t.Unknown()

export const ReservedCacheNodeQuotaExceededFaultSchema = t.Unknown()

export const RebalanceSlotsInGlobalReplicationGroupResultSchema = t.Object({
  GlobalReplicationGroup: t.Optional(GlobalReplicationGroupSchema),
})

export const RebootCacheClusterResultSchema = t.Object({
  CacheCluster: t.Optional(CacheClusterSchema),
})

export const TagNotFoundFaultSchema = t.Unknown()

export const RevokeCacheSecurityGroupIngressResultSchema = t.Object({
  CacheSecurityGroup: t.Optional(CacheSecurityGroupSchema),
})

export const AuthorizationNotFoundFaultSchema = t.Unknown()

export const StartMigrationResponseSchema = t.Object({
  ReplicationGroup: t.Optional(ReplicationGroupSchema),
})

export const CustomerNodeEndpointSchema = t.Object(
  {
    Address: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
  },
  { description: 'The endpoint from which data should be migrated.' },
)

export const ReplicationGroupAlreadyUnderMigrationFaultSchema = t.Unknown()

export const TestFailoverResultSchema = t.Object({
  ReplicationGroup: t.Optional(ReplicationGroupSchema),
})

export const APICallRateForCustomerExceededFaultSchema = t.Unknown()

export const NodeGroupNotFoundFaultSchema = t.Unknown()

export const TestFailoverNotAvailableFaultSchema = t.Unknown()

export const AZModeSchema = t.UnionEnum(['single-az', 'cross-az'], { default: undefined })

export const AccessStringSchema = t.String({ pattern: '.*\\S.*' })

export const AddTagsToResourceMessageSchema = t.Object(
  {
    ResourceName: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  {
    title: 'AddTagsToResourceMessage',
    description: 'Represents the input of an AddTagsToResource operation.',
  },
)

export const AuthTokenUpdateStrategyTypeSchema = t.UnionEnum(['SET', 'ROTATE', 'DELETE'], {
  default: undefined,
})

export const AuthenticationModeSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([InputAuthenticationTypeSchema, t.Unknown()])),
    Passwords: t.Optional(t.Intersect([PasswordListInputSchema, t.Unknown()])),
  },
  { description: 'Specifies the authentication mode to use.' },
)

export const AuthorizeCacheSecurityGroupIngressMessageSchema = t.Object(
  {
    CacheSecurityGroupName: t.Intersect([StringSchema, t.Unknown()]),
    EC2SecurityGroupName: t.Intersect([StringSchema, t.Unknown()]),
    EC2SecurityGroupOwnerId: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    title: 'AuthorizeCacheSecurityGroupIngressMessage',
    description: 'Represents the input of an AuthorizeCacheSecurityGroupIngress operation.',
  },
)

export const ReplicationGroupIdListSchema = t.Array(StringSchema, { maxItems: 20 })

export const CacheClusterIdListSchema = t.Array(StringSchema, { maxItems: 20 })

export const BatchApplyUpdateActionMessageSchema = t.Object(
  {
    ReplicationGroupIds: t.Optional(t.Intersect([ReplicationGroupIdListSchema, t.Unknown()])),
    CacheClusterIds: t.Optional(t.Intersect([CacheClusterIdListSchema, t.Unknown()])),
    ServiceUpdateName: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'BatchApplyUpdateActionMessage' },
)

export const BatchStopUpdateActionMessageSchema = t.Object(
  {
    ReplicationGroupIds: t.Optional(t.Intersect([ReplicationGroupIdListSchema, t.Unknown()])),
    CacheClusterIds: t.Optional(t.Intersect([CacheClusterIdListSchema, t.Unknown()])),
    ServiceUpdateName: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'BatchStopUpdateActionMessage' },
)

export const CacheSecurityGroupNameListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const CompleteMigrationMessageSchema = t.Object(
  {
    ReplicationGroupId: t.Intersect([StringSchema, t.Unknown()]),
    Force: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CompleteMigrationMessage' },
)

export const CopySnapshotMessageSchema = t.Object(
  {
    SourceSnapshotName: t.Intersect([StringSchema, t.Unknown()]),
    TargetSnapshotName: t.Intersect([StringSchema, t.Unknown()]),
    TargetBucket: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    title: 'CopySnapshotMessage',
    description: 'Represents the input of a <code>CopySnapshotMessage</code> operation.',
  },
)

export const SecurityGroupIdsListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const SnapshotArnsListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const OutpostModeSchema = t.UnionEnum(['single-outpost', 'cross-outpost'], {
  default: undefined,
})

export const LogDeliveryConfigurationRequestListSchema = t.Array(
  t.Intersect([LogDeliveryConfigurationRequestSchema, t.Unknown()]),
)

export const CreateCacheClusterMessageSchema = t.Object(
  {
    CacheClusterId: t.Intersect([StringSchema, t.Unknown()]),
    ReplicationGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AZMode: t.Optional(t.Intersect([AZModeSchema, t.Unknown()])),
    PreferredAvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreferredAvailabilityZones: t.Optional(
      t.Intersect([PreferredAvailabilityZoneListSchema, t.Unknown()]),
    ),
    NumCacheNodes: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    CacheNodeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheSubnetGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheSecurityGroupNames: t.Optional(
      t.Intersect([CacheSecurityGroupNameListSchema, t.Unknown()]),
    ),
    SecurityGroupIds: t.Optional(t.Intersect([SecurityGroupIdsListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    SnapshotArns: t.Optional(t.Intersect([SnapshotArnsListSchema, t.Unknown()])),
    SnapshotName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreferredMaintenanceWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    NotificationTopicArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutoMinorVersionUpgrade: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    SnapshotRetentionLimit: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    SnapshotWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AuthToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OutpostMode: t.Optional(t.Intersect([OutpostModeSchema, t.Unknown()])),
    PreferredOutpostArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreferredOutpostArns: t.Optional(t.Intersect([PreferredOutpostArnListSchema, t.Unknown()])),
    LogDeliveryConfigurations: t.Optional(
      t.Intersect([LogDeliveryConfigurationRequestListSchema, t.Unknown()]),
    ),
    TransitEncryptionEnabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    NetworkType: t.Optional(t.Intersect([NetworkTypeSchema, t.Unknown()])),
    IpDiscovery: t.Optional(t.Intersect([IpDiscoverySchema, t.Unknown()])),
  },
  {
    title: 'CreateCacheClusterMessage',
    description: 'Represents the input of a CreateCacheCluster operation.',
  },
)

export const CreateCacheParameterGroupMessageSchema = t.Object(
  {
    CacheParameterGroupName: t.Intersect([StringSchema, t.Unknown()]),
    CacheParameterGroupFamily: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    title: 'CreateCacheParameterGroupMessage',
    description: 'Represents the input of a <code>CreateCacheParameterGroup</code> operation.',
  },
)

export const CreateCacheSecurityGroupMessageSchema = t.Object(
  {
    CacheSecurityGroupName: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    title: 'CreateCacheSecurityGroupMessage',
    description: 'Represents the input of a <code>CreateCacheSecurityGroup</code> operation.',
  },
)

export const SubnetIdentifierListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const CreateCacheSubnetGroupMessageSchema = t.Object(
  {
    CacheSubnetGroupName: t.Intersect([StringSchema, t.Unknown()]),
    CacheSubnetGroupDescription: t.Intersect([StringSchema, t.Unknown()]),
    SubnetIds: t.Intersect([SubnetIdentifierListSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    title: 'CreateCacheSubnetGroupMessage',
    description: 'Represents the input of a <code>CreateCacheSubnetGroup</code> operation.',
  },
)

export const CreateGlobalReplicationGroupMessageSchema = t.Object(
  {
    GlobalReplicationGroupIdSuffix: t.Intersect([StringSchema, t.Unknown()]),
    GlobalReplicationGroupDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrimaryReplicationGroupId: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'CreateGlobalReplicationGroupMessage' },
)

export const NodeGroupConfigurationListSchema = t.Array(
  t.Intersect([NodeGroupConfigurationSchema, t.Unknown()]),
)

export const UserGroupIdListInputSchema = t.Array(UserGroupIdSchema, { minItems: 1 })

export const CreateReplicationGroupMessageSchema = t.Object(
  {
    ReplicationGroupId: t.Intersect([StringSchema, t.Unknown()]),
    ReplicationGroupDescription: t.Intersect([StringSchema, t.Unknown()]),
    GlobalReplicationGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrimaryClusterId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutomaticFailoverEnabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    MultiAZEnabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    NumCacheClusters: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    PreferredCacheClusterAZs: t.Optional(t.Intersect([AvailabilityZonesListSchema, t.Unknown()])),
    NumNodeGroups: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    ReplicasPerNodeGroup: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    NodeGroupConfiguration: t.Optional(
      t.Intersect([NodeGroupConfigurationListSchema, t.Unknown()]),
    ),
    CacheNodeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheSubnetGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheSecurityGroupNames: t.Optional(
      t.Intersect([CacheSecurityGroupNameListSchema, t.Unknown()]),
    ),
    SecurityGroupIds: t.Optional(t.Intersect([SecurityGroupIdsListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    SnapshotArns: t.Optional(t.Intersect([SnapshotArnsListSchema, t.Unknown()])),
    SnapshotName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreferredMaintenanceWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    NotificationTopicArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutoMinorVersionUpgrade: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    SnapshotRetentionLimit: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    SnapshotWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AuthToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TransitEncryptionEnabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    AtRestEncryptionEnabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UserGroupIds: t.Optional(t.Intersect([UserGroupIdListInputSchema, t.Unknown()])),
    LogDeliveryConfigurations: t.Optional(
      t.Intersect([LogDeliveryConfigurationRequestListSchema, t.Unknown()]),
    ),
    DataTieringEnabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    NetworkType: t.Optional(t.Intersect([NetworkTypeSchema, t.Unknown()])),
    IpDiscovery: t.Optional(t.Intersect([IpDiscoverySchema, t.Unknown()])),
    TransitEncryptionMode: t.Optional(t.Intersect([TransitEncryptionModeSchema, t.Unknown()])),
    ClusterMode: t.Optional(t.Intersect([ClusterModeSchema, t.Unknown()])),
  },
  {
    title: 'CreateReplicationGroupMessage',
    description: 'Represents the input of a <code>CreateReplicationGroup</code> operation.',
  },
)

export const CreateSnapshotMessageSchema = t.Object(
  {
    ReplicationGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheClusterId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotName: t.Intersect([StringSchema, t.Unknown()]),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    title: 'CreateSnapshotMessage',
    description: 'Represents the input of a <code>CreateSnapshot</code> operation.',
  },
)

export const UserIdListInputSchema = t.Array(UserIdSchema, { minItems: 1 })

export const CreateUserGroupMessageSchema = t.Object(
  {
    UserGroupId: t.Intersect([StringSchema, t.Unknown()]),
    Engine: t.Intersect([EngineTypeSchema, t.Unknown()]),
    UserIds: t.Optional(t.Intersect([UserIdListInputSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateUserGroupMessage' },
)

export const UserNameSchema = t.String({ minLength: 1 })

export const CreateUserMessageSchema = t.Object(
  {
    UserId: t.Intersect([UserIdSchema, t.Unknown()]),
    UserName: t.Intersect([UserNameSchema, t.Unknown()]),
    Engine: t.Intersect([EngineTypeSchema, t.Unknown()]),
    Passwords: t.Optional(t.Intersect([PasswordListInputSchema, t.Unknown()])),
    AccessString: t.Intersect([AccessStringSchema, t.Unknown()]),
    NoPasswordRequired: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    AuthenticationMode: t.Optional(t.Intersect([AuthenticationModeSchema, t.Unknown()])),
  },
  { title: 'CreateUserMessage' },
)

export const CustomerNodeEndpointListSchema = t.Array(CustomerNodeEndpointSchema)

export const GlobalNodeGroupIdListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const DecreaseNodeGroupsInGlobalReplicationGroupMessageSchema = t.Object(
  {
    GlobalReplicationGroupId: t.Intersect([StringSchema, t.Unknown()]),
    NodeGroupCount: t.Intersect([IntegerSchema, t.Unknown()]),
    GlobalNodeGroupsToRemove: t.Optional(t.Intersect([GlobalNodeGroupIdListSchema, t.Unknown()])),
    GlobalNodeGroupsToRetain: t.Optional(t.Intersect([GlobalNodeGroupIdListSchema, t.Unknown()])),
    ApplyImmediately: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  { title: 'DecreaseNodeGroupsInGlobalReplicationGroupMessage' },
)

export const ReplicaConfigurationListSchema = t.Array(
  t.Intersect([ConfigureShardSchema, t.Unknown()]),
)

export const RemoveReplicasListSchema = t.Array(StringSchema)

export const DecreaseReplicaCountMessageSchema = t.Object(
  {
    ReplicationGroupId: t.Intersect([StringSchema, t.Unknown()]),
    NewReplicaCount: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    ReplicaConfiguration: t.Optional(t.Intersect([ReplicaConfigurationListSchema, t.Unknown()])),
    ReplicasToRemove: t.Optional(t.Intersect([RemoveReplicasListSchema, t.Unknown()])),
    ApplyImmediately: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  { title: 'DecreaseReplicaCountMessage' },
)

export const DeleteCacheClusterMessageSchema = t.Object(
  {
    CacheClusterId: t.Intersect([StringSchema, t.Unknown()]),
    FinalSnapshotIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'DeleteCacheClusterMessage',
    description: 'Represents the input of a <code>DeleteCacheCluster</code> operation.',
  },
)

export const DeleteCacheParameterGroupMessageSchema = t.Object(
  { CacheParameterGroupName: t.Intersect([StringSchema, t.Unknown()]) },
  {
    title: 'DeleteCacheParameterGroupMessage',
    description: 'Represents the input of a <code>DeleteCacheParameterGroup</code> operation.',
  },
)

export const DeleteCacheSecurityGroupMessageSchema = t.Object(
  { CacheSecurityGroupName: t.Intersect([StringSchema, t.Unknown()]) },
  {
    title: 'DeleteCacheSecurityGroupMessage',
    description: 'Represents the input of a <code>DeleteCacheSecurityGroup</code> operation.',
  },
)

export const DeleteCacheSubnetGroupMessageSchema = t.Object(
  { CacheSubnetGroupName: t.Intersect([StringSchema, t.Unknown()]) },
  {
    title: 'DeleteCacheSubnetGroupMessage',
    description: 'Represents the input of a <code>DeleteCacheSubnetGroup</code> operation.',
  },
)

export const DeleteGlobalReplicationGroupMessageSchema = t.Object(
  {
    GlobalReplicationGroupId: t.Intersect([StringSchema, t.Unknown()]),
    RetainPrimaryReplicationGroup: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  { title: 'DeleteGlobalReplicationGroupMessage' },
)

export const DeleteReplicationGroupMessageSchema = t.Object(
  {
    ReplicationGroupId: t.Intersect([StringSchema, t.Unknown()]),
    RetainPrimaryCluster: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    FinalSnapshotIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'DeleteReplicationGroupMessage',
    description: 'Represents the input of a <code>DeleteReplicationGroup</code> operation.',
  },
)

export const DeleteSnapshotMessageSchema = t.Object(
  { SnapshotName: t.Intersect([StringSchema, t.Unknown()]) },
  {
    title: 'DeleteSnapshotMessage',
    description: 'Represents the input of a <code>DeleteSnapshot</code> operation.',
  },
)

export const DeleteUserGroupMessageSchema = t.Object(
  { UserGroupId: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteUserGroupMessage' },
)

export const DeleteUserMessageSchema = t.Object(
  { UserId: t.Intersect([UserIdSchema, t.Unknown()]) },
  { title: 'DeleteUserMessage' },
)

export const DescribeCacheClustersMessageSchema = t.Object(
  {
    CacheClusterId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ShowCacheNodeInfo: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    ShowCacheClustersNotInReplicationGroups: t.Optional(
      t.Intersect([BooleanOptionalSchema, t.Unknown()]),
    ),
  },
  {
    title: 'DescribeCacheClustersMessage',
    description: 'Represents the input of a <code>DescribeCacheClusters</code> operation.',
  },
)

export const DescribeCacheEngineVersionsMessageSchema = t.Object(
  {
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheParameterGroupFamily: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultOnly: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    title: 'DescribeCacheEngineVersionsMessage',
    description: 'Represents the input of a <code>DescribeCacheEngineVersions</code> operation.',
  },
)

export const DescribeCacheParameterGroupsMessageSchema = t.Object(
  {
    CacheParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'DescribeCacheParameterGroupsMessage',
    description: 'Represents the input of a <code>DescribeCacheParameterGroups</code> operation.',
  },
)

export const DescribeCacheParametersMessageSchema = t.Object(
  {
    CacheParameterGroupName: t.Intersect([StringSchema, t.Unknown()]),
    Source: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'DescribeCacheParametersMessage',
    description: 'Represents the input of a <code>DescribeCacheParameters</code> operation.',
  },
)

export const DescribeCacheSecurityGroupsMessageSchema = t.Object(
  {
    CacheSecurityGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'DescribeCacheSecurityGroupsMessage',
    description: 'Represents the input of a <code>DescribeCacheSecurityGroups</code> operation.',
  },
)

export const DescribeCacheSubnetGroupsMessageSchema = t.Object(
  {
    CacheSubnetGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'DescribeCacheSubnetGroupsMessage',
    description: 'Represents the input of a <code>DescribeCacheSubnetGroups</code> operation.',
  },
)

export const DescribeEngineDefaultParametersMessageSchema = t.Object(
  {
    CacheParameterGroupFamily: t.Intersect([StringSchema, t.Unknown()]),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'DescribeEngineDefaultParametersMessage',
    description:
      'Represents the input of a <code>DescribeEngineDefaultParameters</code> operation.',
  },
)

export const DescribeEventsMessageSchema = t.Object(
  {
    SourceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceType: t.Optional(t.Intersect([SourceTypeSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    Duration: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'DescribeEventsMessage',
    description: 'Represents the input of a <code>DescribeEvents</code> operation.',
  },
)

export const DescribeGlobalReplicationGroupsMessageSchema = t.Object(
  {
    GlobalReplicationGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ShowMemberInfo: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { title: 'DescribeGlobalReplicationGroupsMessage' },
)

export const DescribeReplicationGroupsMessageSchema = t.Object(
  {
    ReplicationGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'DescribeReplicationGroupsMessage',
    description: 'Represents the input of a <code>DescribeReplicationGroups</code> operation.',
  },
)

export const DescribeReservedCacheNodesMessageSchema = t.Object(
  {
    ReservedCacheNodeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReservedCacheNodesOfferingId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheNodeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Duration: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ProductDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OfferingType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'DescribeReservedCacheNodesMessage',
    description: 'Represents the input of a <code>DescribeReservedCacheNodes</code> operation.',
  },
)

export const DescribeReservedCacheNodesOfferingsMessageSchema = t.Object(
  {
    ReservedCacheNodesOfferingId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheNodeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Duration: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ProductDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OfferingType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'DescribeReservedCacheNodesOfferingsMessage',
    description:
      'Represents the input of a <code>DescribeReservedCacheNodesOfferings</code> operation.',
  },
)

export const ServiceUpdateStatusListSchema = t.Array(ServiceUpdateStatusSchema, { maxItems: 3 })

export const DescribeServiceUpdatesMessageSchema = t.Object(
  {
    ServiceUpdateName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ServiceUpdateStatus: t.Optional(t.Intersect([ServiceUpdateStatusListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeServiceUpdatesMessage' },
)

export const DescribeSnapshotsMessageSchema = t.Object(
  {
    ReplicationGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheClusterId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotSource: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    ShowNodeGroupConfig: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  {
    title: 'DescribeSnapshotsMessage',
    description: 'Represents the input of a <code>DescribeSnapshotsMessage</code> operation.',
  },
)

export const TimeRangeFilterSchema = t.Object(
  {
    StartTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
  },
  {
    description:
      'Filters update actions from the service updates that are in available status during the time range.',
  },
)

export const UpdateActionStatusListSchema = t.Array(UpdateActionStatusSchema, { maxItems: 9 })

export const DescribeUpdateActionsMessageSchema = t.Object(
  {
    ServiceUpdateName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationGroupIds: t.Optional(t.Intersect([ReplicationGroupIdListSchema, t.Unknown()])),
    CacheClusterIds: t.Optional(t.Intersect([CacheClusterIdListSchema, t.Unknown()])),
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ServiceUpdateStatus: t.Optional(t.Intersect([ServiceUpdateStatusListSchema, t.Unknown()])),
    ServiceUpdateTimeRange: t.Optional(t.Intersect([TimeRangeFilterSchema, t.Unknown()])),
    UpdateActionStatus: t.Optional(t.Intersect([UpdateActionStatusListSchema, t.Unknown()])),
    ShowNodeLevelUpdateStatus: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeUpdateActionsMessage' },
)

export const DescribeUserGroupsMessageSchema = t.Object(
  {
    UserGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeUserGroupsMessage' },
)

export const FilterListSchema = t.Array(FilterSchema)

export const DescribeUsersMessageSchema = t.Object(
  {
    Engine: t.Optional(t.Intersect([EngineTypeSchema, t.Unknown()])),
    UserId: t.Optional(t.Intersect([UserIdSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeUsersMessage' },
)

export const DisassociateGlobalReplicationGroupMessageSchema = t.Object(
  {
    GlobalReplicationGroupId: t.Intersect([StringSchema, t.Unknown()]),
    ReplicationGroupId: t.Intersect([StringSchema, t.Unknown()]),
    ReplicationGroupRegion: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'DisassociateGlobalReplicationGroupMessage' },
)

export const FailoverGlobalReplicationGroupMessageSchema = t.Object(
  {
    GlobalReplicationGroupId: t.Intersect([StringSchema, t.Unknown()]),
    PrimaryRegion: t.Intersect([StringSchema, t.Unknown()]),
    PrimaryReplicationGroupId: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'FailoverGlobalReplicationGroupMessage' },
)

export const RegionalConfigurationListSchema = t.Array(
  t.Intersect([RegionalConfigurationSchema, t.Unknown()]),
)

export const IncreaseNodeGroupsInGlobalReplicationGroupMessageSchema = t.Object(
  {
    GlobalReplicationGroupId: t.Intersect([StringSchema, t.Unknown()]),
    NodeGroupCount: t.Intersect([IntegerSchema, t.Unknown()]),
    RegionalConfigurations: t.Optional(t.Intersect([RegionalConfigurationListSchema, t.Unknown()])),
    ApplyImmediately: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  { title: 'IncreaseNodeGroupsInGlobalReplicationGroupMessage' },
)

export const IncreaseReplicaCountMessageSchema = t.Object(
  {
    ReplicationGroupId: t.Intersect([StringSchema, t.Unknown()]),
    NewReplicaCount: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    ReplicaConfiguration: t.Optional(t.Intersect([ReplicaConfigurationListSchema, t.Unknown()])),
    ApplyImmediately: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  { title: 'IncreaseReplicaCountMessage' },
)

export const KeyListSchema = t.Array(StringSchema)

export const ListAllowedNodeTypeModificationsMessageSchema = t.Object(
  {
    CacheClusterId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'ListAllowedNodeTypeModificationsMessage',
    description:
      'The input parameters for the <code>ListAllowedNodeTypeModifications</code> operation.',
  },
)

export const ListTagsForResourceMessageSchema = t.Object(
  { ResourceName: t.Intersect([StringSchema, t.Unknown()]) },
  {
    title: 'ListTagsForResourceMessage',
    description: 'The input parameters for the <code>ListTagsForResource</code> operation.',
  },
)

export const ModifyCacheClusterMessageSchema = t.Object(
  {
    CacheClusterId: t.Intersect([StringSchema, t.Unknown()]),
    NumCacheNodes: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    CacheNodeIdsToRemove: t.Optional(t.Intersect([CacheNodeIdsListSchema, t.Unknown()])),
    AZMode: t.Optional(t.Intersect([AZModeSchema, t.Unknown()])),
    NewAvailabilityZones: t.Optional(
      t.Intersect([PreferredAvailabilityZoneListSchema, t.Unknown()]),
    ),
    CacheSecurityGroupNames: t.Optional(
      t.Intersect([CacheSecurityGroupNameListSchema, t.Unknown()]),
    ),
    SecurityGroupIds: t.Optional(t.Intersect([SecurityGroupIdsListSchema, t.Unknown()])),
    PreferredMaintenanceWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NotificationTopicArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NotificationTopicStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ApplyImmediately: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutoMinorVersionUpgrade: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    SnapshotRetentionLimit: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    SnapshotWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheNodeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AuthToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AuthTokenUpdateStrategy: t.Optional(
      t.Intersect([AuthTokenUpdateStrategyTypeSchema, t.Unknown()]),
    ),
    LogDeliveryConfigurations: t.Optional(
      t.Intersect([LogDeliveryConfigurationRequestListSchema, t.Unknown()]),
    ),
    IpDiscovery: t.Optional(t.Intersect([IpDiscoverySchema, t.Unknown()])),
  },
  {
    title: 'ModifyCacheClusterMessage',
    description: 'Represents the input of a <code>ModifyCacheCluster</code> operation.',
  },
)

export const ParameterNameValueListSchema = t.Array(
  t.Intersect([ParameterNameValueSchema, t.Unknown()]),
)

export const ModifyCacheParameterGroupMessageSchema = t.Object(
  {
    CacheParameterGroupName: t.Intersect([StringSchema, t.Unknown()]),
    ParameterNameValues: t.Intersect([ParameterNameValueListSchema, t.Unknown()]),
  },
  {
    title: 'ModifyCacheParameterGroupMessage',
    description: 'Represents the input of a <code>ModifyCacheParameterGroup</code> operation.',
  },
)

export const ModifyCacheSubnetGroupMessageSchema = t.Object(
  {
    CacheSubnetGroupName: t.Intersect([StringSchema, t.Unknown()]),
    CacheSubnetGroupDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubnetIds: t.Optional(t.Intersect([SubnetIdentifierListSchema, t.Unknown()])),
  },
  {
    title: 'ModifyCacheSubnetGroupMessage',
    description: 'Represents the input of a <code>ModifyCacheSubnetGroup</code> operation.',
  },
)

export const ModifyGlobalReplicationGroupMessageSchema = t.Object(
  {
    GlobalReplicationGroupId: t.Intersect([StringSchema, t.Unknown()]),
    ApplyImmediately: t.Intersect([BooleanSchema, t.Unknown()]),
    CacheNodeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GlobalReplicationGroupDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutomaticFailoverEnabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { title: 'ModifyGlobalReplicationGroupMessage' },
)

export const ModifyReplicationGroupMessageSchema = t.Object(
  {
    ReplicationGroupId: t.Intersect([StringSchema, t.Unknown()]),
    ReplicationGroupDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrimaryClusterId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshottingClusterId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutomaticFailoverEnabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    MultiAZEnabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    NodeGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheSecurityGroupNames: t.Optional(
      t.Intersect([CacheSecurityGroupNameListSchema, t.Unknown()]),
    ),
    SecurityGroupIds: t.Optional(t.Intersect([SecurityGroupIdsListSchema, t.Unknown()])),
    PreferredMaintenanceWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NotificationTopicArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NotificationTopicStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ApplyImmediately: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutoMinorVersionUpgrade: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    SnapshotRetentionLimit: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    SnapshotWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheNodeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AuthToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AuthTokenUpdateStrategy: t.Optional(
      t.Intersect([AuthTokenUpdateStrategyTypeSchema, t.Unknown()]),
    ),
    UserGroupIdsToAdd: t.Optional(t.Intersect([UserGroupIdListSchema, t.Unknown()])),
    UserGroupIdsToRemove: t.Optional(t.Intersect([UserGroupIdListSchema, t.Unknown()])),
    RemoveUserGroups: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    LogDeliveryConfigurations: t.Optional(
      t.Intersect([LogDeliveryConfigurationRequestListSchema, t.Unknown()]),
    ),
    IpDiscovery: t.Optional(t.Intersect([IpDiscoverySchema, t.Unknown()])),
    TransitEncryptionEnabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    TransitEncryptionMode: t.Optional(t.Intersect([TransitEncryptionModeSchema, t.Unknown()])),
    ClusterMode: t.Optional(t.Intersect([ClusterModeSchema, t.Unknown()])),
  },
  {
    title: 'ModifyReplicationGroupMessage',
    description: 'Represents the input of a <code>ModifyReplicationGroups</code> operation.',
  },
)

export const NodeGroupsToRemoveListSchema = t.Array(
  t.Intersect([AllowedNodeGroupIdSchema, t.Unknown()]),
)

export const NodeGroupsToRetainListSchema = t.Array(
  t.Intersect([AllowedNodeGroupIdSchema, t.Unknown()]),
)

export const ModifyReplicationGroupShardConfigurationMessageSchema = t.Object(
  {
    ReplicationGroupId: t.Intersect([StringSchema, t.Unknown()]),
    NodeGroupCount: t.Intersect([IntegerSchema, t.Unknown()]),
    ApplyImmediately: t.Intersect([BooleanSchema, t.Unknown()]),
    ReshardingConfiguration: t.Optional(
      t.Intersect([ReshardingConfigurationListSchema, t.Unknown()]),
    ),
    NodeGroupsToRemove: t.Optional(t.Intersect([NodeGroupsToRemoveListSchema, t.Unknown()])),
    NodeGroupsToRetain: t.Optional(t.Intersect([NodeGroupsToRetainListSchema, t.Unknown()])),
  },
  {
    title: 'ModifyReplicationGroupShardConfigurationMessage',
    description:
      'Represents the input for a <code>ModifyReplicationGroupShardConfiguration</code> operation.',
  },
)

export const ModifyUserGroupMessageSchema = t.Object(
  {
    UserGroupId: t.Intersect([StringSchema, t.Unknown()]),
    UserIdsToAdd: t.Optional(t.Intersect([UserIdListInputSchema, t.Unknown()])),
    UserIdsToRemove: t.Optional(t.Intersect([UserIdListInputSchema, t.Unknown()])),
  },
  { title: 'ModifyUserGroupMessage' },
)

export const ModifyUserMessageSchema = t.Object(
  {
    UserId: t.Intersect([UserIdSchema, t.Unknown()]),
    AccessString: t.Optional(t.Intersect([AccessStringSchema, t.Unknown()])),
    AppendAccessString: t.Optional(t.Intersect([AccessStringSchema, t.Unknown()])),
    Passwords: t.Optional(t.Intersect([PasswordListInputSchema, t.Unknown()])),
    NoPasswordRequired: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    AuthenticationMode: t.Optional(t.Intersect([AuthenticationModeSchema, t.Unknown()])),
  },
  { title: 'ModifyUserMessage' },
)

export const PurchaseReservedCacheNodesOfferingMessageSchema = t.Object(
  {
    ReservedCacheNodesOfferingId: t.Intersect([StringSchema, t.Unknown()]),
    ReservedCacheNodeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CacheNodeCount: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    title: 'PurchaseReservedCacheNodesOfferingMessage',
    description:
      'Represents the input of a <code>PurchaseReservedCacheNodesOffering</code> operation.',
  },
)

export const RebalanceSlotsInGlobalReplicationGroupMessageSchema = t.Object(
  {
    GlobalReplicationGroupId: t.Intersect([StringSchema, t.Unknown()]),
    ApplyImmediately: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  { title: 'RebalanceSlotsInGlobalReplicationGroupMessage' },
)

export const RebootCacheClusterMessageSchema = t.Object(
  {
    CacheClusterId: t.Intersect([StringSchema, t.Unknown()]),
    CacheNodeIdsToReboot: t.Intersect([CacheNodeIdsListSchema, t.Unknown()]),
  },
  {
    title: 'RebootCacheClusterMessage',
    description: 'Represents the input of a <code>RebootCacheCluster</code> operation.',
  },
)

export const RemoveTagsFromResourceMessageSchema = t.Object(
  {
    ResourceName: t.Intersect([StringSchema, t.Unknown()]),
    TagKeys: t.Intersect([KeyListSchema, t.Unknown()]),
  },
  {
    title: 'RemoveTagsFromResourceMessage',
    description: 'Represents the input of a <code>RemoveTagsFromResource</code> operation.',
  },
)

export const ResetCacheParameterGroupMessageSchema = t.Object(
  {
    CacheParameterGroupName: t.Intersect([StringSchema, t.Unknown()]),
    ResetAllParameters: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ParameterNameValues: t.Optional(t.Intersect([ParameterNameValueListSchema, t.Unknown()])),
  },
  {
    title: 'ResetCacheParameterGroupMessage',
    description: 'Represents the input of a <code>ResetCacheParameterGroup</code> operation.',
  },
)

export const RevokeCacheSecurityGroupIngressMessageSchema = t.Object(
  {
    CacheSecurityGroupName: t.Intersect([StringSchema, t.Unknown()]),
    EC2SecurityGroupName: t.Intersect([StringSchema, t.Unknown()]),
    EC2SecurityGroupOwnerId: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    title: 'RevokeCacheSecurityGroupIngressMessage',
    description:
      'Represents the input of a <code>RevokeCacheSecurityGroupIngress</code> operation.',
  },
)

export const StartMigrationMessageSchema = t.Object(
  {
    ReplicationGroupId: t.Intersect([StringSchema, t.Unknown()]),
    CustomerNodeEndpointList: t.Intersect([CustomerNodeEndpointListSchema, t.Unknown()]),
  },
  { title: 'StartMigrationMessage' },
)

export const TestFailoverMessageSchema = t.Object(
  {
    ReplicationGroupId: t.Intersect([StringSchema, t.Unknown()]),
    NodeGroupId: t.Intersect([AllowedNodeGroupIdSchema, t.Unknown()]),
  },
  { title: 'TestFailoverMessage' },
)

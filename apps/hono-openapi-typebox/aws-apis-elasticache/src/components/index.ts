import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The key for the tag. May not be null.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The tag's value. May be null." })]),
    ),
  },
  {
    ref: 'Tag',
    description:
      'A tag that can be added to an ElastiCache cluster or replication group. Tags are composed of a Key/Value pair. You can use tags to categorize and track all your ElastiCache resources, with the exception of global replication group. When you add or remove tags on replication groups, those actions will be replicated to all nodes in the replication group. A tag with a null Value is permitted.',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(Type.Intersect([TagSchema, Type.Any()]), { ref: 'TagList' })

export type TagList = Static<typeof TagListSchema>

export const TagListMessageSchema = Type.Object(
  {
    TagList: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'A list of tags as key-value pairs.' }),
      ]),
    ),
  },
  {
    ref: 'TagListMessage',
    description:
      'Represents the output from the <code>AddTagsToResource</code>, <code>ListTagsForResource</code>, and <code>RemoveTagsFromResource</code> operations.',
  },
)

export type TagListMessage = Static<typeof TagListMessageSchema>

export const CacheClusterNotFoundFaultSchema = Type.Any({ ref: 'CacheClusterNotFoundFault' })

export type CacheClusterNotFoundFault = Static<typeof CacheClusterNotFoundFaultSchema>

export const CacheParameterGroupNotFoundFaultSchema = Type.Any({
  ref: 'CacheParameterGroupNotFoundFault',
})

export type CacheParameterGroupNotFoundFault = Static<typeof CacheParameterGroupNotFoundFaultSchema>

export const CacheSecurityGroupNotFoundFaultSchema = Type.Any({
  ref: 'CacheSecurityGroupNotFoundFault',
})

export type CacheSecurityGroupNotFoundFault = Static<typeof CacheSecurityGroupNotFoundFaultSchema>

export const CacheSubnetGroupNotFoundFaultSchema = Type.Any({
  ref: 'CacheSubnetGroupNotFoundFault',
})

export type CacheSubnetGroupNotFoundFault = Static<typeof CacheSubnetGroupNotFoundFaultSchema>

export const InvalidReplicationGroupStateFaultSchema = Type.Any({
  ref: 'InvalidReplicationGroupStateFault',
})

export type InvalidReplicationGroupStateFault = Static<
  typeof InvalidReplicationGroupStateFaultSchema
>

export const ReplicationGroupNotFoundFaultSchema = Type.Any({
  ref: 'ReplicationGroupNotFoundFault',
})

export type ReplicationGroupNotFoundFault = Static<typeof ReplicationGroupNotFoundFaultSchema>

export const ReservedCacheNodeNotFoundFaultSchema = Type.Any({
  ref: 'ReservedCacheNodeNotFoundFault',
})

export type ReservedCacheNodeNotFoundFault = Static<typeof ReservedCacheNodeNotFoundFaultSchema>

export const SnapshotNotFoundFaultSchema = Type.Any({ ref: 'SnapshotNotFoundFault' })

export type SnapshotNotFoundFault = Static<typeof SnapshotNotFoundFaultSchema>

export const UserNotFoundFaultSchema = Type.Any({ ref: 'UserNotFoundFault' })

export type UserNotFoundFault = Static<typeof UserNotFoundFaultSchema>

export const UserGroupNotFoundFaultSchema = Type.Any({ ref: 'UserGroupNotFoundFault' })

export type UserGroupNotFoundFault = Static<typeof UserGroupNotFoundFaultSchema>

export const TagQuotaPerResourceExceededSchema = Type.Any({ ref: 'TagQuotaPerResourceExceeded' })

export type TagQuotaPerResourceExceeded = Static<typeof TagQuotaPerResourceExceededSchema>

export const InvalidARNFaultSchema = Type.Any({ ref: 'InvalidARNFault' })

export type InvalidARNFault = Static<typeof InvalidARNFaultSchema>

export const EC2SecurityGroupSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status of the Amazon EC2 security group.' }),
      ]),
    ),
    EC2SecurityGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the Amazon EC2 security group.' }),
      ]),
    ),
    EC2SecurityGroupOwnerId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon account ID of the Amazon EC2 security group owner.' }),
      ]),
    ),
  },
  {
    ref: 'EC2SecurityGroup',
    description: 'Provides ownership and status information for an Amazon EC2 security group.',
  },
)

export type EC2SecurityGroup = Static<typeof EC2SecurityGroupSchema>

export const EC2SecurityGroupListSchema = Type.Array(
  Type.Intersect([EC2SecurityGroupSchema, Type.Any()]),
  { ref: 'EC2SecurityGroupList' },
)

export type EC2SecurityGroupList = Static<typeof EC2SecurityGroupListSchema>

export const CacheSecurityGroupSchema = Type.Object(
  {
    OwnerId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon account ID of the cache security group owner.' }),
      ]),
    ),
    CacheSecurityGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the cache security group.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description of the cache security group.' }),
      ]),
    ),
    EC2SecurityGroups: Type.Optional(
      Type.Intersect([
        EC2SecurityGroupListSchema,
        Type.Any({
          description:
            'A list of Amazon EC2 security groups that are associated with this cache security group.',
        }),
      ]),
    ),
    ARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN of the cache security group,' }),
      ]),
    ),
  },
  {
    ref: 'CacheSecurityGroup',
    description:
      '<p>Represents the output of one of the following operations:</p> <ul> <li> <p> <code>AuthorizeCacheSecurityGroupIngress</code> </p> </li> <li> <p> <code>CreateCacheSecurityGroup</code> </p> </li> <li> <p> <code>RevokeCacheSecurityGroupIngress</code> </p> </li> </ul>',
  },
)

export type CacheSecurityGroup = Static<typeof CacheSecurityGroupSchema>

export const AuthorizeCacheSecurityGroupIngressResultSchema = Type.Object(
  { CacheSecurityGroup: Type.Optional(CacheSecurityGroupSchema) },
  { ref: 'AuthorizeCacheSecurityGroupIngressResult' },
)

export type AuthorizeCacheSecurityGroupIngressResult = Static<
  typeof AuthorizeCacheSecurityGroupIngressResultSchema
>

export const InvalidCacheSecurityGroupStateFaultSchema = Type.Any({
  ref: 'InvalidCacheSecurityGroupStateFault',
})

export type InvalidCacheSecurityGroupStateFault = Static<
  typeof InvalidCacheSecurityGroupStateFaultSchema
>

export const AuthorizationAlreadyExistsFaultSchema = Type.Any({
  ref: 'AuthorizationAlreadyExistsFault',
})

export type AuthorizationAlreadyExistsFault = Static<typeof AuthorizationAlreadyExistsFaultSchema>

export const InvalidParameterValueExceptionSchema = Type.Any({
  ref: 'InvalidParameterValueException',
})

export type InvalidParameterValueException = Static<typeof InvalidParameterValueExceptionSchema>

export const InvalidParameterCombinationExceptionSchema = Type.Any({
  ref: 'InvalidParameterCombinationException',
})

export type InvalidParameterCombinationException = Static<
  typeof InvalidParameterCombinationExceptionSchema
>

export const UpdateActionStatusSchema = Type.Union(
  [
    Type.Literal('not-applied'),
    Type.Literal('waiting-to-start'),
    Type.Literal('in-progress'),
    Type.Literal('stopping'),
    Type.Literal('stopped'),
    Type.Literal('complete'),
    Type.Literal('scheduling'),
    Type.Literal('scheduled'),
    Type.Literal('not-applicable'),
  ],
  { ref: 'UpdateActionStatus' },
)

export type UpdateActionStatus = Static<typeof UpdateActionStatusSchema>

export const ProcessedUpdateActionSchema = Type.Object(
  {
    ReplicationGroupId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the replication group' })]),
    ),
    CacheClusterId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the cache cluster' })]),
    ),
    ServiceUpdateName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique ID of the service update' }),
      ]),
    ),
    UpdateActionStatus: Type.Optional(
      Type.Intersect([
        UpdateActionStatusSchema,
        Type.Any({ description: 'The status of the update action on the Redis cluster' }),
      ]),
    ),
  },
  {
    ref: 'ProcessedUpdateAction',
    description: 'Update action that has been processed for the corresponding apply/stop request',
  },
)

export type ProcessedUpdateAction = Static<typeof ProcessedUpdateActionSchema>

export const ProcessedUpdateActionListSchema = Type.Array(
  Type.Intersect([ProcessedUpdateActionSchema, Type.Any()]),
  { ref: 'ProcessedUpdateActionList' },
)

export type ProcessedUpdateActionList = Static<typeof ProcessedUpdateActionListSchema>

export const UnprocessedUpdateActionSchema = Type.Object(
  {
    ReplicationGroupId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The replication group ID' })]),
    ),
    CacheClusterId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the cache cluster' })]),
    ),
    ServiceUpdateName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique ID of the service update' }),
      ]),
    ),
    ErrorType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The error type for requests that are not processed' }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The error message that describes the reason the request was not processed',
        }),
      ]),
    ),
  },
  {
    ref: 'UnprocessedUpdateAction',
    description:
      'Update action that has failed to be processed for the corresponding apply/stop request',
  },
)

export type UnprocessedUpdateAction = Static<typeof UnprocessedUpdateActionSchema>

export const UnprocessedUpdateActionListSchema = Type.Array(
  Type.Intersect([UnprocessedUpdateActionSchema, Type.Any()]),
  { ref: 'UnprocessedUpdateActionList' },
)

export type UnprocessedUpdateActionList = Static<typeof UnprocessedUpdateActionListSchema>

export const UpdateActionResultsMessageSchema = Type.Object(
  {
    ProcessedUpdateActions: Type.Optional(
      Type.Intersect([
        ProcessedUpdateActionListSchema,
        Type.Any({ description: 'Update actions that have been processed successfully' }),
      ]),
    ),
    UnprocessedUpdateActions: Type.Optional(
      Type.Intersect([
        UnprocessedUpdateActionListSchema,
        Type.Any({ description: "Update actions that haven't been processed successfully" }),
      ]),
    ),
  },
  { ref: 'UpdateActionResultsMessage' },
)

export type UpdateActionResultsMessage = Static<typeof UpdateActionResultsMessageSchema>

export const ServiceUpdateNotFoundFaultSchema = Type.Any({ ref: 'ServiceUpdateNotFoundFault' })

export type ServiceUpdateNotFoundFault = Static<typeof ServiceUpdateNotFoundFaultSchema>

export const GlobalReplicationGroupInfoSchema = Type.Object(
  {
    GlobalReplicationGroupId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the Global datastore' })]),
    ),
    GlobalReplicationGroupMemberRole: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The role of the replication group in a Global datastore. Can be primary or secondary.',
        }),
      ]),
    ),
  },
  {
    ref: 'GlobalReplicationGroupInfo',
    description:
      'The name of the Global datastore and role of this replication group in the Global datastore.',
  },
)

export type GlobalReplicationGroupInfo = Static<typeof GlobalReplicationGroupInfoSchema>

export const PendingAutomaticFailoverStatusSchema = Type.Union(
  [Type.Literal('enabled'), Type.Literal('disabled')],
  { ref: 'PendingAutomaticFailoverStatus' },
)

export type PendingAutomaticFailoverStatus = Static<typeof PendingAutomaticFailoverStatusSchema>

export const DoubleSchema = Type.Number({ ref: 'Double' })

export type Double = Static<typeof DoubleSchema>

export const SlotMigrationSchema = Type.Object(
  {
    ProgressPercentage: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The percentage of the slot migration that is complete.' }),
      ]),
    ),
  },
  {
    ref: 'SlotMigration',
    description: 'Represents the progress of an online resharding operation.',
  },
)

export type SlotMigration = Static<typeof SlotMigrationSchema>

export const ReshardingStatusSchema = Type.Object(
  {
    SlotMigration: Type.Optional(
      Type.Intersect([
        SlotMigrationSchema,
        Type.Any({ description: 'Represents the progress of an online resharding operation.' }),
      ]),
    ),
  },
  { ref: 'ReshardingStatus', description: 'The status of an online resharding operation.' },
)

export type ReshardingStatus = Static<typeof ReshardingStatusSchema>

export const AuthTokenUpdateStatusSchema = Type.Union(
  [Type.Literal('SETTING'), Type.Literal('ROTATING')],
  { ref: 'AuthTokenUpdateStatus' },
)

export type AuthTokenUpdateStatus = Static<typeof AuthTokenUpdateStatusSchema>

export const UserGroupIdSchema = Type.String({
  ref: 'UserGroupId',
  pattern: '[a-zA-Z][a-zA-Z0-9\\-]*',
  minLength: 1,
})

export type UserGroupId = Static<typeof UserGroupIdSchema>

export const UserGroupIdListSchema = Type.Array(UserGroupIdSchema, { ref: 'UserGroupIdList' })

export type UserGroupIdList = Static<typeof UserGroupIdListSchema>

export const UserGroupsUpdateStatusSchema = Type.Object(
  {
    UserGroupIdsToAdd: Type.Optional(
      Type.Intersect([
        UserGroupIdListSchema,
        Type.Any({ description: 'The ID of the user group to add.' }),
      ]),
    ),
    UserGroupIdsToRemove: Type.Optional(
      Type.Intersect([
        UserGroupIdListSchema,
        Type.Any({ description: 'The ID of the user group to remove.' }),
      ]),
    ),
  },
  { ref: 'UserGroupsUpdateStatus', description: 'The status of the user group update.' },
)

export type UserGroupsUpdateStatus = Static<typeof UserGroupsUpdateStatusSchema>

export const LogTypeSchema = Type.Union([Type.Literal('slow-log'), Type.Literal('engine-log')], {
  ref: 'LogType',
})

export type LogType = Static<typeof LogTypeSchema>

export const DestinationTypeSchema = Type.Union(
  [Type.Literal('cloudwatch-logs'), Type.Literal('kinesis-firehose')],
  { ref: 'DestinationType' },
)

export type DestinationType = Static<typeof DestinationTypeSchema>

export const CloudWatchLogsDestinationDetailsSchema = Type.Object(
  {
    LogGroup: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the CloudWatch Logs log group.' }),
      ]),
    ),
  },
  {
    ref: 'CloudWatchLogsDestinationDetails',
    description: 'The configuration details of the CloudWatch Logs destination.',
  },
)

export type CloudWatchLogsDestinationDetails = Static<typeof CloudWatchLogsDestinationDetailsSchema>

export const KinesisFirehoseDestinationDetailsSchema = Type.Object(
  {
    DeliveryStream: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the Kinesis Data Firehose delivery stream.' }),
      ]),
    ),
  },
  {
    ref: 'KinesisFirehoseDestinationDetails',
    description: 'The configuration details of the Kinesis Data Firehose destination.',
  },
)

export type KinesisFirehoseDestinationDetails = Static<
  typeof KinesisFirehoseDestinationDetailsSchema
>

export const DestinationDetailsSchema = Type.Object(
  {
    CloudWatchLogsDetails: Type.Optional(
      Type.Intersect([
        CloudWatchLogsDestinationDetailsSchema,
        Type.Any({ description: 'The configuration details of the CloudWatch Logs destination.' }),
      ]),
    ),
    KinesisFirehoseDetails: Type.Optional(
      Type.Intersect([
        KinesisFirehoseDestinationDetailsSchema,
        Type.Any({
          description: 'The configuration details of the Kinesis Data Firehose destination.',
        }),
      ]),
    ),
  },
  {
    ref: 'DestinationDetails',
    description:
      'Configuration details of either a CloudWatch Logs destination or Kinesis Data Firehose destination.',
  },
)

export type DestinationDetails = Static<typeof DestinationDetailsSchema>

export const LogFormatSchema = Type.Union([Type.Literal('text'), Type.Literal('json')], {
  ref: 'LogFormat',
})

export type LogFormat = Static<typeof LogFormatSchema>

export const PendingLogDeliveryConfigurationSchema = Type.Object(
  {
    LogType: Type.Optional(
      Type.Intersect([
        LogTypeSchema,
        Type.Any({
          description:
            'Refers to <a href="https://redis.io/commands/slowlog">slow-log</a> or engine-log..',
        }),
      ]),
    ),
    DestinationType: Type.Optional(
      Type.Intersect([
        DestinationTypeSchema,
        Type.Any({
          description:
            'Returns the destination type, either CloudWatch Logs or Kinesis Data Firehose.',
        }),
      ]),
    ),
    DestinationDetails: Type.Optional(
      Type.Intersect([
        DestinationDetailsSchema,
        Type.Any({
          description:
            'Configuration details of either a CloudWatch Logs destination or Kinesis Data Firehose destination.',
        }),
      ]),
    ),
    LogFormat: Type.Optional(
      Type.Intersect([
        LogFormatSchema,
        Type.Any({ description: 'Returns the log format, either JSON or TEXT' }),
      ]),
    ),
  },
  {
    ref: 'PendingLogDeliveryConfiguration',
    description: 'The log delivery configurations being modified ',
  },
)

export type PendingLogDeliveryConfiguration = Static<typeof PendingLogDeliveryConfigurationSchema>

export const PendingLogDeliveryConfigurationListSchema = Type.Array(
  PendingLogDeliveryConfigurationSchema,
  { ref: 'PendingLogDeliveryConfigurationList' },
)

export type PendingLogDeliveryConfigurationList = Static<
  typeof PendingLogDeliveryConfigurationListSchema
>

export const BooleanOptionalSchema = Type.Boolean({ ref: 'BooleanOptional' })

export type BooleanOptional = Static<typeof BooleanOptionalSchema>

export const TransitEncryptionModeSchema = Type.Union(
  [Type.Literal('preferred'), Type.Literal('required')],
  { ref: 'TransitEncryptionMode' },
)

export type TransitEncryptionMode = Static<typeof TransitEncryptionModeSchema>

export const ClusterModeSchema = Type.Union(
  [Type.Literal('enabled'), Type.Literal('disabled'), Type.Literal('compatible')],
  { ref: 'ClusterMode' },
)

export type ClusterMode = Static<typeof ClusterModeSchema>

export const ReplicationGroupPendingModifiedValuesSchema = Type.Object(
  {
    PrimaryClusterId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The primary cluster ID that is applied immediately (if <code>--apply-immediately</code> was specified), or during the next maintenance window.',
        }),
      ]),
    ),
    AutomaticFailoverStatus: Type.Optional(
      Type.Intersect([
        PendingAutomaticFailoverStatusSchema,
        Type.Any({
          description:
            'Indicates the status of automatic failover for this Redis replication group.',
        }),
      ]),
    ),
    Resharding: Type.Optional(
      Type.Intersect([
        ReshardingStatusSchema,
        Type.Any({ description: 'The status of an online resharding operation.' }),
      ]),
    ),
    AuthTokenStatus: Type.Optional(
      Type.Intersect([
        AuthTokenUpdateStatusSchema,
        Type.Any({ description: 'The auth token status' }),
      ]),
    ),
    UserGroups: Type.Optional(
      Type.Intersect([
        UserGroupsUpdateStatusSchema,
        Type.Any({ description: 'The user group being modified.' }),
      ]),
    ),
    LogDeliveryConfigurations: Type.Optional(
      Type.Intersect([
        PendingLogDeliveryConfigurationListSchema,
        Type.Any({ description: 'The log delivery configurations being modified ' }),
      ]),
    ),
    TransitEncryptionEnabled: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({ description: 'A flag that enables in-transit encryption when set to true.' }),
      ]),
    ),
    TransitEncryptionMode: Type.Optional(
      Type.Intersect([
        TransitEncryptionModeSchema,
        Type.Any({
          description:
            'A setting that allows you to migrate your clients to use in-transit encryption, with no downtime.',
        }),
      ]),
    ),
    ClusterMode: Type.Optional(
      Type.Intersect([
        ClusterModeSchema,
        Type.Any({
          description:
            'Enabled or Disabled. To modify cluster mode from Disabled to Enabled, you must first set the cluster mode to Compatible. Compatible mode allows your Redis clients to connect using both cluster mode enabled and cluster mode disabled. After you migrate all Redis clients to use cluster mode enabled, you can then complete cluster mode configuration and set the cluster mode to Enabled.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReplicationGroupPendingModifiedValues',
    description:
      'The settings to be applied to the Redis replication group, either immediately or during the next maintenance window.',
  },
)

export type ReplicationGroupPendingModifiedValues = Static<
  typeof ReplicationGroupPendingModifiedValuesSchema
>

export const ClusterIdListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'ClusterIdList',
})

export type ClusterIdList = Static<typeof ClusterIdListSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const EndpointSchema = Type.Object(
  {
    Address: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The DNS hostname of the cache node.' }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The port number that the cache engine is listening on.' }),
      ]),
    ),
  },
  {
    ref: 'Endpoint',
    description:
      'Represents the information required for client programs to connect to a cache node.',
  },
)

export type Endpoint = Static<typeof EndpointSchema>

export const NodeGroupMemberSchema = Type.Object(
  {
    CacheClusterId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the cluster to which the node belongs.' }),
      ]),
    ),
    CacheNodeId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ID of the node within its cluster. A node ID is a numeric identifier (0001, 0002, etc.).',
        }),
      ]),
    ),
    ReadEndpoint: Type.Optional(
      Type.Intersect([
        EndpointSchema,
        Type.Any({
          description:
            'The information required for client programs to connect to a node for read operations. The read endpoint is only applicable on Redis (cluster mode disabled) clusters.',
        }),
      ]),
    ),
    PreferredAvailabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the Availability Zone in which the node is located.',
        }),
      ]),
    ),
    PreferredOutpostArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The outpost ARN of the node group member.' }),
      ]),
    ),
    CurrentRole: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The role that is currently assigned to the node - <code>primary</code> or <code>replica</code>. This member is only applicable for Redis (cluster mode disabled) replication groups.',
        }),
      ]),
    ),
  },
  { ref: 'NodeGroupMember', description: 'Represents a single node within a node group (shard).' },
)

export type NodeGroupMember = Static<typeof NodeGroupMemberSchema>

export const NodeGroupMemberListSchema = Type.Array(
  Type.Intersect([NodeGroupMemberSchema, Type.Any()]),
  { ref: 'NodeGroupMemberList' },
)

export type NodeGroupMemberList = Static<typeof NodeGroupMemberListSchema>

export const NodeGroupSchema = Type.Object(
  {
    NodeGroupId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The identifier for the node group (shard). A Redis (cluster mode disabled) replication group contains only 1 node group; therefore, the node group ID is 0001. A Redis (cluster mode enabled) replication group contains 1 to 90 node groups numbered 0001 to 0090. Optionally, the user can provide the id for a node group. ',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The current state of this replication group - <code>creating</code>, <code>available</code>, <code>modifying</code>, <code>deleting</code>.',
        }),
      ]),
    ),
    PrimaryEndpoint: Type.Optional(
      Type.Intersect([
        EndpointSchema,
        Type.Any({ description: 'The endpoint of the primary node in this node group (shard).' }),
      ]),
    ),
    ReaderEndpoint: Type.Optional(
      Type.Intersect([
        EndpointSchema,
        Type.Any({ description: 'The endpoint of the replica nodes in this node group (shard).' }),
      ]),
    ),
    Slots: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The keyspace for this node group (shard).' }),
      ]),
    ),
    NodeGroupMembers: Type.Optional(
      Type.Intersect([
        NodeGroupMemberListSchema,
        Type.Any({
          description:
            'A list containing information about individual nodes within the node group (shard).',
        }),
      ]),
    ),
  },
  {
    ref: 'NodeGroup',
    description:
      'Represents a collection of cache nodes in a replication group. One node in the node group is the read/write primary node. All the other nodes are read-only Replica nodes.',
  },
)

export type NodeGroup = Static<typeof NodeGroupSchema>

export const NodeGroupListSchema = Type.Array(Type.Intersect([NodeGroupSchema, Type.Any()]), {
  ref: 'NodeGroupList',
})

export type NodeGroupList = Static<typeof NodeGroupListSchema>

export const AutomaticFailoverStatusSchema = Type.Union(
  [
    Type.Literal('enabled'),
    Type.Literal('disabled'),
    Type.Literal('enabling'),
    Type.Literal('disabling'),
  ],
  { ref: 'AutomaticFailoverStatus' },
)

export type AutomaticFailoverStatus = Static<typeof AutomaticFailoverStatusSchema>

export const MultiAZStatusSchema = Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
  ref: 'MultiAZStatus',
})

export type MultiAZStatus = Static<typeof MultiAZStatusSchema>

export const IntegerOptionalSchema = Type.Integer({ ref: 'IntegerOptional' })

export type IntegerOptional = Static<typeof IntegerOptionalSchema>

export const TStampSchema = Type.String({ ref: 'TStamp', format: 'date-time' })

export type TStamp = Static<typeof TStampSchema>

export const ReplicationGroupOutpostArnListSchema = Type.Array(
  Type.Intersect([StringSchema, Type.Any()]),
  { ref: 'ReplicationGroupOutpostArnList' },
)

export type ReplicationGroupOutpostArnList = Static<typeof ReplicationGroupOutpostArnListSchema>

export const LogDeliveryConfigurationStatusSchema = Type.Union(
  [
    Type.Literal('active'),
    Type.Literal('enabling'),
    Type.Literal('modifying'),
    Type.Literal('disabling'),
    Type.Literal('error'),
  ],
  { ref: 'LogDeliveryConfigurationStatus' },
)

export type LogDeliveryConfigurationStatus = Static<typeof LogDeliveryConfigurationStatusSchema>

export const LogDeliveryConfigurationSchema = Type.Object(
  {
    LogType: Type.Optional(
      Type.Intersect([
        LogTypeSchema,
        Type.Any({
          description:
            'Refers to <a href="https://redis.io/commands/slowlog">slow-log</a> or engine-log.',
        }),
      ]),
    ),
    DestinationType: Type.Optional(
      Type.Intersect([
        DestinationTypeSchema,
        Type.Any({
          description:
            'Returns the destination type, either <code>cloudwatch-logs</code> or <code>kinesis-firehose</code>.',
        }),
      ]),
    ),
    DestinationDetails: Type.Optional(
      Type.Intersect([
        DestinationDetailsSchema,
        Type.Any({
          description:
            'Configuration details of either a CloudWatch Logs destination or Kinesis Data Firehose destination.',
        }),
      ]),
    ),
    LogFormat: Type.Optional(
      Type.Intersect([
        LogFormatSchema,
        Type.Any({ description: 'Returns the log format, either JSON or TEXT.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        LogDeliveryConfigurationStatusSchema,
        Type.Any({
          description:
            'Returns the log delivery configuration status. Values are one of <code>enabling</code> | <code>disabling</code> | <code>modifying</code> | <code>active</code> | <code>error</code> ',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Returns an error message for the log delivery configuration.' }),
      ]),
    ),
  },
  {
    ref: 'LogDeliveryConfiguration',
    description: 'Returns the destination, format and type of the logs. ',
  },
)

export type LogDeliveryConfiguration = Static<typeof LogDeliveryConfigurationSchema>

export const LogDeliveryConfigurationListSchema = Type.Array(
  Type.Intersect([LogDeliveryConfigurationSchema, Type.Any()]),
  { ref: 'LogDeliveryConfigurationList' },
)

export type LogDeliveryConfigurationList = Static<typeof LogDeliveryConfigurationListSchema>

export const DataTieringStatusSchema = Type.Union(
  [Type.Literal('enabled'), Type.Literal('disabled')],
  { ref: 'DataTieringStatus' },
)

export type DataTieringStatus = Static<typeof DataTieringStatusSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const NetworkTypeSchema = Type.Union(
  [Type.Literal('ipv4'), Type.Literal('ipv6'), Type.Literal('dual_stack')],
  { ref: 'NetworkType' },
)

export type NetworkType = Static<typeof NetworkTypeSchema>

export const IpDiscoverySchema = Type.Union([Type.Literal('ipv4'), Type.Literal('ipv6')], {
  ref: 'IpDiscovery',
})

export type IpDiscovery = Static<typeof IpDiscoverySchema>

export const ReplicationGroupSchema = Type.Object(
  {
    ReplicationGroupId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier for the replication group.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The user supplied description of the replication group.' }),
      ]),
    ),
    GlobalReplicationGroupInfo: Type.Optional(
      Type.Intersect([
        GlobalReplicationGroupInfoSchema,
        Type.Any({
          description:
            'The name of the Global datastore and role of this replication group in the Global datastore.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The current state of this replication group - <code>creating</code>, <code>available</code>, <code>modifying</code>, <code>deleting</code>, <code>create-failed</code>, <code>snapshotting</code>.',
        }),
      ]),
    ),
    PendingModifiedValues: Type.Optional(
      Type.Intersect([
        ReplicationGroupPendingModifiedValuesSchema,
        Type.Any({
          description:
            'A group of settings to be applied to the replication group, either immediately or during the next maintenance window.',
        }),
      ]),
    ),
    MemberClusters: Type.Optional(
      Type.Intersect([
        ClusterIdListSchema,
        Type.Any({
          description:
            'The names of all the cache clusters that are part of this replication group.',
        }),
      ]),
    ),
    NodeGroups: Type.Optional(
      Type.Intersect([
        NodeGroupListSchema,
        Type.Any({
          description:
            'A list of node groups in this replication group. For Redis (cluster mode disabled) replication groups, this is a single-element list. For Redis (cluster mode enabled) replication groups, the list contains an entry for each node group (shard).',
        }),
      ]),
    ),
    SnapshottingClusterId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The cluster ID that is used as the daily snapshot source for the replication group.',
        }),
      ]),
    ),
    AutomaticFailover: Type.Optional(
      Type.Intersect([
        AutomaticFailoverStatusSchema,
        Type.Any({
          description:
            'Indicates the status of automatic failover for this Redis replication group.',
        }),
      ]),
    ),
    MultiAZ: Type.Optional(
      Type.Intersect([
        MultiAZStatusSchema,
        Type.Any({
          description:
            'A flag indicating if you have Multi-AZ enabled to enhance fault tolerance. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/AutoFailover.html">Minimizing Downtime: Multi-AZ</a> ',
        }),
      ]),
    ),
    ConfigurationEndpoint: Type.Optional(
      Type.Intersect([
        EndpointSchema,
        Type.Any({
          description:
            'The configuration endpoint for this replication group. Use the configuration endpoint to connect to this replication group.',
        }),
      ]),
    ),
    SnapshotRetentionLimit: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The number of days for which ElastiCache retains automatic cluster snapshots before deleting them. For example, if you set <code>SnapshotRetentionLimit</code> to 5, a snapshot that was taken today is retained for 5 days before being deleted.</p> <important> <p> If the value of <code>SnapshotRetentionLimit</code> is set to zero (0), backups are turned off.</p> </important>',
        }),
      ]),
    ),
    SnapshotWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The daily time range (in UTC) during which ElastiCache begins taking a daily snapshot of your node group (shard).</p> <p>Example: <code>05:00-09:00</code> </p> <p>If you do not specify this parameter, ElastiCache automatically chooses an appropriate time range.</p> <note> <p>This parameter is only valid if the <code>Engine</code> parameter is <code>redis</code>.</p> </note>',
        }),
      ]),
    ),
    ClusterEnabled: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>A flag indicating whether or not this replication group is cluster enabled; i.e., whether its data can be partitioned across multiple shards (API/CLI: node groups).</p> <p>Valid values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
    CacheNodeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the compute and memory capacity node type for each node in the replication group.',
        }),
      ]),
    ),
    AuthTokenEnabled: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>A flag that enables using an <code>AuthToken</code> (password) when issuing Redis commands.</p> <p>Default: <code>false</code> </p>',
        }),
      ]),
    ),
    AuthTokenLastModifiedDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The date the auth token was last modified' }),
      ]),
    ),
    TransitEncryptionEnabled: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>A flag that enables in-transit encryption when set to <code>true</code>.</p> <p> <b>Required:</b> Only available when creating a replication group in an Amazon VPC using redis version <code>3.2.6</code>, <code>4.x</code> or later.</p> <p>Default: <code>false</code> </p>',
        }),
      ]),
    ),
    AtRestEncryptionEnabled: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>A flag that enables encryption at-rest when set to <code>true</code>.</p> <p>You cannot modify the value of <code>AtRestEncryptionEnabled</code> after the cluster is created. To enable encryption at-rest on a cluster you must set <code>AtRestEncryptionEnabled</code> to <code>true</code> when you create a cluster.</p> <p> <b>Required:</b> Only available when creating a replication group in an Amazon VPC using redis version <code>3.2.6</code>, <code>4.x</code> or later.</p> <p>Default: <code>false</code> </p>',
        }),
      ]),
    ),
    MemberClustersOutpostArns: Type.Optional(
      Type.Intersect([
        ReplicationGroupOutpostArnListSchema,
        Type.Any({ description: "The outpost ARNs of the replication group's member clusters." }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the KMS key used to encrypt the disk in the cluster.' }),
      ]),
    ),
    ARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN (Amazon Resource Name) of the replication group.' }),
      ]),
    ),
    UserGroupIds: Type.Optional(
      Type.Intersect([
        UserGroupIdListSchema,
        Type.Any({ description: 'The ID of the user group associated to the replication group.' }),
      ]),
    ),
    LogDeliveryConfigurations: Type.Optional(
      Type.Intersect([
        LogDeliveryConfigurationListSchema,
        Type.Any({ description: 'Returns the destination, format and type of the logs. ' }),
      ]),
    ),
    ReplicationGroupCreateTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The date and time when the cluster was created.' }),
      ]),
    ),
    DataTiering: Type.Optional(
      Type.Intersect([
        DataTieringStatusSchema,
        Type.Any({
          description:
            'Enables data tiering. Data tiering is only supported for replication groups using the r6gd node type. This parameter must be set to true when using r6gd nodes. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/data-tiering.html">Data tiering</a>.',
        }),
      ]),
    ),
    AutoMinorVersionUpgrade: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'If you are running Redis engine version 6.0 or later, set this parameter to yes if you want to opt-in to the next auto minor version upgrade campaign. This parameter is disabled for previous versions. ',
        }),
      ]),
    ),
    NetworkType: Type.Optional(
      Type.Intersect([
        NetworkTypeSchema,
        Type.Any({
          description:
            'Must be either <code>ipv4</code> | <code>ipv6</code> | <code>dual_stack</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
        }),
      ]),
    ),
    IpDiscovery: Type.Optional(
      Type.Intersect([
        IpDiscoverySchema,
        Type.Any({
          description:
            'The network type you choose when modifying a cluster, either <code>ipv4</code> | <code>ipv6</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
        }),
      ]),
    ),
    TransitEncryptionMode: Type.Optional(
      Type.Intersect([
        TransitEncryptionModeSchema,
        Type.Any({
          description:
            'A setting that allows you to migrate your clients to use in-transit encryption, with no downtime.',
        }),
      ]),
    ),
    ClusterMode: Type.Optional(
      Type.Intersect([
        ClusterModeSchema,
        Type.Any({
          description:
            'Enabled or Disabled. To modify cluster mode from Disabled to Enabled, you must first set the cluster mode to Compatible. Compatible mode allows your Redis clients to connect using both cluster mode enabled and cluster mode disabled. After you migrate all Redis clients to use cluster mode enabled, you can then complete cluster mode configuration and set the cluster mode to Enabled.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReplicationGroup',
    description: 'Contains all of the attributes of a specific Redis replication group.',
  },
)

export type ReplicationGroup = Static<typeof ReplicationGroupSchema>

export const CompleteMigrationResponseSchema = Type.Object(
  { ReplicationGroup: Type.Optional(ReplicationGroupSchema) },
  { ref: 'CompleteMigrationResponse' },
)

export type CompleteMigrationResponse = Static<typeof CompleteMigrationResponseSchema>

export const ReplicationGroupNotUnderMigrationFaultSchema = Type.Any({
  ref: 'ReplicationGroupNotUnderMigrationFault',
})

export type ReplicationGroupNotUnderMigrationFault = Static<
  typeof ReplicationGroupNotUnderMigrationFaultSchema
>

export const AllowedNodeGroupIdSchema = Type.String({
  ref: 'AllowedNodeGroupId',
  pattern: '\\d+',
  minLength: 1,
  maxLength: 4,
})

export type AllowedNodeGroupId = Static<typeof AllowedNodeGroupIdSchema>

export const AvailabilityZonesListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'AvailabilityZonesList',
})

export type AvailabilityZonesList = Static<typeof AvailabilityZonesListSchema>

export const OutpostArnsListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'OutpostArnsList',
})

export type OutpostArnsList = Static<typeof OutpostArnsListSchema>

export const NodeGroupConfigurationSchema = Type.Object(
  {
    NodeGroupId: Type.Optional(
      Type.Intersect([
        AllowedNodeGroupIdSchema,
        Type.Any({
          description:
            'Either the ElastiCache for Redis supplied 4-digit id or a user supplied id for the node group these configuration values apply to.',
        }),
      ]),
    ),
    Slots: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A string that specifies the keyspace for a particular node group. Keyspaces range from 0 to 16,383. The string is in the format <code>startkey-endkey</code>.</p> <p>Example: <code>"0-3999"</code> </p>',
        }),
      ]),
    ),
    ReplicaCount: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({ description: 'The number of read replica nodes in this node group (shard).' }),
      ]),
    ),
    PrimaryAvailabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Availability Zone where the primary node of this node group (shard) is launched.',
        }),
      ]),
    ),
    ReplicaAvailabilityZones: Type.Optional(
      Type.Intersect([
        AvailabilityZonesListSchema,
        Type.Any({
          description:
            'A list of Availability Zones to be used for the read replicas. The number of Availability Zones in this list must match the value of <code>ReplicaCount</code> or <code>ReplicasPerNodeGroup</code> if not specified.',
        }),
      ]),
    ),
    PrimaryOutpostArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The outpost ARN of the primary node.' }),
      ]),
    ),
    ReplicaOutpostArns: Type.Optional(
      Type.Intersect([
        OutpostArnsListSchema,
        Type.Any({ description: 'The outpost ARN of the node replicas.' }),
      ]),
    ),
  },
  {
    ref: 'NodeGroupConfiguration',
    description:
      'Node group (shard) configuration options. Each node group (shard) configuration has the following: <code>Slots</code>, <code>PrimaryAvailabilityZone</code>, <code>ReplicaAvailabilityZones</code>, <code>ReplicaCount</code>.',
  },
)

export type NodeGroupConfiguration = Static<typeof NodeGroupConfigurationSchema>

export const NodeSnapshotSchema = Type.Object(
  {
    CacheClusterId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A unique identifier for the source cluster.' }),
      ]),
    ),
    NodeGroupId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A unique identifier for the source node group (shard).' }),
      ]),
    ),
    CacheNodeId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The cache node identifier for the node in the source cluster.' }),
      ]),
    ),
    NodeGroupConfiguration: Type.Optional(
      Type.Intersect([
        NodeGroupConfigurationSchema,
        Type.Any({ description: 'The configuration for the source node group (shard).' }),
      ]),
    ),
    CacheSize: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The size of the cache on the source cache node.' }),
      ]),
    ),
    CacheNodeCreateTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description: 'The date and time when the cache node was created in the source cluster.',
        }),
      ]),
    ),
    SnapshotCreateTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            "The date and time when the source node's metadata and cache data set was obtained for the snapshot.",
        }),
      ]),
    ),
  },
  {
    ref: 'NodeSnapshot',
    description: 'Represents an individual cache node in a snapshot of a cluster.',
  },
)

export type NodeSnapshot = Static<typeof NodeSnapshotSchema>

export const NodeSnapshotListSchema = Type.Array(Type.Intersect([NodeSnapshotSchema, Type.Any()]), {
  ref: 'NodeSnapshotList',
})

export type NodeSnapshotList = Static<typeof NodeSnapshotListSchema>

export const SnapshotSchema = Type.Object(
  {
    SnapshotName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of a snapshot. For an automatic snapshot, the name is system-generated. For a manual snapshot, this is the user-provided name.',
        }),
      ]),
    ),
    ReplicationGroupId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier of the source replication group.' }),
      ]),
    ),
    ReplicationGroupDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A description of the source replication group.' }),
      ]),
    ),
    CacheClusterId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The user-supplied identifier of the source cluster.' }),
      ]),
    ),
    SnapshotStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The status of the snapshot. Valid values: <code>creating</code> | <code>available</code> | <code>restoring</code> | <code>copying</code> | <code>deleting</code>.',
        }),
      ]),
    ),
    SnapshotSource: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Indicates whether the snapshot is from an automatic backup (<code>automated</code>) or was created manually (<code>manual</code>).',
        }),
      ]),
    ),
    CacheNodeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the compute and memory capacity node type for the source cluster.</p> <p>The following node types are supported by ElastiCache. Generally speaking, the current generation types provide more memory and computational power at lower cost when compared to their equivalent previous generation counterparts.</p> <ul> <li> <p>General purpose:</p> <ul> <li> <p>Current generation: </p> <p> <b>M6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward): <code>cache.m6g.large</code>, <code>cache.m6g.xlarge</code>, <code>cache.m6g.2xlarge</code>, <code>cache.m6g.4xlarge</code>, <code>cache.m6g.8xlarge</code>, <code>cache.m6g.12xlarge</code>, <code>cache.m6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>M5 node types:</b> <code>cache.m5.large</code>, <code>cache.m5.xlarge</code>, <code>cache.m5.2xlarge</code>, <code>cache.m5.4xlarge</code>, <code>cache.m5.12xlarge</code>, <code>cache.m5.24xlarge</code> </p> <p> <b>M4 node types:</b> <code>cache.m4.large</code>, <code>cache.m4.xlarge</code>, <code>cache.m4.2xlarge</code>, <code>cache.m4.4xlarge</code>, <code>cache.m4.10xlarge</code> </p> <p> <b>T4g node types</b> (available only for Redis engine version 5.0.6 onward and Memcached engine version 1.5.16 onward): <code>cache.t4g.micro</code>, <code>cache.t4g.small</code>, <code>cache.t4g.medium</code> </p> <p> <b>T3 node types:</b> <code>cache.t3.micro</code>, <code>cache.t3.small</code>, <code>cache.t3.medium</code> </p> <p> <b>T2 node types:</b> <code>cache.t2.micro</code>, <code>cache.t2.small</code>, <code>cache.t2.medium</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>T1 node types:</b> <code>cache.t1.micro</code> </p> <p> <b>M1 node types:</b> <code>cache.m1.small</code>, <code>cache.m1.medium</code>, <code>cache.m1.large</code>, <code>cache.m1.xlarge</code> </p> <p> <b>M3 node types:</b> <code>cache.m3.medium</code>, <code>cache.m3.large</code>, <code>cache.m3.xlarge</code>, <code>cache.m3.2xlarge</code> </p> </li> </ul> </li> <li> <p>Compute optimized:</p> <ul> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>C1 node types:</b> <code>cache.c1.xlarge</code> </p> </li> </ul> </li> <li> <p>Memory optimized:</p> <ul> <li> <p>Current generation: </p> <p> <b>R6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward).</p> <p> <code>cache.r6g.large</code>, <code>cache.r6g.xlarge</code>, <code>cache.r6g.2xlarge</code>, <code>cache.r6g.4xlarge</code>, <code>cache.r6g.8xlarge</code>, <code>cache.r6g.12xlarge</code>, <code>cache.r6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>R5 node types:</b> <code>cache.r5.large</code>, <code>cache.r5.xlarge</code>, <code>cache.r5.2xlarge</code>, <code>cache.r5.4xlarge</code>, <code>cache.r5.12xlarge</code>, <code>cache.r5.24xlarge</code> </p> <p> <b>R4 node types:</b> <code>cache.r4.large</code>, <code>cache.r4.xlarge</code>, <code>cache.r4.2xlarge</code>, <code>cache.r4.4xlarge</code>, <code>cache.r4.8xlarge</code>, <code>cache.r4.16xlarge</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>M2 node types:</b> <code>cache.m2.xlarge</code>, <code>cache.m2.2xlarge</code>, <code>cache.m2.4xlarge</code> </p> <p> <b>R3 node types:</b> <code>cache.r3.large</code>, <code>cache.r3.xlarge</code>, <code>cache.r3.2xlarge</code>, <code>cache.r3.4xlarge</code>, <code>cache.r3.8xlarge</code> </p> </li> </ul> </li> </ul> <p> <b>Additional node type info</b> </p> <ul> <li> <p>All current generation instance types are created in Amazon VPC by default.</p> </li> <li> <p>Redis append-only files (AOF) are not supported for T1 or T2 instances.</p> </li> <li> <p>Redis Multi-AZ with automatic failover is not supported on T1 instances.</p> </li> <li> <p>Redis configuration variables <code>appendonly</code> and <code>appendfsync</code> are not supported on Redis version 2.8.22 and later.</p> </li> </ul>',
        }),
      ]),
    ),
    Engine: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the cache engine (<code>memcached</code> or <code>redis</code>) used by the source cluster.',
        }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The version of the cache engine version that is used by the source cluster.',
        }),
      ]),
    ),
    NumCacheNodes: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The number of cache nodes in the source cluster.</p> <p>For clusters running Redis, this value must be 1. For clusters running Memcached, this value must be between 1 and 40.</p>',
        }),
      ]),
    ),
    PreferredAvailabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the Availability Zone in which the source cluster is located.',
        }),
      ]),
    ),
    PreferredOutpostArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN (Amazon Resource Name) of the preferred outpost.' }),
      ]),
    ),
    CacheClusterCreateTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The date and time when the source cluster was created.' }),
      ]),
    ),
    PreferredMaintenanceWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies the weekly time range during which maintenance on the cluster is performed. It is specified as a range in the format ddd:hh24:mi-ddd:hh24:mi (24H Clock UTC). The minimum maintenance window is a 60 minute period.</p> <p>Valid values for <code>ddd</code> are:</p> <ul> <li> <p> <code>sun</code> </p> </li> <li> <p> <code>mon</code> </p> </li> <li> <p> <code>tue</code> </p> </li> <li> <p> <code>wed</code> </p> </li> <li> <p> <code>thu</code> </p> </li> <li> <p> <code>fri</code> </p> </li> <li> <p> <code>sat</code> </p> </li> </ul> <p>Example: <code>sun:23:00-mon:01:30</code> </p>',
        }),
      ]),
    ),
    TopicArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) for the topic used by the source cluster for publishing notifications.',
        }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description: 'The port number used by each cache nodes in the source cluster.',
        }),
      ]),
    ),
    CacheParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The cache parameter group that is associated with the source cluster.',
        }),
      ]),
    ),
    CacheSubnetGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the cache subnet group associated with the source cluster.',
        }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Virtual Private Cloud identifier (VPC ID) of the cache subnet group for the source cluster.',
        }),
      ]),
    ),
    AutoMinorVersionUpgrade: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' If you are running Redis engine version 6.0 or later, set this parameter to yes if you want to opt-in to the next auto minor version upgrade campaign. This parameter is disabled for previous versions.  ',
        }),
      ]),
    ),
    SnapshotRetentionLimit: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>For an automatic snapshot, the number of days for which ElastiCache retains the snapshot before deleting it.</p> <p>For manual snapshots, this field reflects the <code>SnapshotRetentionLimit</code> for the source cluster when the snapshot was created. This field is otherwise ignored: Manual snapshots do not expire, and can only be deleted using the <code>DeleteSnapshot</code> operation. </p> <p> <b>Important</b> If the value of SnapshotRetentionLimit is set to zero (0), backups are turned off.</p>',
        }),
      ]),
    ),
    SnapshotWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The daily time range during which ElastiCache takes daily snapshots of the source cluster.',
        }),
      ]),
    ),
    NumNodeGroups: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The number of node groups (shards) in this snapshot. When restoring from a snapshot, the number of node groups (shards) in the snapshot and in the restored replication group must be the same.',
        }),
      ]),
    ),
    AutomaticFailover: Type.Optional(
      Type.Intersect([
        AutomaticFailoverStatusSchema,
        Type.Any({
          description:
            'Indicates the status of automatic failover for the source Redis replication group.',
        }),
      ]),
    ),
    NodeSnapshots: Type.Optional(
      Type.Intersect([
        NodeSnapshotListSchema,
        Type.Any({ description: 'A list of the cache nodes in the source cluster.' }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the KMS key used to encrypt the snapshot.' }),
      ]),
    ),
    ARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN (Amazon Resource Name) of the snapshot.' }),
      ]),
    ),
    DataTiering: Type.Optional(
      Type.Intersect([
        DataTieringStatusSchema,
        Type.Any({
          description:
            'Enables data tiering. Data tiering is only supported for replication groups using the r6gd node type. This parameter must be set to true when using r6gd nodes. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/data-tiering.html">Data tiering</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'Snapshot',
    description:
      'Represents a copy of an entire Redis cluster as of the time when the snapshot was taken.',
  },
)

export type Snapshot = Static<typeof SnapshotSchema>

export const CopySnapshotResultSchema = Type.Object(
  { Snapshot: Type.Optional(SnapshotSchema) },
  { ref: 'CopySnapshotResult' },
)

export type CopySnapshotResult = Static<typeof CopySnapshotResultSchema>

export const SnapshotAlreadyExistsFaultSchema = Type.Any({ ref: 'SnapshotAlreadyExistsFault' })

export type SnapshotAlreadyExistsFault = Static<typeof SnapshotAlreadyExistsFaultSchema>

export const SnapshotQuotaExceededFaultSchema = Type.Any({ ref: 'SnapshotQuotaExceededFault' })

export type SnapshotQuotaExceededFault = Static<typeof SnapshotQuotaExceededFaultSchema>

export const InvalidSnapshotStateFaultSchema = Type.Any({ ref: 'InvalidSnapshotStateFault' })

export type InvalidSnapshotStateFault = Static<typeof InvalidSnapshotStateFaultSchema>

export const CacheNodeIdsListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'CacheNodeIdsList',
})

export type CacheNodeIdsList = Static<typeof CacheNodeIdsListSchema>

export const PendingModifiedValuesSchema = Type.Object(
  {
    NumCacheNodes: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The new number of cache nodes for the cluster.</p> <p>For clusters running Redis, this value must be 1. For clusters running Memcached, this value must be between 1 and 40.</p>',
        }),
      ]),
    ),
    CacheNodeIdsToRemove: Type.Optional(
      Type.Intersect([
        CacheNodeIdsListSchema,
        Type.Any({
          description:
            'A list of cache node IDs that are being removed (or will be removed) from the cluster. A node ID is a 4-digit numeric identifier (0001, 0002, etc.).',
        }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The new cache engine version that the cluster runs.' }),
      ]),
    ),
    CacheNodeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The cache node type that this cluster or replication group is scaled to.',
        }),
      ]),
    ),
    AuthTokenStatus: Type.Optional(
      Type.Intersect([
        AuthTokenUpdateStatusSchema,
        Type.Any({ description: 'The auth token status' }),
      ]),
    ),
    LogDeliveryConfigurations: Type.Optional(
      Type.Intersect([
        PendingLogDeliveryConfigurationListSchema,
        Type.Any({ description: 'The log delivery configurations being modified ' }),
      ]),
    ),
    TransitEncryptionEnabled: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({ description: 'A flag that enables in-transit encryption when set to true.' }),
      ]),
    ),
    TransitEncryptionMode: Type.Optional(
      Type.Intersect([
        TransitEncryptionModeSchema,
        Type.Any({
          description:
            'A setting that allows you to migrate your clients to use in-transit encryption, with no downtime.',
        }),
      ]),
    ),
  },
  {
    ref: 'PendingModifiedValues',
    description:
      'A group of settings that are applied to the cluster in the future, or that are currently being applied.',
  },
)

export type PendingModifiedValues = Static<typeof PendingModifiedValuesSchema>

export const NotificationConfigurationSchema = Type.Object(
  {
    TopicArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) that identifies the topic.' }),
      ]),
    ),
    TopicStatus: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The current state of the topic.' })]),
    ),
  },
  {
    ref: 'NotificationConfiguration',
    description:
      'Describes a notification topic and its status. Notification topics are used for publishing ElastiCache events to subscribers using Amazon Simple Notification Service (SNS).',
  },
)

export type NotificationConfiguration = Static<typeof NotificationConfigurationSchema>

export const CacheSecurityGroupMembershipSchema = Type.Object(
  {
    CacheSecurityGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the cache security group.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The membership status in the cache security group. The status changes when a cache security group is modified, or when the cache security groups assigned to a cluster are modified.',
        }),
      ]),
    ),
  },
  {
    ref: 'CacheSecurityGroupMembership',
    description: "Represents a cluster's status within a particular cache security group.",
  },
)

export type CacheSecurityGroupMembership = Static<typeof CacheSecurityGroupMembershipSchema>

export const CacheSecurityGroupMembershipListSchema = Type.Array(
  Type.Intersect([CacheSecurityGroupMembershipSchema, Type.Any()]),
  { ref: 'CacheSecurityGroupMembershipList' },
)

export type CacheSecurityGroupMembershipList = Static<typeof CacheSecurityGroupMembershipListSchema>

export const CacheParameterGroupStatusSchema = Type.Object(
  {
    CacheParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the cache parameter group.' }),
      ]),
    ),
    ParameterApplyStatus: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The status of parameter updates.' })]),
    ),
    CacheNodeIdsToReboot: Type.Optional(
      Type.Intersect([
        CacheNodeIdsListSchema,
        Type.Any({
          description:
            'A list of the cache node IDs which need to be rebooted for parameter changes to be applied. A node ID is a numeric identifier (0001, 0002, etc.).',
        }),
      ]),
    ),
  },
  { ref: 'CacheParameterGroupStatus', description: 'Status of the cache parameter group.' },
)

export type CacheParameterGroupStatus = Static<typeof CacheParameterGroupStatusSchema>

export const CacheNodeSchema = Type.Object(
  {
    CacheNodeId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The cache node identifier. A node ID is a numeric identifier (0001, 0002, etc.). The combination of cluster ID and node ID uniquely identifies every cache node used in a customer's Amazon account.",
        }),
      ]),
    ),
    CacheNodeStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The current state of this cache node, one of the following values: <code>available</code>, <code>creating</code>, <code>rebooting</code>, or <code>deleting</code>.',
        }),
      ]),
    ),
    CacheNodeCreateTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The date and time when the cache node was created.' }),
      ]),
    ),
    Endpoint: Type.Optional(
      Type.Intersect([
        EndpointSchema,
        Type.Any({ description: 'The hostname for connecting to this cache node.' }),
      ]),
    ),
    ParameterGroupStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status of the parameter group applied to this cache node.' }),
      ]),
    ),
    SourceCacheNodeId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ID of the primary node to which this read replica node is synchronized. If this field is empty, this node is not associated with a primary cluster.',
        }),
      ]),
    ),
    CustomerAvailabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Availability Zone where this node was created and now resides.',
        }),
      ]),
    ),
    CustomerOutpostArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The customer outpost ARN of the cache node.' }),
      ]),
    ),
  },
  {
    ref: 'CacheNode',
    description:
      '<p>Represents an individual cache node within a cluster. Each cache node runs its own instance of the cluster\'s protocol-compliant caching software - either Memcached or Redis.</p> <p>The following node types are supported by ElastiCache. Generally speaking, the current generation types provide more memory and computational power at lower cost when compared to their equivalent previous generation counterparts.</p> <ul> <li> <p>General purpose:</p> <ul> <li> <p>Current generation: </p> <p> <b>M6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward): <code>cache.m6g.large</code>, <code>cache.m6g.xlarge</code>, <code>cache.m6g.2xlarge</code>, <code>cache.m6g.4xlarge</code>, <code>cache.m6g.8xlarge</code>, <code>cache.m6g.12xlarge</code>, <code>cache.m6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>M5 node types:</b> <code>cache.m5.large</code>, <code>cache.m5.xlarge</code>, <code>cache.m5.2xlarge</code>, <code>cache.m5.4xlarge</code>, <code>cache.m5.12xlarge</code>, <code>cache.m5.24xlarge</code> </p> <p> <b>M4 node types:</b> <code>cache.m4.large</code>, <code>cache.m4.xlarge</code>, <code>cache.m4.2xlarge</code>, <code>cache.m4.4xlarge</code>, <code>cache.m4.10xlarge</code> </p> <p> <b>T4g node types</b> (available only for Redis engine version 5.0.6 onward and Memcached engine version 1.5.16 onward): <code>cache.t4g.micro</code>, <code>cache.t4g.small</code>, <code>cache.t4g.medium</code> </p> <p> <b>T3 node types:</b> <code>cache.t3.micro</code>, <code>cache.t3.small</code>, <code>cache.t3.medium</code> </p> <p> <b>T2 node types:</b> <code>cache.t2.micro</code>, <code>cache.t2.small</code>, <code>cache.t2.medium</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>T1 node types:</b> <code>cache.t1.micro</code> </p> <p> <b>M1 node types:</b> <code>cache.m1.small</code>, <code>cache.m1.medium</code>, <code>cache.m1.large</code>, <code>cache.m1.xlarge</code> </p> <p> <b>M3 node types:</b> <code>cache.m3.medium</code>, <code>cache.m3.large</code>, <code>cache.m3.xlarge</code>, <code>cache.m3.2xlarge</code> </p> </li> </ul> </li> <li> <p>Compute optimized:</p> <ul> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>C1 node types:</b> <code>cache.c1.xlarge</code> </p> </li> </ul> </li> <li> <p>Memory optimized:</p> <ul> <li> <p>Current generation: </p> <p> <b>R6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward).</p> <p> <code>cache.r6g.large</code>, <code>cache.r6g.xlarge</code>, <code>cache.r6g.2xlarge</code>, <code>cache.r6g.4xlarge</code>, <code>cache.r6g.8xlarge</code>, <code>cache.r6g.12xlarge</code>, <code>cache.r6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>R5 node types:</b> <code>cache.r5.large</code>, <code>cache.r5.xlarge</code>, <code>cache.r5.2xlarge</code>, <code>cache.r5.4xlarge</code>, <code>cache.r5.12xlarge</code>, <code>cache.r5.24xlarge</code> </p> <p> <b>R4 node types:</b> <code>cache.r4.large</code>, <code>cache.r4.xlarge</code>, <code>cache.r4.2xlarge</code>, <code>cache.r4.4xlarge</code>, <code>cache.r4.8xlarge</code>, <code>cache.r4.16xlarge</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>M2 node types:</b> <code>cache.m2.xlarge</code>, <code>cache.m2.2xlarge</code>, <code>cache.m2.4xlarge</code> </p> <p> <b>R3 node types:</b> <code>cache.r3.large</code>, <code>cache.r3.xlarge</code>, <code>cache.r3.2xlarge</code>, <code>cache.r3.4xlarge</code>, <code>cache.r3.8xlarge</code> </p> </li> </ul> </li> </ul> <p> <b>Additional node type info</b> </p> <ul> <li> <p>All current generation instance types are created in Amazon VPC by default.</p> </li> <li> <p>Redis append-only files (AOF) are not supported for T1 or T2 instances.</p> </li> <li> <p>Redis Multi-AZ with automatic failover is not supported on T1 instances.</p> </li> <li> <p>Redis configuration variables <code>appendonly</code> and <code>appendfsync</code> are not supported on Redis version 2.8.22 and later.</p> </li> </ul>',
  },
)

export type CacheNode = Static<typeof CacheNodeSchema>

export const CacheNodeListSchema = Type.Array(Type.Intersect([CacheNodeSchema, Type.Any()]), {
  ref: 'CacheNodeList',
})

export type CacheNodeList = Static<typeof CacheNodeListSchema>

export const SecurityGroupMembershipSchema = Type.Object(
  {
    SecurityGroupId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier of the cache security group.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The status of the cache security group membership. The status changes whenever a cache security group is modified, or when the cache security groups assigned to a cluster are modified.',
        }),
      ]),
    ),
  },
  {
    ref: 'SecurityGroupMembership',
    description: 'Represents a single cache security group and its status.',
  },
)

export type SecurityGroupMembership = Static<typeof SecurityGroupMembershipSchema>

export const SecurityGroupMembershipListSchema = Type.Array(SecurityGroupMembershipSchema, {
  ref: 'SecurityGroupMembershipList',
})

export type SecurityGroupMembershipList = Static<typeof SecurityGroupMembershipListSchema>

export const CacheClusterSchema = Type.Object(
  {
    CacheClusterId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The user-supplied identifier of the cluster. This identifier is a unique key that identifies a cluster.',
        }),
      ]),
    ),
    ConfigurationEndpoint: Type.Optional(
      Type.Intersect([
        EndpointSchema,
        Type.Any({
          description:
            '<p>Represents a Memcached cluster endpoint which can be used by an application to connect to any node in the cluster. The configuration endpoint will always have <code>.cfg</code> in it.</p> <p>Example: <code>mem-3.9dvc4r<u>.cfg</u>.usw2.cache.amazonaws.com:11211</code> </p>',
        }),
      ]),
    ),
    ClientDownloadLandingPage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URL of the web page where you can download the latest ElastiCache client library.',
        }),
      ]),
    ),
    CacheNodeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the compute and memory capacity node type for the cluster.</p> <p>The following node types are supported by ElastiCache. Generally speaking, the current generation types provide more memory and computational power at lower cost when compared to their equivalent previous generation counterparts.</p> <ul> <li> <p>General purpose:</p> <ul> <li> <p>Current generation: </p> <p> <b>M6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward): <code>cache.m6g.large</code>, <code>cache.m6g.xlarge</code>, <code>cache.m6g.2xlarge</code>, <code>cache.m6g.4xlarge</code>, <code>cache.m6g.8xlarge</code>, <code>cache.m6g.12xlarge</code>, <code>cache.m6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>M5 node types:</b> <code>cache.m5.large</code>, <code>cache.m5.xlarge</code>, <code>cache.m5.2xlarge</code>, <code>cache.m5.4xlarge</code>, <code>cache.m5.12xlarge</code>, <code>cache.m5.24xlarge</code> </p> <p> <b>M4 node types:</b> <code>cache.m4.large</code>, <code>cache.m4.xlarge</code>, <code>cache.m4.2xlarge</code>, <code>cache.m4.4xlarge</code>, <code>cache.m4.10xlarge</code> </p> <p> <b>T4g node types</b> (available only for Redis engine version 5.0.6 onward and Memcached engine version 1.5.16 onward): <code>cache.t4g.micro</code>, <code>cache.t4g.small</code>, <code>cache.t4g.medium</code> </p> <p> <b>T3 node types:</b> <code>cache.t3.micro</code>, <code>cache.t3.small</code>, <code>cache.t3.medium</code> </p> <p> <b>T2 node types:</b> <code>cache.t2.micro</code>, <code>cache.t2.small</code>, <code>cache.t2.medium</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>T1 node types:</b> <code>cache.t1.micro</code> </p> <p> <b>M1 node types:</b> <code>cache.m1.small</code>, <code>cache.m1.medium</code>, <code>cache.m1.large</code>, <code>cache.m1.xlarge</code> </p> <p> <b>M3 node types:</b> <code>cache.m3.medium</code>, <code>cache.m3.large</code>, <code>cache.m3.xlarge</code>, <code>cache.m3.2xlarge</code> </p> </li> </ul> </li> <li> <p>Compute optimized:</p> <ul> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>C1 node types:</b> <code>cache.c1.xlarge</code> </p> </li> </ul> </li> <li> <p>Memory optimized:</p> <ul> <li> <p>Current generation: </p> <p> <b>R6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward).</p> <p> <code>cache.r6g.large</code>, <code>cache.r6g.xlarge</code>, <code>cache.r6g.2xlarge</code>, <code>cache.r6g.4xlarge</code>, <code>cache.r6g.8xlarge</code>, <code>cache.r6g.12xlarge</code>, <code>cache.r6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>R5 node types:</b> <code>cache.r5.large</code>, <code>cache.r5.xlarge</code>, <code>cache.r5.2xlarge</code>, <code>cache.r5.4xlarge</code>, <code>cache.r5.12xlarge</code>, <code>cache.r5.24xlarge</code> </p> <p> <b>R4 node types:</b> <code>cache.r4.large</code>, <code>cache.r4.xlarge</code>, <code>cache.r4.2xlarge</code>, <code>cache.r4.4xlarge</code>, <code>cache.r4.8xlarge</code>, <code>cache.r4.16xlarge</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>M2 node types:</b> <code>cache.m2.xlarge</code>, <code>cache.m2.2xlarge</code>, <code>cache.m2.4xlarge</code> </p> <p> <b>R3 node types:</b> <code>cache.r3.large</code>, <code>cache.r3.xlarge</code>, <code>cache.r3.2xlarge</code>, <code>cache.r3.4xlarge</code>, <code>cache.r3.8xlarge</code> </p> </li> </ul> </li> </ul> <p> <b>Additional node type info</b> </p> <ul> <li> <p>All current generation instance types are created in Amazon VPC by default.</p> </li> <li> <p>Redis append-only files (AOF) are not supported for T1 or T2 instances.</p> </li> <li> <p>Redis Multi-AZ with automatic failover is not supported on T1 instances.</p> </li> <li> <p>Redis configuration variables <code>appendonly</code> and <code>appendfsync</code> are not supported on Redis version 2.8.22 and later.</p> </li> </ul>',
        }),
      ]),
    ),
    Engine: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the cache engine (<code>memcached</code> or <code>redis</code>) to be used for this cluster.',
        }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The version of the cache engine that is used in this cluster.' }),
      ]),
    ),
    CacheClusterStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The current state of this cluster, one of the following values: <code>available</code>, <code>creating</code>, <code>deleted</code>, <code>deleting</code>, <code>incompatible-network</code>, <code>modifying</code>, <code>rebooting cluster nodes</code>, <code>restore-failed</code>, or <code>snapshotting</code>.',
        }),
      ]),
    ),
    NumCacheNodes: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The number of cache nodes in the cluster.</p> <p>For clusters running Redis, this value must be 1. For clusters running Memcached, this value must be between 1 and 40.</p>',
        }),
      ]),
    ),
    PreferredAvailabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the Availability Zone in which the cluster is located or "Multiple" if the cache nodes are located in different Availability Zones.',
        }),
      ]),
    ),
    PreferredOutpostArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The outpost ARN in which the cache cluster is created.' }),
      ]),
    ),
    CacheClusterCreateTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The date and time when the cluster was created.' }),
      ]),
    ),
    PreferredMaintenanceWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies the weekly time range during which maintenance on the cluster is performed. It is specified as a range in the format ddd:hh24:mi-ddd:hh24:mi (24H Clock UTC). The minimum maintenance window is a 60 minute period.</p> <p>Valid values for <code>ddd</code> are:</p> <ul> <li> <p> <code>sun</code> </p> </li> <li> <p> <code>mon</code> </p> </li> <li> <p> <code>tue</code> </p> </li> <li> <p> <code>wed</code> </p> </li> <li> <p> <code>thu</code> </p> </li> <li> <p> <code>fri</code> </p> </li> <li> <p> <code>sat</code> </p> </li> </ul> <p>Example: <code>sun:23:00-mon:01:30</code> </p>',
        }),
      ]),
    ),
    PendingModifiedValues: Type.Optional(PendingModifiedValuesSchema),
    NotificationConfiguration: Type.Optional(
      Type.Intersect([
        NotificationConfigurationSchema,
        Type.Any({
          description:
            'Describes a notification topic and its status. Notification topics are used for publishing ElastiCache events to subscribers using Amazon Simple Notification Service (SNS). ',
        }),
      ]),
    ),
    CacheSecurityGroups: Type.Optional(
      Type.Intersect([
        CacheSecurityGroupMembershipListSchema,
        Type.Any({
          description:
            'A list of cache security group elements, composed of name and status sub-elements.',
        }),
      ]),
    ),
    CacheParameterGroup: Type.Optional(
      Type.Intersect([
        CacheParameterGroupStatusSchema,
        Type.Any({ description: 'Status of the cache parameter group.' }),
      ]),
    ),
    CacheSubnetGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the cache subnet group associated with the cluster.',
        }),
      ]),
    ),
    CacheNodes: Type.Optional(
      Type.Intersect([
        CacheNodeListSchema,
        Type.Any({ description: 'A list of cache nodes that are members of the cluster.' }),
      ]),
    ),
    AutoMinorVersionUpgrade: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' If you are running Redis engine version 6.0 or later, set this parameter to yes if you want to opt-in to the next auto minor version upgrade campaign. This parameter is disabled for previous versions.  ',
        }),
      ]),
    ),
    SecurityGroups: Type.Optional(
      Type.Intersect([
        SecurityGroupMembershipListSchema,
        Type.Any({ description: 'A list of VPC Security Groups associated with the cluster.' }),
      ]),
    ),
    ReplicationGroupId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The replication group to which this cluster belongs. If this field is empty, the cluster is not associated with any replication group.',
        }),
      ]),
    ),
    SnapshotRetentionLimit: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The number of days for which ElastiCache retains automatic cluster snapshots before deleting them. For example, if you set <code>SnapshotRetentionLimit</code> to 5, a snapshot that was taken today is retained for 5 days before being deleted.</p> <important> <p> If the value of SnapshotRetentionLimit is set to zero (0), backups are turned off.</p> </important>',
        }),
      ]),
    ),
    SnapshotWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The daily time range (in UTC) during which ElastiCache begins taking a daily snapshot of your cluster.</p> <p>Example: <code>05:00-09:00</code> </p>',
        }),
      ]),
    ),
    AuthTokenEnabled: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>A flag that enables using an <code>AuthToken</code> (password) when issuing Redis commands.</p> <p>Default: <code>false</code> </p>',
        }),
      ]),
    ),
    AuthTokenLastModifiedDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The date the auth token was last modified' }),
      ]),
    ),
    TransitEncryptionEnabled: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>A flag that enables in-transit encryption when set to <code>true</code>.</p> <p> <b>Required:</b> Only available when creating a replication group in an Amazon VPC using redis version <code>3.2.6</code>, <code>4.x</code> or later.</p> <p>Default: <code>false</code> </p>',
        }),
      ]),
    ),
    AtRestEncryptionEnabled: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>A flag that enables encryption at-rest when set to <code>true</code>.</p> <p>You cannot modify the value of <code>AtRestEncryptionEnabled</code> after the cluster is created. To enable at-rest encryption on a cluster you must set <code>AtRestEncryptionEnabled</code> to <code>true</code> when you create a cluster.</p> <p> <b>Required:</b> Only available when creating a replication group in an Amazon VPC using redis version <code>3.2.6</code>, <code>4.x</code> or later.</p> <p>Default: <code>false</code> </p>',
        }),
      ]),
    ),
    ARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN (Amazon Resource Name) of the cache cluster.' }),
      ]),
    ),
    ReplicationGroupLogDeliveryEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A boolean value indicating whether log delivery is enabled for the replication group.',
        }),
      ]),
    ),
    LogDeliveryConfigurations: Type.Optional(
      Type.Intersect([
        LogDeliveryConfigurationListSchema,
        Type.Any({ description: 'Returns the destination, format and type of the logs.' }),
      ]),
    ),
    NetworkType: Type.Optional(
      Type.Intersect([
        NetworkTypeSchema,
        Type.Any({
          description:
            'Must be either <code>ipv4</code> | <code>ipv6</code> | <code>dual_stack</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
        }),
      ]),
    ),
    IpDiscovery: Type.Optional(
      Type.Intersect([
        IpDiscoverySchema,
        Type.Any({
          description:
            'The network type associated with the cluster, either <code>ipv4</code> | <code>ipv6</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
        }),
      ]),
    ),
    TransitEncryptionMode: Type.Optional(
      Type.Intersect([
        TransitEncryptionModeSchema,
        Type.Any({
          description:
            'A setting that allows you to migrate your clients to use in-transit encryption, with no downtime.',
        }),
      ]),
    ),
  },
  { ref: 'CacheCluster', description: 'Contains all of the attributes of a specific cluster.' },
)

export type CacheCluster = Static<typeof CacheClusterSchema>

export const CreateCacheClusterResultSchema = Type.Object(
  { CacheCluster: Type.Optional(CacheClusterSchema) },
  { ref: 'CreateCacheClusterResult' },
)

export type CreateCacheClusterResult = Static<typeof CreateCacheClusterResultSchema>

export const LogDeliveryConfigurationRequestSchema = Type.Object(
  {
    LogType: Type.Optional(
      Type.Intersect([
        LogTypeSchema,
        Type.Any({
          description:
            'Refers to <a href="https://redis.io/commands/slowlog">slow-log</a> or engine-log..',
        }),
      ]),
    ),
    DestinationType: Type.Optional(
      Type.Intersect([
        DestinationTypeSchema,
        Type.Any({
          description:
            'Specify either <code>cloudwatch-logs</code> or <code>kinesis-firehose</code> as the destination type.',
        }),
      ]),
    ),
    DestinationDetails: Type.Optional(
      Type.Intersect([
        DestinationDetailsSchema,
        Type.Any({
          description:
            'Configuration details of either a CloudWatch Logs destination or Kinesis Data Firehose destination.',
        }),
      ]),
    ),
    LogFormat: Type.Optional(
      Type.Intersect([LogFormatSchema, Type.Any({ description: 'Specifies either JSON or TEXT' })]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({ description: 'Specify if log delivery is enabled. Default <code>true</code>.' }),
      ]),
    ),
  },
  {
    ref: 'LogDeliveryConfigurationRequest',
    description: 'Specifies the destination, format and type of the logs. ',
  },
)

export type LogDeliveryConfigurationRequest = Static<typeof LogDeliveryConfigurationRequestSchema>

export const CacheClusterAlreadyExistsFaultSchema = Type.Any({
  ref: 'CacheClusterAlreadyExistsFault',
})

export type CacheClusterAlreadyExistsFault = Static<typeof CacheClusterAlreadyExistsFaultSchema>

export const InsufficientCacheClusterCapacityFaultSchema = Type.Any({
  ref: 'InsufficientCacheClusterCapacityFault',
})

export type InsufficientCacheClusterCapacityFault = Static<
  typeof InsufficientCacheClusterCapacityFaultSchema
>

export const ClusterQuotaForCustomerExceededFaultSchema = Type.Any({
  ref: 'ClusterQuotaForCustomerExceededFault',
})

export type ClusterQuotaForCustomerExceededFault = Static<
  typeof ClusterQuotaForCustomerExceededFaultSchema
>

export const NodeQuotaForClusterExceededFaultSchema = Type.Any({
  ref: 'NodeQuotaForClusterExceededFault',
})

export type NodeQuotaForClusterExceededFault = Static<typeof NodeQuotaForClusterExceededFaultSchema>

export const NodeQuotaForCustomerExceededFaultSchema = Type.Any({
  ref: 'NodeQuotaForCustomerExceededFault',
})

export type NodeQuotaForCustomerExceededFault = Static<
  typeof NodeQuotaForCustomerExceededFaultSchema
>

export const InvalidVPCNetworkStateFaultSchema = Type.Any({ ref: 'InvalidVPCNetworkStateFault' })

export type InvalidVPCNetworkStateFault = Static<typeof InvalidVPCNetworkStateFaultSchema>

export const CacheParameterGroupSchema = Type.Object(
  {
    CacheParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the cache parameter group.' }),
      ]),
    ),
    CacheParameterGroupFamily: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the cache parameter group family that this cache parameter group is compatible with.</p> <p>Valid values are: <code>memcached1.4</code> | <code>memcached1.5</code> | <code>memcached1.6</code> | <code>redis2.6</code> | <code>redis2.8</code> | <code>redis3.2</code> | <code>redis4.0</code> | <code>redis5.0</code> | <code>redis6.x</code> | <code>redis7</code> </p>',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description for this cache parameter group.' }),
      ]),
    ),
    IsGlobal: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether the parameter group is associated with a Global datastore',
        }),
      ]),
    ),
    ARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN (Amazon Resource Name) of the cache parameter group.' }),
      ]),
    ),
  },
  {
    ref: 'CacheParameterGroup',
    description: 'Represents the output of a <code>CreateCacheParameterGroup</code> operation.',
  },
)

export type CacheParameterGroup = Static<typeof CacheParameterGroupSchema>

export const CreateCacheParameterGroupResultSchema = Type.Object(
  { CacheParameterGroup: Type.Optional(CacheParameterGroupSchema) },
  { ref: 'CreateCacheParameterGroupResult' },
)

export type CreateCacheParameterGroupResult = Static<typeof CreateCacheParameterGroupResultSchema>

export const CacheParameterGroupQuotaExceededFaultSchema = Type.Any({
  ref: 'CacheParameterGroupQuotaExceededFault',
})

export type CacheParameterGroupQuotaExceededFault = Static<
  typeof CacheParameterGroupQuotaExceededFaultSchema
>

export const CacheParameterGroupAlreadyExistsFaultSchema = Type.Any({
  ref: 'CacheParameterGroupAlreadyExistsFault',
})

export type CacheParameterGroupAlreadyExistsFault = Static<
  typeof CacheParameterGroupAlreadyExistsFaultSchema
>

export const InvalidCacheParameterGroupStateFaultSchema = Type.Any({
  ref: 'InvalidCacheParameterGroupStateFault',
})

export type InvalidCacheParameterGroupStateFault = Static<
  typeof InvalidCacheParameterGroupStateFaultSchema
>

export const CreateCacheSecurityGroupResultSchema = Type.Object(
  { CacheSecurityGroup: Type.Optional(CacheSecurityGroupSchema) },
  { ref: 'CreateCacheSecurityGroupResult' },
)

export type CreateCacheSecurityGroupResult = Static<typeof CreateCacheSecurityGroupResultSchema>

export const CacheSecurityGroupAlreadyExistsFaultSchema = Type.Any({
  ref: 'CacheSecurityGroupAlreadyExistsFault',
})

export type CacheSecurityGroupAlreadyExistsFault = Static<
  typeof CacheSecurityGroupAlreadyExistsFaultSchema
>

export const CacheSecurityGroupQuotaExceededFaultSchema = Type.Any({
  ref: 'CacheSecurityGroupQuotaExceededFault',
})

export type CacheSecurityGroupQuotaExceededFault = Static<
  typeof CacheSecurityGroupQuotaExceededFaultSchema
>

export const AvailabilityZoneSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the Availability Zone.' }),
      ]),
    ),
  },
  {
    ref: 'AvailabilityZone',
    description: 'Describes an Availability Zone in which the cluster is launched.',
  },
)

export type AvailabilityZone = Static<typeof AvailabilityZoneSchema>

export const SubnetOutpostSchema = Type.Object(
  {
    SubnetOutpostArn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The outpost ARN of the subnet.' })]),
    ),
  },
  { ref: 'SubnetOutpost', description: 'The ID of the outpost subnet.' },
)

export type SubnetOutpost = Static<typeof SubnetOutpostSchema>

export const NetworkTypeListSchema = Type.Array(NetworkTypeSchema, { ref: 'NetworkTypeList' })

export type NetworkTypeList = Static<typeof NetworkTypeListSchema>

export const SubnetSchema = Type.Object(
  {
    SubnetIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier for the subnet.' }),
      ]),
    ),
    SubnetAvailabilityZone: Type.Optional(
      Type.Intersect([
        AvailabilityZoneSchema,
        Type.Any({ description: 'The Availability Zone associated with the subnet.' }),
      ]),
    ),
    SubnetOutpost: Type.Optional(
      Type.Intersect([
        SubnetOutpostSchema,
        Type.Any({ description: 'The outpost ARN of the subnet.' }),
      ]),
    ),
    SupportedNetworkTypes: Type.Optional(
      Type.Intersect([
        NetworkTypeListSchema,
        Type.Any({
          description:
            'Either <code>ipv4</code> | <code>ipv6</code> | <code>dual_stack</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'Subnet',
    description:
      'Represents the subnet associated with a cluster. This parameter refers to subnets defined in Amazon Virtual Private Cloud (Amazon VPC) and used with ElastiCache.',
  },
)

export type Subnet = Static<typeof SubnetSchema>

export const SubnetListSchema = Type.Array(Type.Intersect([SubnetSchema, Type.Any()]), {
  ref: 'SubnetList',
})

export type SubnetList = Static<typeof SubnetListSchema>

export const CacheSubnetGroupSchema = Type.Object(
  {
    CacheSubnetGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the cache subnet group.' }),
      ]),
    ),
    CacheSubnetGroupDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description of the cache subnet group.' }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Virtual Private Cloud identifier (VPC ID) of the cache subnet group.',
        }),
      ]),
    ),
    Subnets: Type.Optional(
      Type.Intersect([
        SubnetListSchema,
        Type.Any({ description: 'A list of subnets associated with the cache subnet group.' }),
      ]),
    ),
    ARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN (Amazon Resource Name) of the cache subnet group.' }),
      ]),
    ),
    SupportedNetworkTypes: Type.Optional(
      Type.Intersect([
        NetworkTypeListSchema,
        Type.Any({
          description:
            'Either <code>ipv4</code> | <code>ipv6</code> | <code>dual_stack</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'CacheSubnetGroup',
    description:
      '<p>Represents the output of one of the following operations:</p> <ul> <li> <p> <code>CreateCacheSubnetGroup</code> </p> </li> <li> <p> <code>ModifyCacheSubnetGroup</code> </p> </li> </ul>',
  },
)

export type CacheSubnetGroup = Static<typeof CacheSubnetGroupSchema>

export const CreateCacheSubnetGroupResultSchema = Type.Object(
  { CacheSubnetGroup: Type.Optional(CacheSubnetGroupSchema) },
  { ref: 'CreateCacheSubnetGroupResult' },
)

export type CreateCacheSubnetGroupResult = Static<typeof CreateCacheSubnetGroupResultSchema>

export const CacheSubnetGroupAlreadyExistsFaultSchema = Type.Any({
  ref: 'CacheSubnetGroupAlreadyExistsFault',
})

export type CacheSubnetGroupAlreadyExistsFault = Static<
  typeof CacheSubnetGroupAlreadyExistsFaultSchema
>

export const CacheSubnetGroupQuotaExceededFaultSchema = Type.Any({
  ref: 'CacheSubnetGroupQuotaExceededFault',
})

export type CacheSubnetGroupQuotaExceededFault = Static<
  typeof CacheSubnetGroupQuotaExceededFaultSchema
>

export const CacheSubnetQuotaExceededFaultSchema = Type.Any({
  ref: 'CacheSubnetQuotaExceededFault',
})

export type CacheSubnetQuotaExceededFault = Static<typeof CacheSubnetQuotaExceededFaultSchema>

export const InvalidSubnetSchema = Type.Any({ ref: 'InvalidSubnet' })

export type InvalidSubnet = Static<typeof InvalidSubnetSchema>

export const SubnetNotAllowedFaultSchema = Type.Any({ ref: 'SubnetNotAllowedFault' })

export type SubnetNotAllowedFault = Static<typeof SubnetNotAllowedFaultSchema>

export const GlobalReplicationGroupMemberSchema = Type.Object(
  {
    ReplicationGroupId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The replication group id of the Global datastore member.' }),
      ]),
    ),
    ReplicationGroupRegion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon region of the Global datastore member.' }),
      ]),
    ),
    Role: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Indicates the role of the replication group, primary or secondary.',
        }),
      ]),
    ),
    AutomaticFailover: Type.Optional(
      Type.Intersect([
        AutomaticFailoverStatusSchema,
        Type.Any({
          description: 'Indicates whether automatic failover is enabled for the replication group.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status of the membership of the replication group.' }),
      ]),
    ),
  },
  {
    ref: 'GlobalReplicationGroupMember',
    description:
      'A member of a Global datastore. It contains the Replication Group Id, the Amazon region and the role of the replication group. ',
  },
)

export type GlobalReplicationGroupMember = Static<typeof GlobalReplicationGroupMemberSchema>

export const GlobalReplicationGroupMemberListSchema = Type.Array(
  Type.Intersect([GlobalReplicationGroupMemberSchema, Type.Any()]),
  { ref: 'GlobalReplicationGroupMemberList' },
)

export type GlobalReplicationGroupMemberList = Static<typeof GlobalReplicationGroupMemberListSchema>

export const GlobalNodeGroupSchema = Type.Object(
  {
    GlobalNodeGroupId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the global node group' }),
      ]),
    ),
    Slots: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The keyspace for this node group' })]),
    ),
  },
  {
    ref: 'GlobalNodeGroup',
    description: 'Indicates the slot configuration and global identifier for a slice group.',
  },
)

export type GlobalNodeGroup = Static<typeof GlobalNodeGroupSchema>

export const GlobalNodeGroupListSchema = Type.Array(
  Type.Intersect([GlobalNodeGroupSchema, Type.Any()]),
  { ref: 'GlobalNodeGroupList' },
)

export type GlobalNodeGroupList = Static<typeof GlobalNodeGroupListSchema>

export const GlobalReplicationGroupSchema = Type.Object(
  {
    GlobalReplicationGroupId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the Global datastore' })]),
    ),
    GlobalReplicationGroupDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The optional description of the Global datastore' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status of the Global datastore' }),
      ]),
    ),
    CacheNodeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The cache node type of the Global datastore' }),
      ]),
    ),
    Engine: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Elasticache engine. For Redis only.' }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Elasticache Redis engine version.' }),
      ]),
    ),
    Members: Type.Optional(
      Type.Intersect([
        GlobalReplicationGroupMemberListSchema,
        Type.Any({ description: 'The replication groups that comprise the Global datastore.' }),
      ]),
    ),
    ClusterEnabled: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description: 'A flag that indicates whether the Global datastore is cluster enabled.',
        }),
      ]),
    ),
    GlobalNodeGroups: Type.Optional(
      Type.Intersect([
        GlobalNodeGroupListSchema,
        Type.Any({
          description:
            'Indicates the slot configuration and global identifier for each slice group.',
        }),
      ]),
    ),
    AuthTokenEnabled: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>A flag that enables using an <code>AuthToken</code> (password) when issuing Redis commands.</p> <p>Default: <code>false</code> </p>',
        }),
      ]),
    ),
    TransitEncryptionEnabled: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>A flag that enables in-transit encryption when set to true.</p> <p> <b>Required:</b> Only available when creating a replication group in an Amazon VPC using redis version <code>3.2.6</code>, <code>4.x</code> or later.</p>',
        }),
      ]),
    ),
    AtRestEncryptionEnabled: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>A flag that enables encryption at rest when set to <code>true</code>.</p> <p>You cannot modify the value of <code>AtRestEncryptionEnabled</code> after the replication group is created. To enable encryption at rest on a replication group you must set <code>AtRestEncryptionEnabled</code> to <code>true</code> when you create the replication group. </p> <p> <b>Required:</b> Only available when creating a replication group in an Amazon VPC using redis version <code>3.2.6</code>, <code>4.x</code> or later.</p>',
        }),
      ]),
    ),
    ARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The ARN (Amazon Resource Name) of the global replication group.',
        }),
      ]),
    ),
  },
  {
    ref: 'GlobalReplicationGroup',
    description:
      '<p>Consists of a primary cluster that accepts writes and an associated secondary cluster that resides in a different Amazon region. The secondary cluster accepts only reads. The primary cluster automatically replicates updates to the secondary cluster.</p> <ul> <li> <p>The <b>GlobalReplicationGroupIdSuffix</b> represents the name of the Global datastore, which is what you use to associate a secondary cluster.</p> </li> </ul>',
  },
)

export type GlobalReplicationGroup = Static<typeof GlobalReplicationGroupSchema>

export const CreateGlobalReplicationGroupResultSchema = Type.Object(
  { GlobalReplicationGroup: Type.Optional(GlobalReplicationGroupSchema) },
  { ref: 'CreateGlobalReplicationGroupResult' },
)

export type CreateGlobalReplicationGroupResult = Static<
  typeof CreateGlobalReplicationGroupResultSchema
>

export const GlobalReplicationGroupAlreadyExistsFaultSchema = Type.Any({
  ref: 'GlobalReplicationGroupAlreadyExistsFault',
})

export type GlobalReplicationGroupAlreadyExistsFault = Static<
  typeof GlobalReplicationGroupAlreadyExistsFaultSchema
>

export const ServiceLinkedRoleNotFoundFaultSchema = Type.Any({
  ref: 'ServiceLinkedRoleNotFoundFault',
})

export type ServiceLinkedRoleNotFoundFault = Static<typeof ServiceLinkedRoleNotFoundFaultSchema>

export const CreateReplicationGroupResultSchema = Type.Object(
  { ReplicationGroup: Type.Optional(ReplicationGroupSchema) },
  { ref: 'CreateReplicationGroupResult' },
)

export type CreateReplicationGroupResult = Static<typeof CreateReplicationGroupResultSchema>

export const InvalidCacheClusterStateFaultSchema = Type.Any({
  ref: 'InvalidCacheClusterStateFault',
})

export type InvalidCacheClusterStateFault = Static<typeof InvalidCacheClusterStateFaultSchema>

export const ReplicationGroupAlreadyExistsFaultSchema = Type.Any({
  ref: 'ReplicationGroupAlreadyExistsFault',
})

export type ReplicationGroupAlreadyExistsFault = Static<
  typeof ReplicationGroupAlreadyExistsFaultSchema
>

export const InvalidUserGroupStateFaultSchema = Type.Any({ ref: 'InvalidUserGroupStateFault' })

export type InvalidUserGroupStateFault = Static<typeof InvalidUserGroupStateFaultSchema>

export const NodeGroupsPerReplicationGroupQuotaExceededFaultSchema = Type.Any({
  ref: 'NodeGroupsPerReplicationGroupQuotaExceededFault',
})

export type NodeGroupsPerReplicationGroupQuotaExceededFault = Static<
  typeof NodeGroupsPerReplicationGroupQuotaExceededFaultSchema
>

export const GlobalReplicationGroupNotFoundFaultSchema = Type.Any({
  ref: 'GlobalReplicationGroupNotFoundFault',
})

export type GlobalReplicationGroupNotFoundFault = Static<
  typeof GlobalReplicationGroupNotFoundFaultSchema
>

export const InvalidGlobalReplicationGroupStateFaultSchema = Type.Any({
  ref: 'InvalidGlobalReplicationGroupStateFault',
})

export type InvalidGlobalReplicationGroupStateFault = Static<
  typeof InvalidGlobalReplicationGroupStateFaultSchema
>

export const CreateSnapshotResultSchema = Type.Object(
  { Snapshot: Type.Optional(SnapshotSchema) },
  { ref: 'CreateSnapshotResult' },
)

export type CreateSnapshotResult = Static<typeof CreateSnapshotResultSchema>

export const SnapshotFeatureNotSupportedFaultSchema = Type.Any({
  ref: 'SnapshotFeatureNotSupportedFault',
})

export type SnapshotFeatureNotSupportedFault = Static<typeof SnapshotFeatureNotSupportedFaultSchema>

export const EngineTypeSchema = Type.String({ ref: 'EngineType', pattern: '[a-zA-Z]*' })

export type EngineType = Static<typeof EngineTypeSchema>

export const AuthenticationTypeSchema = Type.Union(
  [Type.Literal('password'), Type.Literal('no-password'), Type.Literal('iam')],
  { ref: 'AuthenticationType' },
)

export type AuthenticationType = Static<typeof AuthenticationTypeSchema>

export const AuthenticationSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        AuthenticationTypeSchema,
        Type.Any({
          description: 'Indicates whether the user requires a password to authenticate.',
        }),
      ]),
    ),
    PasswordCount: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description: 'The number of passwords belonging to the user. The maximum is two.',
        }),
      ]),
    ),
  },
  {
    ref: 'Authentication',
    description: 'Indicates whether the user requires a password to authenticate.',
  },
)

export type Authentication = Static<typeof AuthenticationSchema>

export const UserSchema = Type.Object(
  {
    UserId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the user.' })]),
    ),
    UserName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The username of the user.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Indicates the user status. Can be "active", "modifying" or "deleting".',
        }),
      ]),
    ),
    Engine: Type.Optional(
      Type.Intersect([
        EngineTypeSchema,
        Type.Any({ description: 'The current supported value is Redis.' }),
      ]),
    ),
    MinimumEngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The minimum engine version required, which is Redis 6.0' }),
      ]),
    ),
    AccessString: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Access permissions string used for this user.' }),
      ]),
    ),
    UserGroupIds: Type.Optional(
      Type.Intersect([
        UserGroupIdListSchema,
        Type.Any({ description: 'Returns a list of the user group IDs the user belongs to.' }),
      ]),
    ),
    Authentication: Type.Optional(
      Type.Intersect([
        AuthenticationSchema,
        Type.Any({ description: 'Denotes whether the user requires a password to authenticate.' }),
      ]),
    ),
    ARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the user.' }),
      ]),
    ),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const InputAuthenticationTypeSchema = Type.Union(
  [Type.Literal('password'), Type.Literal('no-password-required'), Type.Literal('iam')],
  { ref: 'InputAuthenticationType' },
)

export type InputAuthenticationType = Static<typeof InputAuthenticationTypeSchema>

export const PasswordListInputSchema = Type.Array(StringSchema, {
  ref: 'PasswordListInput',
  minItems: 1,
})

export type PasswordListInput = Static<typeof PasswordListInputSchema>

export const UserAlreadyExistsFaultSchema = Type.Any({ ref: 'UserAlreadyExistsFault' })

export type UserAlreadyExistsFault = Static<typeof UserAlreadyExistsFaultSchema>

export const UserQuotaExceededFaultSchema = Type.Any({ ref: 'UserQuotaExceededFault' })

export type UserQuotaExceededFault = Static<typeof UserQuotaExceededFaultSchema>

export const DuplicateUserNameFaultSchema = Type.Any({ ref: 'DuplicateUserNameFault' })

export type DuplicateUserNameFault = Static<typeof DuplicateUserNameFaultSchema>

export const UserIdSchema = Type.String({
  ref: 'UserId',
  pattern: '[a-zA-Z][a-zA-Z0-9\\-]*',
  minLength: 1,
})

export type UserId = Static<typeof UserIdSchema>

export const UserIdListSchema = Type.Array(UserIdSchema, { ref: 'UserIdList' })

export type UserIdList = Static<typeof UserIdListSchema>

export const UserGroupPendingChangesSchema = Type.Object(
  {
    UserIdsToRemove: Type.Optional(
      Type.Intersect([
        UserIdListSchema,
        Type.Any({ description: 'The list of user IDs to remove.' }),
      ]),
    ),
    UserIdsToAdd: Type.Optional(
      Type.Intersect([UserIdListSchema, Type.Any({ description: 'The list of user IDs to add.' })]),
    ),
  },
  {
    ref: 'UserGroupPendingChanges',
    description: 'Returns the updates being applied to the user group.',
  },
)

export type UserGroupPendingChanges = Static<typeof UserGroupPendingChangesSchema>

export const UGReplicationGroupIdListSchema = Type.Array(StringSchema, {
  ref: 'UGReplicationGroupIdList',
})

export type UGReplicationGroupIdList = Static<typeof UGReplicationGroupIdListSchema>

export const UserGroupSchema = Type.Object(
  {
    UserGroupId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the user group.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Indicates user group status. Can be "creating", "active", "modifying", "deleting".',
        }),
      ]),
    ),
    Engine: Type.Optional(
      Type.Intersect([
        EngineTypeSchema,
        Type.Any({ description: 'The current supported value is Redis. ' }),
      ]),
    ),
    UserIds: Type.Optional(
      Type.Intersect([
        UserIdListSchema,
        Type.Any({ description: 'The list of user IDs that belong to the user group.' }),
      ]),
    ),
    MinimumEngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The minimum engine version required, which is Redis 6.0' }),
      ]),
    ),
    PendingChanges: Type.Optional(
      Type.Intersect([
        UserGroupPendingChangesSchema,
        Type.Any({ description: 'A list of updates being applied to the user group.' }),
      ]),
    ),
    ReplicationGroups: Type.Optional(
      Type.Intersect([
        UGReplicationGroupIdListSchema,
        Type.Any({ description: 'A list of replication groups that the user group can access.' }),
      ]),
    ),
    ARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the user group.' }),
      ]),
    ),
  },
  { ref: 'UserGroup' },
)

export type UserGroup = Static<typeof UserGroupSchema>

export const UserGroupAlreadyExistsFaultSchema = Type.Any({ ref: 'UserGroupAlreadyExistsFault' })

export type UserGroupAlreadyExistsFault = Static<typeof UserGroupAlreadyExistsFaultSchema>

export const DefaultUserRequiredSchema = Type.Any({ ref: 'DefaultUserRequired' })

export type DefaultUserRequired = Static<typeof DefaultUserRequiredSchema>

export const UserGroupQuotaExceededFaultSchema = Type.Any({ ref: 'UserGroupQuotaExceededFault' })

export type UserGroupQuotaExceededFault = Static<typeof UserGroupQuotaExceededFaultSchema>

export const DecreaseNodeGroupsInGlobalReplicationGroupResultSchema = Type.Object(
  { GlobalReplicationGroup: Type.Optional(GlobalReplicationGroupSchema) },
  { ref: 'DecreaseNodeGroupsInGlobalReplicationGroupResult' },
)

export type DecreaseNodeGroupsInGlobalReplicationGroupResult = Static<
  typeof DecreaseNodeGroupsInGlobalReplicationGroupResultSchema
>

export const DecreaseReplicaCountResultSchema = Type.Object(
  { ReplicationGroup: Type.Optional(ReplicationGroupSchema) },
  { ref: 'DecreaseReplicaCountResult' },
)

export type DecreaseReplicaCountResult = Static<typeof DecreaseReplicaCountResultSchema>

export const PreferredAvailabilityZoneListSchema = Type.Array(
  Type.Intersect([StringSchema, Type.Any()]),
  { ref: 'PreferredAvailabilityZoneList' },
)

export type PreferredAvailabilityZoneList = Static<typeof PreferredAvailabilityZoneListSchema>

export const PreferredOutpostArnListSchema = Type.Array(
  Type.Intersect([StringSchema, Type.Any()]),
  { ref: 'PreferredOutpostArnList' },
)

export type PreferredOutpostArnList = Static<typeof PreferredOutpostArnListSchema>

export const ConfigureShardSchema = Type.Object(
  {
    NodeGroupId: Type.Intersect([
      AllowedNodeGroupIdSchema,
      Type.Any({
        description:
          "The 4-digit id for the node group you are configuring. For Redis (cluster mode disabled) replication groups, the node group id is always 0001. To find a Redis (cluster mode enabled)'s node group's (shard's) id, see <a href=\"https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/shard-find-id.html\">Finding a Shard's Id</a>.",
      }),
    ]),
    NewReplicaCount: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          '<p>The number of replicas you want in this node group at the end of this operation. The maximum value for <code>NewReplicaCount</code> is 5. The minimum value depends upon the type of Redis replication group you are working with.</p> <p>The minimum number of replicas in a shard or replication group is:</p> <ul> <li> <p>Redis (cluster mode disabled)</p> <ul> <li> <p>If Multi-AZ: 1</p> </li> <li> <p>If Multi-AZ: 0</p> </li> </ul> </li> <li> <p>Redis (cluster mode enabled): 0 (though you will not be able to failover to a replica if your primary node fails)</p> </li> </ul>',
      }),
    ]),
    PreferredAvailabilityZones: Type.Optional(
      Type.Intersect([
        PreferredAvailabilityZoneListSchema,
        Type.Any({
          description:
            "A list of <code>PreferredAvailabilityZone</code> strings that specify which availability zones the replication group's nodes are to be in. The nummber of <code>PreferredAvailabilityZone</code> values must equal the value of <code>NewReplicaCount</code> plus 1 to account for the primary node. If this member of <code>ReplicaConfiguration</code> is omitted, ElastiCache for Redis selects the availability zone for each of the replicas.",
        }),
      ]),
    ),
    PreferredOutpostArns: Type.Optional(
      Type.Intersect([
        PreferredOutpostArnListSchema,
        Type.Any({ description: 'The outpost ARNs in which the cache cluster is created.' }),
      ]),
    ),
  },
  {
    ref: 'ConfigureShard',
    description:
      'Node group (shard) configuration options when adding or removing replicas. Each node group (shard) configuration has the following members: NodeGroupId, NewReplicaCount, and PreferredAvailabilityZones. ',
  },
)

export type ConfigureShard = Static<typeof ConfigureShardSchema>

export const NoOperationFaultSchema = Type.Any({ ref: 'NoOperationFault' })

export type NoOperationFault = Static<typeof NoOperationFaultSchema>

export const DeleteCacheClusterResultSchema = Type.Object(
  { CacheCluster: Type.Optional(CacheClusterSchema) },
  { ref: 'DeleteCacheClusterResult' },
)

export type DeleteCacheClusterResult = Static<typeof DeleteCacheClusterResultSchema>

export const CacheSubnetGroupInUseSchema = Type.Any({ ref: 'CacheSubnetGroupInUse' })

export type CacheSubnetGroupInUse = Static<typeof CacheSubnetGroupInUseSchema>

export const DeleteGlobalReplicationGroupResultSchema = Type.Object(
  { GlobalReplicationGroup: Type.Optional(GlobalReplicationGroupSchema) },
  { ref: 'DeleteGlobalReplicationGroupResult' },
)

export type DeleteGlobalReplicationGroupResult = Static<
  typeof DeleteGlobalReplicationGroupResultSchema
>

export const DeleteReplicationGroupResultSchema = Type.Object(
  { ReplicationGroup: Type.Optional(ReplicationGroupSchema) },
  { ref: 'DeleteReplicationGroupResult' },
)

export type DeleteReplicationGroupResult = Static<typeof DeleteReplicationGroupResultSchema>

export const DeleteSnapshotResultSchema = Type.Object(
  { Snapshot: Type.Optional(SnapshotSchema) },
  { ref: 'DeleteSnapshotResult' },
)

export type DeleteSnapshotResult = Static<typeof DeleteSnapshotResultSchema>

export const InvalidUserStateFaultSchema = Type.Any({ ref: 'InvalidUserStateFault' })

export type InvalidUserStateFault = Static<typeof InvalidUserStateFaultSchema>

export const DefaultUserAssociatedToUserGroupFaultSchema = Type.Any({
  ref: 'DefaultUserAssociatedToUserGroupFault',
})

export type DefaultUserAssociatedToUserGroupFault = Static<
  typeof DefaultUserAssociatedToUserGroupFaultSchema
>

export const CacheClusterListSchema = Type.Array(Type.Intersect([CacheClusterSchema, Type.Any()]), {
  ref: 'CacheClusterList',
})

export type CacheClusterList = Static<typeof CacheClusterListSchema>

export const CacheClusterMessageSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Provides an identifier to allow retrieval of paginated results.',
        }),
      ]),
    ),
    CacheClusters: Type.Optional(
      Type.Intersect([
        CacheClusterListSchema,
        Type.Any({
          description:
            'A list of clusters. Each item in the list contains detailed information about one cluster.',
        }),
      ]),
    ),
  },
  {
    ref: 'CacheClusterMessage',
    description: 'Represents the output of a <code>DescribeCacheClusters</code> operation.',
  },
)

export type CacheClusterMessage = Static<typeof CacheClusterMessageSchema>

export const CacheEngineVersionSchema = Type.Object(
  {
    Engine: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the cache engine.' })]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The version number of the cache engine.' }),
      ]),
    ),
    CacheParameterGroupFamily: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the cache parameter group family associated with this cache engine.</p> <p>Valid values are: <code>memcached1.4</code> | <code>memcached1.5</code> | <code>memcached1.6</code> | <code>redis2.6</code> | <code>redis2.8</code> | <code>redis3.2</code> | <code>redis4.0</code> | <code>redis5.0</code> | <code>redis6.x</code> | <code>redis7</code> </p>',
        }),
      ]),
    ),
    CacheEngineDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description of the cache engine.' }),
      ]),
    ),
    CacheEngineVersionDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description of the cache engine version.' }),
      ]),
    ),
  },
  {
    ref: 'CacheEngineVersion',
    description: 'Provides all of the details about a particular cache engine version.',
  },
)

export type CacheEngineVersion = Static<typeof CacheEngineVersionSchema>

export const CacheEngineVersionListSchema = Type.Array(
  Type.Intersect([CacheEngineVersionSchema, Type.Any()]),
  { ref: 'CacheEngineVersionList' },
)

export type CacheEngineVersionList = Static<typeof CacheEngineVersionListSchema>

export const CacheEngineVersionMessageSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Provides an identifier to allow retrieval of paginated results.',
        }),
      ]),
    ),
    CacheEngineVersions: Type.Optional(
      Type.Intersect([
        CacheEngineVersionListSchema,
        Type.Any({
          description:
            'A list of cache engine version details. Each element in the list contains detailed information about one cache engine version.',
        }),
      ]),
    ),
  },
  {
    ref: 'CacheEngineVersionMessage',
    description: 'Represents the output of a <a>DescribeCacheEngineVersions</a> operation.',
  },
)

export type CacheEngineVersionMessage = Static<typeof CacheEngineVersionMessageSchema>

export const CacheParameterGroupListSchema = Type.Array(
  Type.Intersect([CacheParameterGroupSchema, Type.Any()]),
  { ref: 'CacheParameterGroupList' },
)

export type CacheParameterGroupList = Static<typeof CacheParameterGroupListSchema>

export const CacheParameterGroupsMessageSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Provides an identifier to allow retrieval of paginated results.',
        }),
      ]),
    ),
    CacheParameterGroups: Type.Optional(
      Type.Intersect([
        CacheParameterGroupListSchema,
        Type.Any({
          description:
            'A list of cache parameter groups. Each element in the list contains detailed information about one cache parameter group.',
        }),
      ]),
    ),
  },
  {
    ref: 'CacheParameterGroupsMessage',
    description: 'Represents the output of a <code>DescribeCacheParameterGroups</code> operation.',
  },
)

export type CacheParameterGroupsMessage = Static<typeof CacheParameterGroupsMessageSchema>

export const ChangeTypeSchema = Type.Union(
  [Type.Literal('immediate'), Type.Literal('requires-reboot')],
  { ref: 'ChangeType' },
)

export type ChangeType = Static<typeof ChangeTypeSchema>

export const ParameterSchema = Type.Object(
  {
    ParameterName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the parameter.' })]),
    ),
    ParameterValue: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The value of the parameter.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'A description of the parameter.' })]),
    ),
    Source: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The source of the parameter.' })]),
    ),
    DataType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The valid data type for the parameter.' }),
      ]),
    ),
    AllowedValues: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The valid range of values for the parameter.' }),
      ]),
    ),
    IsModifiable: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed.',
        }),
      ]),
    ),
    MinimumEngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The earliest cache engine version to which the parameter can apply.',
        }),
      ]),
    ),
    ChangeType: Type.Optional(
      Type.Intersect([
        ChangeTypeSchema,
        Type.Any({
          description:
            'Indicates whether a change to the parameter is applied immediately or requires a reboot for the change to be applied. You can force a reboot or wait until the next maintenance window\'s reboot. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.Rebooting.html">Rebooting a Cluster</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'Parameter',
    description:
      'Describes an individual setting that controls some aspect of ElastiCache behavior.',
  },
)

export type Parameter = Static<typeof ParameterSchema>

export const ParametersListSchema = Type.Array(Type.Intersect([ParameterSchema, Type.Any()]), {
  ref: 'ParametersList',
})

export type ParametersList = Static<typeof ParametersListSchema>

export const CacheNodeTypeSpecificValueSchema = Type.Object(
  {
    CacheNodeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The cache node type for which this value applies.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The value for the cache node type.' }),
      ]),
    ),
  },
  {
    ref: 'CacheNodeTypeSpecificValue',
    description: 'A value that applies only to a certain cache node type.',
  },
)

export type CacheNodeTypeSpecificValue = Static<typeof CacheNodeTypeSpecificValueSchema>

export const CacheNodeTypeSpecificValueListSchema = Type.Array(
  Type.Intersect([CacheNodeTypeSpecificValueSchema, Type.Any()]),
  { ref: 'CacheNodeTypeSpecificValueList' },
)

export type CacheNodeTypeSpecificValueList = Static<typeof CacheNodeTypeSpecificValueListSchema>

export const CacheNodeTypeSpecificParameterSchema = Type.Object(
  {
    ParameterName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the parameter.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'A description of the parameter.' })]),
    ),
    Source: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The source of the parameter value.' }),
      ]),
    ),
    DataType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The valid data type for the parameter.' }),
      ]),
    ),
    AllowedValues: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The valid range of values for the parameter.' }),
      ]),
    ),
    IsModifiable: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed.',
        }),
      ]),
    ),
    MinimumEngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The earliest cache engine version to which the parameter can apply.',
        }),
      ]),
    ),
    CacheNodeTypeSpecificValues: Type.Optional(
      Type.Intersect([
        CacheNodeTypeSpecificValueListSchema,
        Type.Any({
          description:
            'A list of cache node types and their corresponding values for this parameter.',
        }),
      ]),
    ),
    ChangeType: Type.Optional(
      Type.Intersect([
        ChangeTypeSchema,
        Type.Any({
          description:
            'Indicates whether a change to the parameter is applied immediately or requires a reboot for the change to be applied. You can force a reboot or wait until the next maintenance window\'s reboot. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.Rebooting.html">Rebooting a Cluster</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'CacheNodeTypeSpecificParameter',
    description:
      'A parameter that has a different value for each cache node type it is applied to. For example, in a Redis cluster, a <code>cache.m1.large</code> cache node type would have a larger <code>maxmemory</code> value than a <code>cache.m1.small</code> type.',
  },
)

export type CacheNodeTypeSpecificParameter = Static<typeof CacheNodeTypeSpecificParameterSchema>

export const CacheNodeTypeSpecificParametersListSchema = Type.Array(
  Type.Intersect([CacheNodeTypeSpecificParameterSchema, Type.Any()]),
  { ref: 'CacheNodeTypeSpecificParametersList' },
)

export type CacheNodeTypeSpecificParametersList = Static<
  typeof CacheNodeTypeSpecificParametersListSchema
>

export const CacheParameterGroupDetailsSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Provides an identifier to allow retrieval of paginated results.',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersListSchema,
        Type.Any({ description: 'A list of <a>Parameter</a> instances.' }),
      ]),
    ),
    CacheNodeTypeSpecificParameters: Type.Optional(
      Type.Intersect([
        CacheNodeTypeSpecificParametersListSchema,
        Type.Any({
          description:
            'A list of parameters specific to a particular cache node type. Each element in the list contains detailed information about one parameter.',
        }),
      ]),
    ),
  },
  {
    ref: 'CacheParameterGroupDetails',
    description: 'Represents the output of a <code>DescribeCacheParameters</code> operation.',
  },
)

export type CacheParameterGroupDetails = Static<typeof CacheParameterGroupDetailsSchema>

export const CacheSecurityGroupsSchema = Type.Array(
  Type.Intersect([CacheSecurityGroupSchema, Type.Any()]),
  { ref: 'CacheSecurityGroups' },
)

export type CacheSecurityGroups = Static<typeof CacheSecurityGroupsSchema>

export const CacheSecurityGroupMessageSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Provides an identifier to allow retrieval of paginated results.',
        }),
      ]),
    ),
    CacheSecurityGroups: Type.Optional(
      Type.Intersect([
        CacheSecurityGroupsSchema,
        Type.Any({
          description:
            'A list of cache security groups. Each element in the list contains detailed information about one group.',
        }),
      ]),
    ),
  },
  {
    ref: 'CacheSecurityGroupMessage',
    description: 'Represents the output of a <code>DescribeCacheSecurityGroups</code> operation.',
  },
)

export type CacheSecurityGroupMessage = Static<typeof CacheSecurityGroupMessageSchema>

export const CacheSubnetGroupsSchema = Type.Array(
  Type.Intersect([CacheSubnetGroupSchema, Type.Any()]),
  { ref: 'CacheSubnetGroups' },
)

export type CacheSubnetGroups = Static<typeof CacheSubnetGroupsSchema>

export const CacheSubnetGroupMessageSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Provides an identifier to allow retrieval of paginated results.',
        }),
      ]),
    ),
    CacheSubnetGroups: Type.Optional(
      Type.Intersect([
        CacheSubnetGroupsSchema,
        Type.Any({
          description:
            'A list of cache subnet groups. Each element in the list contains detailed information about one group.',
        }),
      ]),
    ),
  },
  {
    ref: 'CacheSubnetGroupMessage',
    description: 'Represents the output of a <code>DescribeCacheSubnetGroups</code> operation.',
  },
)

export type CacheSubnetGroupMessage = Static<typeof CacheSubnetGroupMessageSchema>

export const EngineDefaultsSchema = Type.Object(
  {
    CacheParameterGroupFamily: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies the name of the cache parameter group family to which the engine default parameters apply.</p> <p>Valid values are: <code>memcached1.4</code> | <code>memcached1.5</code> | <code>memcached1.6</code> | <code>redis2.6</code> | <code>redis2.8</code> | <code>redis3.2</code> | <code>redis4.0</code> | <code>redis5.0</code> | <code>redis6.0</code> | <code>redis6.x</code> | <code>redis7</code> </p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Provides an identifier to allow retrieval of paginated results.',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersListSchema,
        Type.Any({ description: 'Contains a list of engine default parameters.' }),
      ]),
    ),
    CacheNodeTypeSpecificParameters: Type.Optional(
      Type.Intersect([
        CacheNodeTypeSpecificParametersListSchema,
        Type.Any({
          description:
            'A list of parameters specific to a particular cache node type. Each element in the list contains detailed information about one parameter.',
        }),
      ]),
    ),
  },
  {
    ref: 'EngineDefaults',
    description:
      'Represents the output of a <code>DescribeEngineDefaultParameters</code> operation.',
  },
)

export type EngineDefaults = Static<typeof EngineDefaultsSchema>

export const DescribeEngineDefaultParametersResultSchema = Type.Object(
  { EngineDefaults: Type.Optional(EngineDefaultsSchema) },
  { ref: 'DescribeEngineDefaultParametersResult' },
)

export type DescribeEngineDefaultParametersResult = Static<
  typeof DescribeEngineDefaultParametersResultSchema
>

export const SourceTypeSchema = Type.Union(
  [
    Type.Literal('cache-cluster'),
    Type.Literal('cache-parameter-group'),
    Type.Literal('cache-security-group'),
    Type.Literal('cache-subnet-group'),
    Type.Literal('replication-group'),
    Type.Literal('user'),
    Type.Literal('user-group'),
  ],
  { ref: 'SourceType' },
)

export type SourceType = Static<typeof SourceTypeSchema>

export const EventSchema = Type.Object(
  {
    SourceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The identifier for the source of the event. For example, if the event occurred at the cluster level, the identifier would be the name of the cluster.',
        }),
      ]),
    ),
    SourceType: Type.Optional(
      Type.Intersect([
        SourceTypeSchema,
        Type.Any({
          description:
            'Specifies the origin of this event - a cluster, a parameter group, a security group, etc.',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The text of the event.' })]),
    ),
    Date: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The date and time when the event occurred.' }),
      ]),
    ),
  },
  {
    ref: 'Event',
    description:
      'Represents a single occurrence of something interesting within the system. Some examples of events are creating a cluster, adding or removing a cache node, or rebooting a node.',
  },
)

export type Event = Static<typeof EventSchema>

export const EventListSchema = Type.Array(Type.Intersect([EventSchema, Type.Any()]), {
  ref: 'EventList',
})

export type EventList = Static<typeof EventListSchema>

export const EventsMessageSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Provides an identifier to allow retrieval of paginated results.',
        }),
      ]),
    ),
    Events: Type.Optional(
      Type.Intersect([
        EventListSchema,
        Type.Any({
          description:
            'A list of events. Each element in the list contains detailed information about one event.',
        }),
      ]),
    ),
  },
  {
    ref: 'EventsMessage',
    description: 'Represents the output of a <code>DescribeEvents</code> operation.',
  },
)

export type EventsMessage = Static<typeof EventsMessageSchema>

export const GlobalReplicationGroupListSchema = Type.Array(
  Type.Intersect([GlobalReplicationGroupSchema, Type.Any()]),
  { ref: 'GlobalReplicationGroupList' },
)

export type GlobalReplicationGroupList = Static<typeof GlobalReplicationGroupListSchema>

export const DescribeGlobalReplicationGroupsResultSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by MaxRecords. &gt;',
        }),
      ]),
    ),
    GlobalReplicationGroups: Type.Optional(
      Type.Intersect([
        GlobalReplicationGroupListSchema,
        Type.Any({
          description:
            'Indicates the slot configuration and global identifier for each slice group.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeGlobalReplicationGroupsResult' },
)

export type DescribeGlobalReplicationGroupsResult = Static<
  typeof DescribeGlobalReplicationGroupsResultSchema
>

export const ReplicationGroupListSchema = Type.Array(
  Type.Intersect([ReplicationGroupSchema, Type.Any()]),
  { ref: 'ReplicationGroupList' },
)

export type ReplicationGroupList = Static<typeof ReplicationGroupListSchema>

export const ReplicationGroupMessageSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Provides an identifier to allow retrieval of paginated results.',
        }),
      ]),
    ),
    ReplicationGroups: Type.Optional(
      Type.Intersect([
        ReplicationGroupListSchema,
        Type.Any({
          description:
            'A list of replication groups. Each item in the list contains detailed information about one replication group.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReplicationGroupMessage',
    description: 'Represents the output of a <code>DescribeReplicationGroups</code> operation.',
  },
)

export type ReplicationGroupMessage = Static<typeof ReplicationGroupMessageSchema>

export const RecurringChargeSchema = Type.Object(
  {
    RecurringChargeAmount: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The monetary amount of the recurring charge.' }),
      ]),
    ),
    RecurringChargeFrequency: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The frequency of the recurring charge.' }),
      ]),
    ),
  },
  {
    ref: 'RecurringCharge',
    description:
      'Contains the specific price and frequency of a recurring charges for a reserved cache node, or for a reserved cache node offering.',
  },
)

export type RecurringCharge = Static<typeof RecurringChargeSchema>

export const RecurringChargeListSchema = Type.Array(
  Type.Intersect([RecurringChargeSchema, Type.Any()]),
  { ref: 'RecurringChargeList' },
)

export type RecurringChargeList = Static<typeof RecurringChargeListSchema>

export const ReservedCacheNodeSchema = Type.Object(
  {
    ReservedCacheNodeId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier for the reservation.' }),
      ]),
    ),
    ReservedCacheNodesOfferingId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The offering identifier.' })]),
    ),
    CacheNodeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The cache node type for the reserved cache nodes.</p> <p>The following node types are supported by ElastiCache. Generally speaking, the current generation types provide more memory and computational power at lower cost when compared to their equivalent previous generation counterparts.</p> <ul> <li> <p>General purpose:</p> <ul> <li> <p>Current generation: </p> <p> <b>M6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward): <code>cache.m6g.large</code>, <code>cache.m6g.xlarge</code>, <code>cache.m6g.2xlarge</code>, <code>cache.m6g.4xlarge</code>, <code>cache.m6g.8xlarge</code>, <code>cache.m6g.12xlarge</code>, <code>cache.m6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>M5 node types:</b> <code>cache.m5.large</code>, <code>cache.m5.xlarge</code>, <code>cache.m5.2xlarge</code>, <code>cache.m5.4xlarge</code>, <code>cache.m5.12xlarge</code>, <code>cache.m5.24xlarge</code> </p> <p> <b>M4 node types:</b> <code>cache.m4.large</code>, <code>cache.m4.xlarge</code>, <code>cache.m4.2xlarge</code>, <code>cache.m4.4xlarge</code>, <code>cache.m4.10xlarge</code> </p> <p> <b>T4g node types</b> (available only for Redis engine version 5.0.6 onward and Memcached engine version 1.5.16 onward): <code>cache.t4g.micro</code>, <code>cache.t4g.small</code>, <code>cache.t4g.medium</code> </p> <p> <b>T3 node types:</b> <code>cache.t3.micro</code>, <code>cache.t3.small</code>, <code>cache.t3.medium</code> </p> <p> <b>T2 node types:</b> <code>cache.t2.micro</code>, <code>cache.t2.small</code>, <code>cache.t2.medium</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>T1 node types:</b> <code>cache.t1.micro</code> </p> <p> <b>M1 node types:</b> <code>cache.m1.small</code>, <code>cache.m1.medium</code>, <code>cache.m1.large</code>, <code>cache.m1.xlarge</code> </p> <p> <b>M3 node types:</b> <code>cache.m3.medium</code>, <code>cache.m3.large</code>, <code>cache.m3.xlarge</code>, <code>cache.m3.2xlarge</code> </p> </li> </ul> </li> <li> <p>Compute optimized:</p> <ul> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>C1 node types:</b> <code>cache.c1.xlarge</code> </p> </li> </ul> </li> <li> <p>Memory optimized:</p> <ul> <li> <p>Current generation: </p> <p> <b>R6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward).</p> <p> <code>cache.r6g.large</code>, <code>cache.r6g.xlarge</code>, <code>cache.r6g.2xlarge</code>, <code>cache.r6g.4xlarge</code>, <code>cache.r6g.8xlarge</code>, <code>cache.r6g.12xlarge</code>, <code>cache.r6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>R5 node types:</b> <code>cache.r5.large</code>, <code>cache.r5.xlarge</code>, <code>cache.r5.2xlarge</code>, <code>cache.r5.4xlarge</code>, <code>cache.r5.12xlarge</code>, <code>cache.r5.24xlarge</code> </p> <p> <b>R4 node types:</b> <code>cache.r4.large</code>, <code>cache.r4.xlarge</code>, <code>cache.r4.2xlarge</code>, <code>cache.r4.4xlarge</code>, <code>cache.r4.8xlarge</code>, <code>cache.r4.16xlarge</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>M2 node types:</b> <code>cache.m2.xlarge</code>, <code>cache.m2.2xlarge</code>, <code>cache.m2.4xlarge</code> </p> <p> <b>R3 node types:</b> <code>cache.r3.large</code>, <code>cache.r3.xlarge</code>, <code>cache.r3.2xlarge</code>, <code>cache.r3.4xlarge</code>, <code>cache.r3.8xlarge</code> </p> </li> </ul> </li> </ul> <p> <b>Additional node type info</b> </p> <ul> <li> <p>All current generation instance types are created in Amazon VPC by default.</p> </li> <li> <p>Redis append-only files (AOF) are not supported for T1 or T2 instances.</p> </li> <li> <p>Redis Multi-AZ with automatic failover is not supported on T1 instances.</p> </li> <li> <p>Redis configuration variables <code>appendonly</code> and <code>appendfsync</code> are not supported on Redis version 2.8.22 and later.</p> </li> </ul>',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The time the reservation started.' }),
      ]),
    ),
    Duration: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The duration of the reservation in seconds.' }),
      ]),
    ),
    FixedPrice: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The fixed price charged for this reserved cache node.' }),
      ]),
    ),
    UsagePrice: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The hourly price charged for this reserved cache node.' }),
      ]),
    ),
    CacheNodeCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of cache nodes that have been reserved.' }),
      ]),
    ),
    ProductDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description of the reserved cache node.' }),
      ]),
    ),
    OfferingType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The offering type of this reserved cache node.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The state of the reserved cache node.' }),
      ]),
    ),
    RecurringCharges: Type.Optional(
      Type.Intersect([
        RecurringChargeListSchema,
        Type.Any({ description: 'The recurring price charged to run this reserved cache node.' }),
      ]),
    ),
    ReservationARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the reserved cache node.</p> <p>Example: <code>arn:aws:elasticache:us-east-1:123456789012:reserved-instance:ri-2017-03-27-08-33-25-582</code> </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ReservedCacheNode',
    description:
      'Represents the output of a <code>PurchaseReservedCacheNodesOffering</code> operation.',
  },
)

export type ReservedCacheNode = Static<typeof ReservedCacheNodeSchema>

export const ReservedCacheNodeListSchema = Type.Array(
  Type.Intersect([ReservedCacheNodeSchema, Type.Any()]),
  { ref: 'ReservedCacheNodeList' },
)

export type ReservedCacheNodeList = Static<typeof ReservedCacheNodeListSchema>

export const ReservedCacheNodeMessageSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Provides an identifier to allow retrieval of paginated results.',
        }),
      ]),
    ),
    ReservedCacheNodes: Type.Optional(
      Type.Intersect([
        ReservedCacheNodeListSchema,
        Type.Any({
          description:
            'A list of reserved cache nodes. Each element in the list contains detailed information about one node.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReservedCacheNodeMessage',
    description: 'Represents the output of a <code>DescribeReservedCacheNodes</code> operation.',
  },
)

export type ReservedCacheNodeMessage = Static<typeof ReservedCacheNodeMessageSchema>

export const ReservedCacheNodesOfferingSchema = Type.Object(
  {
    ReservedCacheNodesOfferingId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A unique identifier for the reserved cache node offering.' }),
      ]),
    ),
    CacheNodeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The cache node type for the reserved cache node.</p> <p>The following node types are supported by ElastiCache. Generally speaking, the current generation types provide more memory and computational power at lower cost when compared to their equivalent previous generation counterparts.</p> <ul> <li> <p>General purpose:</p> <ul> <li> <p>Current generation: </p> <p> <b>M6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward): <code>cache.m6g.large</code>, <code>cache.m6g.xlarge</code>, <code>cache.m6g.2xlarge</code>, <code>cache.m6g.4xlarge</code>, <code>cache.m6g.8xlarge</code>, <code>cache.m6g.12xlarge</code>, <code>cache.m6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>M5 node types:</b> <code>cache.m5.large</code>, <code>cache.m5.xlarge</code>, <code>cache.m5.2xlarge</code>, <code>cache.m5.4xlarge</code>, <code>cache.m5.12xlarge</code>, <code>cache.m5.24xlarge</code> </p> <p> <b>M4 node types:</b> <code>cache.m4.large</code>, <code>cache.m4.xlarge</code>, <code>cache.m4.2xlarge</code>, <code>cache.m4.4xlarge</code>, <code>cache.m4.10xlarge</code> </p> <p> <b>T4g node types</b> (available only for Redis engine version 5.0.6 onward and Memcached engine version 1.5.16 onward): <code>cache.t4g.micro</code>, <code>cache.t4g.small</code>, <code>cache.t4g.medium</code> </p> <p> <b>T3 node types:</b> <code>cache.t3.micro</code>, <code>cache.t3.small</code>, <code>cache.t3.medium</code> </p> <p> <b>T2 node types:</b> <code>cache.t2.micro</code>, <code>cache.t2.small</code>, <code>cache.t2.medium</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>T1 node types:</b> <code>cache.t1.micro</code> </p> <p> <b>M1 node types:</b> <code>cache.m1.small</code>, <code>cache.m1.medium</code>, <code>cache.m1.large</code>, <code>cache.m1.xlarge</code> </p> <p> <b>M3 node types:</b> <code>cache.m3.medium</code>, <code>cache.m3.large</code>, <code>cache.m3.xlarge</code>, <code>cache.m3.2xlarge</code> </p> </li> </ul> </li> <li> <p>Compute optimized:</p> <ul> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>C1 node types:</b> <code>cache.c1.xlarge</code> </p> </li> </ul> </li> <li> <p>Memory optimized:</p> <ul> <li> <p>Current generation: </p> <p> <b>R6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward).</p> <p> <code>cache.r6g.large</code>, <code>cache.r6g.xlarge</code>, <code>cache.r6g.2xlarge</code>, <code>cache.r6g.4xlarge</code>, <code>cache.r6g.8xlarge</code>, <code>cache.r6g.12xlarge</code>, <code>cache.r6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>R5 node types:</b> <code>cache.r5.large</code>, <code>cache.r5.xlarge</code>, <code>cache.r5.2xlarge</code>, <code>cache.r5.4xlarge</code>, <code>cache.r5.12xlarge</code>, <code>cache.r5.24xlarge</code> </p> <p> <b>R4 node types:</b> <code>cache.r4.large</code>, <code>cache.r4.xlarge</code>, <code>cache.r4.2xlarge</code>, <code>cache.r4.4xlarge</code>, <code>cache.r4.8xlarge</code>, <code>cache.r4.16xlarge</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>M2 node types:</b> <code>cache.m2.xlarge</code>, <code>cache.m2.2xlarge</code>, <code>cache.m2.4xlarge</code> </p> <p> <b>R3 node types:</b> <code>cache.r3.large</code>, <code>cache.r3.xlarge</code>, <code>cache.r3.2xlarge</code>, <code>cache.r3.4xlarge</code>, <code>cache.r3.8xlarge</code> </p> </li> </ul> </li> </ul> <p> <b>Additional node type info</b> </p> <ul> <li> <p>All current generation instance types are created in Amazon VPC by default.</p> </li> <li> <p>Redis append-only files (AOF) are not supported for T1 or T2 instances.</p> </li> <li> <p>Redis Multi-AZ with automatic failover is not supported on T1 instances.</p> </li> <li> <p>Redis configuration variables <code>appendonly</code> and <code>appendfsync</code> are not supported on Redis version 2.8.22 and later.</p> </li> </ul>',
        }),
      ]),
    ),
    Duration: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The duration of the offering. in seconds.' }),
      ]),
    ),
    FixedPrice: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The fixed price charged for this offering.' }),
      ]),
    ),
    UsagePrice: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The hourly price charged for this offering.' }),
      ]),
    ),
    ProductDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The cache engine used by the offering.' }),
      ]),
    ),
    OfferingType: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The offering type.' })]),
    ),
    RecurringCharges: Type.Optional(
      Type.Intersect([
        RecurringChargeListSchema,
        Type.Any({ description: 'The recurring price charged to run this reserved cache node.' }),
      ]),
    ),
  },
  {
    ref: 'ReservedCacheNodesOffering',
    description: 'Describes all of the attributes of a reserved cache node offering.',
  },
)

export type ReservedCacheNodesOffering = Static<typeof ReservedCacheNodesOfferingSchema>

export const ReservedCacheNodesOfferingListSchema = Type.Array(
  Type.Intersect([ReservedCacheNodesOfferingSchema, Type.Any()]),
  { ref: 'ReservedCacheNodesOfferingList' },
)

export type ReservedCacheNodesOfferingList = Static<typeof ReservedCacheNodesOfferingListSchema>

export const ReservedCacheNodesOfferingMessageSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Provides an identifier to allow retrieval of paginated results.',
        }),
      ]),
    ),
    ReservedCacheNodesOfferings: Type.Optional(
      Type.Intersect([
        ReservedCacheNodesOfferingListSchema,
        Type.Any({
          description:
            'A list of reserved cache node offerings. Each element in the list contains detailed information about one offering.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReservedCacheNodesOfferingMessage',
    description:
      'Represents the output of a <code>DescribeReservedCacheNodesOfferings</code> operation.',
  },
)

export type ReservedCacheNodesOfferingMessage = Static<
  typeof ReservedCacheNodesOfferingMessageSchema
>

export const ReservedCacheNodesOfferingNotFoundFaultSchema = Type.Any({
  ref: 'ReservedCacheNodesOfferingNotFoundFault',
})

export type ReservedCacheNodesOfferingNotFoundFault = Static<
  typeof ReservedCacheNodesOfferingNotFoundFaultSchema
>

export const ServiceUpdateSeveritySchema = Type.Union(
  [
    Type.Literal('critical'),
    Type.Literal('important'),
    Type.Literal('medium'),
    Type.Literal('low'),
  ],
  { ref: 'ServiceUpdateSeverity' },
)

export type ServiceUpdateSeverity = Static<typeof ServiceUpdateSeveritySchema>

export const ServiceUpdateStatusSchema = Type.Union(
  [Type.Literal('available'), Type.Literal('cancelled'), Type.Literal('expired')],
  { ref: 'ServiceUpdateStatus' },
)

export type ServiceUpdateStatus = Static<typeof ServiceUpdateStatusSchema>

export const ServiceUpdateTypeSchema = Type.Literal('security-update', { ref: 'ServiceUpdateType' })

export type ServiceUpdateType = Static<typeof ServiceUpdateTypeSchema>

export const ServiceUpdateSchema = Type.Object(
  {
    ServiceUpdateName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique ID of the service update' }),
      ]),
    ),
    ServiceUpdateReleaseDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The date when the service update is initially available' }),
      ]),
    ),
    ServiceUpdateEndDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The date after which the service update is no longer available' }),
      ]),
    ),
    ServiceUpdateSeverity: Type.Optional(
      Type.Intersect([
        ServiceUpdateSeveritySchema,
        Type.Any({ description: 'The severity of the service update' }),
      ]),
    ),
    ServiceUpdateRecommendedApplyByDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'The recommendend date to apply the service update in order to ensure compliance. For information on compliance, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/elasticache-compliance.html#elasticache-compliance-self-service">Self-Service Security Updates for Compliance</a>.',
        }),
      ]),
    ),
    ServiceUpdateStatus: Type.Optional(
      Type.Intersect([
        ServiceUpdateStatusSchema,
        Type.Any({ description: 'The status of the service update' }),
      ]),
    ),
    ServiceUpdateDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Provides details of the service update' }),
      ]),
    ),
    ServiceUpdateType: Type.Optional(
      Type.Intersect([
        ServiceUpdateTypeSchema,
        Type.Any({ description: 'Reflects the nature of the service update' }),
      ]),
    ),
    Engine: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Elasticache engine to which the update applies. Either Redis or Memcached',
        }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Elasticache engine version to which the update applies. Either Redis or Memcached engine version',
        }),
      ]),
    ),
    AutoUpdateAfterRecommendedApplyByDate: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Indicates whether the service update will be automatically applied once the recommended apply-by date has expired. ',
        }),
      ]),
    ),
    EstimatedUpdateTime: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The estimated length of time the service update will take' }),
      ]),
    ),
  },
  { ref: 'ServiceUpdate', description: 'An update that you can apply to your Redis clusters.' },
)

export type ServiceUpdate = Static<typeof ServiceUpdateSchema>

export const ServiceUpdateListSchema = Type.Array(
  Type.Intersect([ServiceUpdateSchema, Type.Any()]),
  { ref: 'ServiceUpdateList' },
)

export type ServiceUpdateList = Static<typeof ServiceUpdateListSchema>

export const ServiceUpdatesMessageSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
    ServiceUpdates: Type.Optional(
      Type.Intersect([
        ServiceUpdateListSchema,
        Type.Any({ description: 'A list of service updates' }),
      ]),
    ),
  },
  { ref: 'ServiceUpdatesMessage' },
)

export type ServiceUpdatesMessage = Static<typeof ServiceUpdatesMessageSchema>

export const SnapshotListSchema = Type.Array(Type.Intersect([SnapshotSchema, Type.Any()]), {
  ref: 'SnapshotList',
})

export type SnapshotList = Static<typeof SnapshotListSchema>

export const DescribeSnapshotsListMessageSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
    Snapshots: Type.Optional(
      Type.Intersect([
        SnapshotListSchema,
        Type.Any({
          description:
            'A list of snapshots. Each item in the list contains detailed information about one snapshot.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeSnapshotsListMessage',
    description: 'Represents the output of a <code>DescribeSnapshots</code> operation.',
  },
)

export type DescribeSnapshotsListMessage = Static<typeof DescribeSnapshotsListMessageSchema>

export const SlaMetSchema = Type.Union(
  [Type.Literal('yes'), Type.Literal('no'), Type.Literal('n/a')],
  { ref: 'SlaMet' },
)

export type SlaMet = Static<typeof SlaMetSchema>

export const NodeUpdateStatusSchema = Type.Union(
  [
    Type.Literal('not-applied'),
    Type.Literal('waiting-to-start'),
    Type.Literal('in-progress'),
    Type.Literal('stopping'),
    Type.Literal('stopped'),
    Type.Literal('complete'),
  ],
  { ref: 'NodeUpdateStatus' },
)

export type NodeUpdateStatus = Static<typeof NodeUpdateStatusSchema>

export const NodeUpdateInitiatedBySchema = Type.Union(
  [Type.Literal('system'), Type.Literal('customer')],
  { ref: 'NodeUpdateInitiatedBy' },
)

export type NodeUpdateInitiatedBy = Static<typeof NodeUpdateInitiatedBySchema>

export const NodeGroupMemberUpdateStatusSchema = Type.Object(
  {
    CacheClusterId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The cache cluster ID' })]),
    ),
    CacheNodeId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The node ID of the cache cluster' })]),
    ),
    NodeUpdateStatus: Type.Optional(
      Type.Intersect([
        NodeUpdateStatusSchema,
        Type.Any({ description: 'The update status of the node' }),
      ]),
    ),
    NodeDeletionDate: Type.Optional(
      Type.Intersect([TStampSchema, Type.Any({ description: 'The deletion date of the node' })]),
    ),
    NodeUpdateStartDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The start date of the update for a node' }),
      ]),
    ),
    NodeUpdateEndDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The end date of the update for a node' }),
      ]),
    ),
    NodeUpdateInitiatedBy: Type.Optional(
      Type.Intersect([
        NodeUpdateInitiatedBySchema,
        Type.Any({
          description:
            'Reflects whether the update was initiated by the customer or automatically applied',
        }),
      ]),
    ),
    NodeUpdateInitiatedDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The date when the update is triggered' }),
      ]),
    ),
    NodeUpdateStatusModifiedDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The date when the NodeUpdateStatus was last modified' }),
      ]),
    ),
  },
  {
    ref: 'NodeGroupMemberUpdateStatus',
    description: 'The status of the service update on the node group member ',
  },
)

export type NodeGroupMemberUpdateStatus = Static<typeof NodeGroupMemberUpdateStatusSchema>

export const NodeGroupMemberUpdateStatusListSchema = Type.Array(
  Type.Intersect([NodeGroupMemberUpdateStatusSchema, Type.Any()]),
  { ref: 'NodeGroupMemberUpdateStatusList' },
)

export type NodeGroupMemberUpdateStatusList = Static<typeof NodeGroupMemberUpdateStatusListSchema>

export const NodeGroupUpdateStatusSchema = Type.Object(
  {
    NodeGroupId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the node group' })]),
    ),
    NodeGroupMemberUpdateStatus: Type.Optional(
      Type.Intersect([
        NodeGroupMemberUpdateStatusListSchema,
        Type.Any({ description: 'The status of the service update on the node group member' }),
      ]),
    ),
  },
  {
    ref: 'NodeGroupUpdateStatus',
    description: 'The status of the service update on the node group ',
  },
)

export type NodeGroupUpdateStatus = Static<typeof NodeGroupUpdateStatusSchema>

export const NodeGroupUpdateStatusListSchema = Type.Array(
  Type.Intersect([NodeGroupUpdateStatusSchema, Type.Any()]),
  { ref: 'NodeGroupUpdateStatusList' },
)

export type NodeGroupUpdateStatusList = Static<typeof NodeGroupUpdateStatusListSchema>

export const CacheNodeUpdateStatusSchema = Type.Object(
  {
    CacheNodeId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The node ID of the cache cluster' })]),
    ),
    NodeUpdateStatus: Type.Optional(
      Type.Intersect([
        NodeUpdateStatusSchema,
        Type.Any({ description: 'The update status of the node' }),
      ]),
    ),
    NodeDeletionDate: Type.Optional(
      Type.Intersect([TStampSchema, Type.Any({ description: 'The deletion date of the node' })]),
    ),
    NodeUpdateStartDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The start date of the update for a node' }),
      ]),
    ),
    NodeUpdateEndDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The end date of the update for a node' }),
      ]),
    ),
    NodeUpdateInitiatedBy: Type.Optional(
      Type.Intersect([
        NodeUpdateInitiatedBySchema,
        Type.Any({
          description:
            'Reflects whether the update was initiated by the customer or automatically applied',
        }),
      ]),
    ),
    NodeUpdateInitiatedDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The date when the update is triggered' }),
      ]),
    ),
    NodeUpdateStatusModifiedDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The date when the NodeUpdateStatus was last modified&gt;' }),
      ]),
    ),
  },
  {
    ref: 'CacheNodeUpdateStatus',
    description: 'The status of the service update on the cache node',
  },
)

export type CacheNodeUpdateStatus = Static<typeof CacheNodeUpdateStatusSchema>

export const CacheNodeUpdateStatusListSchema = Type.Array(
  Type.Intersect([CacheNodeUpdateStatusSchema, Type.Any()]),
  { ref: 'CacheNodeUpdateStatusList' },
)

export type CacheNodeUpdateStatusList = Static<typeof CacheNodeUpdateStatusListSchema>

export const UpdateActionSchema = Type.Object(
  {
    ReplicationGroupId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the replication group' })]),
    ),
    CacheClusterId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the cache cluster' })]),
    ),
    ServiceUpdateName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique ID of the service update' }),
      ]),
    ),
    ServiceUpdateReleaseDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The date the update is first available' }),
      ]),
    ),
    ServiceUpdateSeverity: Type.Optional(
      Type.Intersect([
        ServiceUpdateSeveritySchema,
        Type.Any({ description: 'The severity of the service update' }),
      ]),
    ),
    ServiceUpdateStatus: Type.Optional(
      Type.Intersect([
        ServiceUpdateStatusSchema,
        Type.Any({ description: 'The status of the service update' }),
      ]),
    ),
    ServiceUpdateRecommendedApplyByDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'The recommended date to apply the service update to ensure compliance. For information on compliance, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/elasticache-compliance.html#elasticache-compliance-self-service">Self-Service Security Updates for Compliance</a>.',
        }),
      ]),
    ),
    ServiceUpdateType: Type.Optional(
      Type.Intersect([
        ServiceUpdateTypeSchema,
        Type.Any({ description: 'Reflects the nature of the service update ' }),
      ]),
    ),
    UpdateActionAvailableDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description: 'The date that the service update is available to a replication group',
        }),
      ]),
    ),
    UpdateActionStatus: Type.Optional(
      Type.Intersect([
        UpdateActionStatusSchema,
        Type.Any({ description: 'The status of the update action' }),
      ]),
    ),
    NodesUpdated: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The progress of the service update on the replication group' }),
      ]),
    ),
    UpdateActionStatusModifiedDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The date when the UpdateActionStatus was last modified' }),
      ]),
    ),
    SlaMet: Type.Optional(
      Type.Intersect([
        SlaMetSchema,
        Type.Any({
          description:
            'If yes, all nodes in the replication group have been updated by the recommended apply-by date. If no, at least one node in the replication group have not been updated by the recommended apply-by date. If N/A, the replication group was created after the recommended apply-by date.',
        }),
      ]),
    ),
    NodeGroupUpdateStatus: Type.Optional(
      Type.Intersect([
        NodeGroupUpdateStatusListSchema,
        Type.Any({ description: 'The status of the service update on the node group' }),
      ]),
    ),
    CacheNodeUpdateStatus: Type.Optional(
      Type.Intersect([
        CacheNodeUpdateStatusListSchema,
        Type.Any({ description: 'The status of the service update on the cache node' }),
      ]),
    ),
    EstimatedUpdateTime: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The estimated length of time for the update to complete' }),
      ]),
    ),
    Engine: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Elasticache engine to which the update applies. Either Redis or Memcached',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateAction',
    description: 'The status of the service update for a specific replication group',
  },
)

export type UpdateAction = Static<typeof UpdateActionSchema>

export const UpdateActionListSchema = Type.Array(Type.Intersect([UpdateActionSchema, Type.Any()]), {
  ref: 'UpdateActionList',
})

export type UpdateActionList = Static<typeof UpdateActionListSchema>

export const UpdateActionsMessageSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
    UpdateActions: Type.Optional(
      Type.Intersect([
        UpdateActionListSchema,
        Type.Any({ description: 'Returns a list of update actions' }),
      ]),
    ),
  },
  { ref: 'UpdateActionsMessage' },
)

export type UpdateActionsMessage = Static<typeof UpdateActionsMessageSchema>

export const UserGroupListSchema = Type.Array(UserGroupSchema, { ref: 'UserGroupList' })

export type UserGroupList = Static<typeof UserGroupListSchema>

export const DescribeUserGroupsResultSchema = Type.Object(
  {
    UserGroups: Type.Optional(
      Type.Intersect([
        UserGroupListSchema,
        Type.Any({ description: 'Returns a list of user groups.' }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by MaxRecords. &gt;',
        }),
      ]),
    ),
  },
  { ref: 'DescribeUserGroupsResult' },
)

export type DescribeUserGroupsResult = Static<typeof DescribeUserGroupsResultSchema>

export const UserListSchema = Type.Array(UserSchema, { ref: 'UserList' })

export type UserList = Static<typeof UserListSchema>

export const DescribeUsersResultSchema = Type.Object(
  {
    Users: Type.Optional(
      Type.Intersect([UserListSchema, Type.Any({ description: 'A list of users.' })]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by MaxRecords. &gt;',
        }),
      ]),
    ),
  },
  { ref: 'DescribeUsersResult' },
)

export type DescribeUsersResult = Static<typeof DescribeUsersResultSchema>

export const FilterNameSchema = Type.String({ ref: 'FilterName', pattern: '.*\\S.*' })

export type FilterName = Static<typeof FilterNameSchema>

export const FilterValueSchema = Type.String({ ref: 'FilterValue', pattern: '.*\\S.*' })

export type FilterValue = Static<typeof FilterValueSchema>

export const FilterValueListSchema = Type.Array(FilterValueSchema, {
  ref: 'FilterValueList',
  minItems: 1,
})

export type FilterValueList = Static<typeof FilterValueListSchema>

export const FilterSchema = Type.Object(
  {
    Name: Type.Intersect([
      FilterNameSchema,
      Type.Any({ description: 'The property being filtered. For example, UserId.' }),
    ]),
    Values: Type.Intersect([
      FilterValueListSchema,
      Type.Any({ description: 'The property values to filter on. For example, "user-123".' }),
    ]),
  },
  {
    ref: 'Filter',
    description: 'Used to streamline results of a search based on the property being filtered.',
  },
)

export type Filter = Static<typeof FilterSchema>

export const DisassociateGlobalReplicationGroupResultSchema = Type.Object(
  { GlobalReplicationGroup: Type.Optional(GlobalReplicationGroupSchema) },
  { ref: 'DisassociateGlobalReplicationGroupResult' },
)

export type DisassociateGlobalReplicationGroupResult = Static<
  typeof DisassociateGlobalReplicationGroupResultSchema
>

export const FailoverGlobalReplicationGroupResultSchema = Type.Object(
  { GlobalReplicationGroup: Type.Optional(GlobalReplicationGroupSchema) },
  { ref: 'FailoverGlobalReplicationGroupResult' },
)

export type FailoverGlobalReplicationGroupResult = Static<
  typeof FailoverGlobalReplicationGroupResultSchema
>

export const IncreaseNodeGroupsInGlobalReplicationGroupResultSchema = Type.Object(
  { GlobalReplicationGroup: Type.Optional(GlobalReplicationGroupSchema) },
  { ref: 'IncreaseNodeGroupsInGlobalReplicationGroupResult' },
)

export type IncreaseNodeGroupsInGlobalReplicationGroupResult = Static<
  typeof IncreaseNodeGroupsInGlobalReplicationGroupResultSchema
>

export const ReshardingConfigurationSchema = Type.Object(
  {
    NodeGroupId: Type.Optional(
      Type.Intersect([
        AllowedNodeGroupIdSchema,
        Type.Any({
          description:
            'Either the ElastiCache for Redis supplied 4-digit id or a user supplied id for the node group these configuration values apply to.',
        }),
      ]),
    ),
    PreferredAvailabilityZones: Type.Optional(
      Type.Intersect([
        AvailabilityZonesListSchema,
        Type.Any({
          description: 'A list of preferred availability zones for the nodes in this cluster.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReshardingConfiguration',
    description:
      'A list of <code>PreferredAvailabilityZones</code> objects that specifies the configuration of a node group in the resharded cluster.',
  },
)

export type ReshardingConfiguration = Static<typeof ReshardingConfigurationSchema>

export const ReshardingConfigurationListSchema = Type.Array(
  Type.Intersect([ReshardingConfigurationSchema, Type.Any()]),
  { ref: 'ReshardingConfigurationList' },
)

export type ReshardingConfigurationList = Static<typeof ReshardingConfigurationListSchema>

export const RegionalConfigurationSchema = Type.Object(
  {
    ReplicationGroupId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the secondary cluster' }),
    ]),
    ReplicationGroupRegion: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon region where the cluster is stored' }),
    ]),
    ReshardingConfiguration: Type.Intersect([
      ReshardingConfigurationListSchema,
      Type.Any({
        description:
          'A list of <code>PreferredAvailabilityZones</code> objects that specifies the configuration of a node group in the resharded cluster. ',
      }),
    ]),
  },
  { ref: 'RegionalConfiguration', description: 'A list of the replication groups ' },
)

export type RegionalConfiguration = Static<typeof RegionalConfigurationSchema>

export const IncreaseReplicaCountResultSchema = Type.Object(
  { ReplicationGroup: Type.Optional(ReplicationGroupSchema) },
  { ref: 'IncreaseReplicaCountResult' },
)

export type IncreaseReplicaCountResult = Static<typeof IncreaseReplicaCountResultSchema>

export const InvalidKMSKeyFaultSchema = Type.Any({ ref: 'InvalidKMSKeyFault' })

export type InvalidKMSKeyFault = Static<typeof InvalidKMSKeyFaultSchema>

export const NodeTypeListSchema = Type.Array(StringSchema, { ref: 'NodeTypeList' })

export type NodeTypeList = Static<typeof NodeTypeListSchema>

export const AllowedNodeTypeModificationsMessageSchema = Type.Object(
  {
    ScaleUpModifications: Type.Optional(
      Type.Intersect([
        NodeTypeListSchema,
        Type.Any({
          description:
            '<p>A string list, each element of which specifies a cache node type which you can use to scale your cluster or replication group.</p> <p>When scaling up a Redis cluster or replication group using <code>ModifyCacheCluster</code> or <code>ModifyReplicationGroup</code>, use a value from this list for the <code>CacheNodeType</code> parameter.</p>',
        }),
      ]),
    ),
    ScaleDownModifications: Type.Optional(
      Type.Intersect([
        NodeTypeListSchema,
        Type.Any({
          description:
            'A string list, each element of which specifies a cache node type which you can use to scale your cluster or replication group. When scaling down a Redis cluster or replication group using ModifyCacheCluster or ModifyReplicationGroup, use a value from this list for the CacheNodeType parameter. ',
        }),
      ]),
    ),
  },
  {
    ref: 'AllowedNodeTypeModificationsMessage',
    description:
      'Represents the allowed node types you can use to modify your cluster or replication group.',
  },
)

export type AllowedNodeTypeModificationsMessage = Static<
  typeof AllowedNodeTypeModificationsMessageSchema
>

export const ModifyCacheClusterResultSchema = Type.Object(
  { CacheCluster: Type.Optional(CacheClusterSchema) },
  { ref: 'ModifyCacheClusterResult' },
)

export type ModifyCacheClusterResult = Static<typeof ModifyCacheClusterResultSchema>

export const CacheParameterGroupNameMessageSchema = Type.Object(
  {
    CacheParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the cache parameter group.' }),
      ]),
    ),
  },
  {
    ref: 'CacheParameterGroupNameMessage',
    description:
      '<p>Represents the output of one of the following operations:</p> <ul> <li> <p> <code>ModifyCacheParameterGroup</code> </p> </li> <li> <p> <code>ResetCacheParameterGroup</code> </p> </li> </ul>',
  },
)

export type CacheParameterGroupNameMessage = Static<typeof CacheParameterGroupNameMessageSchema>

export const ParameterNameValueSchema = Type.Object(
  {
    ParameterName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the parameter.' })]),
    ),
    ParameterValue: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The value of the parameter.' })]),
    ),
  },
  {
    ref: 'ParameterNameValue',
    description: 'Describes a name-value pair that is used to update the value of a parameter.',
  },
)

export type ParameterNameValue = Static<typeof ParameterNameValueSchema>

export const ModifyCacheSubnetGroupResultSchema = Type.Object(
  { CacheSubnetGroup: Type.Optional(CacheSubnetGroupSchema) },
  { ref: 'ModifyCacheSubnetGroupResult' },
)

export type ModifyCacheSubnetGroupResult = Static<typeof ModifyCacheSubnetGroupResultSchema>

export const SubnetInUseSchema = Type.Any({ ref: 'SubnetInUse' })

export type SubnetInUse = Static<typeof SubnetInUseSchema>

export const ModifyGlobalReplicationGroupResultSchema = Type.Object(
  { GlobalReplicationGroup: Type.Optional(GlobalReplicationGroupSchema) },
  { ref: 'ModifyGlobalReplicationGroupResult' },
)

export type ModifyGlobalReplicationGroupResult = Static<
  typeof ModifyGlobalReplicationGroupResultSchema
>

export const ModifyReplicationGroupResultSchema = Type.Object(
  { ReplicationGroup: Type.Optional(ReplicationGroupSchema) },
  { ref: 'ModifyReplicationGroupResult' },
)

export type ModifyReplicationGroupResult = Static<typeof ModifyReplicationGroupResultSchema>

export const ModifyReplicationGroupShardConfigurationResultSchema = Type.Object(
  { ReplicationGroup: Type.Optional(ReplicationGroupSchema) },
  { ref: 'ModifyReplicationGroupShardConfigurationResult' },
)

export type ModifyReplicationGroupShardConfigurationResult = Static<
  typeof ModifyReplicationGroupShardConfigurationResultSchema
>

export const PurchaseReservedCacheNodesOfferingResultSchema = Type.Object(
  { ReservedCacheNode: Type.Optional(ReservedCacheNodeSchema) },
  { ref: 'PurchaseReservedCacheNodesOfferingResult' },
)

export type PurchaseReservedCacheNodesOfferingResult = Static<
  typeof PurchaseReservedCacheNodesOfferingResultSchema
>

export const ReservedCacheNodeAlreadyExistsFaultSchema = Type.Any({
  ref: 'ReservedCacheNodeAlreadyExistsFault',
})

export type ReservedCacheNodeAlreadyExistsFault = Static<
  typeof ReservedCacheNodeAlreadyExistsFaultSchema
>

export const ReservedCacheNodeQuotaExceededFaultSchema = Type.Any({
  ref: 'ReservedCacheNodeQuotaExceededFault',
})

export type ReservedCacheNodeQuotaExceededFault = Static<
  typeof ReservedCacheNodeQuotaExceededFaultSchema
>

export const RebalanceSlotsInGlobalReplicationGroupResultSchema = Type.Object(
  { GlobalReplicationGroup: Type.Optional(GlobalReplicationGroupSchema) },
  { ref: 'RebalanceSlotsInGlobalReplicationGroupResult' },
)

export type RebalanceSlotsInGlobalReplicationGroupResult = Static<
  typeof RebalanceSlotsInGlobalReplicationGroupResultSchema
>

export const RebootCacheClusterResultSchema = Type.Object(
  { CacheCluster: Type.Optional(CacheClusterSchema) },
  { ref: 'RebootCacheClusterResult' },
)

export type RebootCacheClusterResult = Static<typeof RebootCacheClusterResultSchema>

export const TagNotFoundFaultSchema = Type.Any({ ref: 'TagNotFoundFault' })

export type TagNotFoundFault = Static<typeof TagNotFoundFaultSchema>

export const RevokeCacheSecurityGroupIngressResultSchema = Type.Object(
  { CacheSecurityGroup: Type.Optional(CacheSecurityGroupSchema) },
  { ref: 'RevokeCacheSecurityGroupIngressResult' },
)

export type RevokeCacheSecurityGroupIngressResult = Static<
  typeof RevokeCacheSecurityGroupIngressResultSchema
>

export const AuthorizationNotFoundFaultSchema = Type.Any({ ref: 'AuthorizationNotFoundFault' })

export type AuthorizationNotFoundFault = Static<typeof AuthorizationNotFoundFaultSchema>

export const StartMigrationResponseSchema = Type.Object(
  { ReplicationGroup: Type.Optional(ReplicationGroupSchema) },
  { ref: 'StartMigrationResponse' },
)

export type StartMigrationResponse = Static<typeof StartMigrationResponseSchema>

export const CustomerNodeEndpointSchema = Type.Object(
  {
    Address: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The address of the node endpoint' })]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({ description: 'The port of the node endpoint' }),
      ]),
    ),
  },
  { ref: 'CustomerNodeEndpoint', description: 'The endpoint from which data should be migrated.' },
)

export type CustomerNodeEndpoint = Static<typeof CustomerNodeEndpointSchema>

export const ReplicationGroupAlreadyUnderMigrationFaultSchema = Type.Any({
  ref: 'ReplicationGroupAlreadyUnderMigrationFault',
})

export type ReplicationGroupAlreadyUnderMigrationFault = Static<
  typeof ReplicationGroupAlreadyUnderMigrationFaultSchema
>

export const TestFailoverResultSchema = Type.Object(
  { ReplicationGroup: Type.Optional(ReplicationGroupSchema) },
  { ref: 'TestFailoverResult' },
)

export type TestFailoverResult = Static<typeof TestFailoverResultSchema>

export const APICallRateForCustomerExceededFaultSchema = Type.Any({
  ref: 'APICallRateForCustomerExceededFault',
})

export type APICallRateForCustomerExceededFault = Static<
  typeof APICallRateForCustomerExceededFaultSchema
>

export const NodeGroupNotFoundFaultSchema = Type.Any({ ref: 'NodeGroupNotFoundFault' })

export type NodeGroupNotFoundFault = Static<typeof NodeGroupNotFoundFaultSchema>

export const TestFailoverNotAvailableFaultSchema = Type.Any({
  ref: 'TestFailoverNotAvailableFault',
})

export type TestFailoverNotAvailableFault = Static<typeof TestFailoverNotAvailableFaultSchema>

export const AZModeSchema = Type.Union([Type.Literal('single-az'), Type.Literal('cross-az')], {
  ref: 'AZMode',
})

export type AZMode = Static<typeof AZModeSchema>

export const AccessStringSchema = Type.String({ ref: 'AccessString', pattern: '.*\\S.*' })

export type AccessString = Static<typeof AccessStringSchema>

export const AddTagsToResourceMessageSchema = Type.Object(
  {
    ResourceName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the resource to which the tags are to be added, for example <code>arn:aws:elasticache:us-west-2:0123456789:cluster:myCluster</code> or <code>arn:aws:elasticache:us-west-2:0123456789:snapshot:mySnapshot</code>. ElastiCache resources are <i>cluster</i> and <i>snapshot</i>.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Service Namespaces</a>.</p>',
      }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          'A list of tags to be added to this resource. A tag is a key-value pair. A tag key must be accompanied by a tag value, although null is accepted.',
      }),
    ]),
  },
  {
    ref: 'AddTagsToResourceMessage',
    description: 'Represents the input of an AddTagsToResource operation.',
  },
)

export type AddTagsToResourceMessage = Static<typeof AddTagsToResourceMessageSchema>

export const AuthTokenUpdateStrategyTypeSchema = Type.Union(
  [Type.Literal('SET'), Type.Literal('ROTATE'), Type.Literal('DELETE')],
  { ref: 'AuthTokenUpdateStrategyType' },
)

export type AuthTokenUpdateStrategyType = Static<typeof AuthTokenUpdateStrategyTypeSchema>

export const AuthenticationModeSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        InputAuthenticationTypeSchema,
        Type.Any({
          description:
            'Specifies the authentication type. Possible options are IAM authentication, password and no password.',
        }),
      ]),
    ),
    Passwords: Type.Optional(
      Type.Intersect([
        PasswordListInputSchema,
        Type.Any({
          description:
            'Specifies the passwords to use for authentication if <code>Type</code> is set to <code>password</code>.',
        }),
      ]),
    ),
  },
  { ref: 'AuthenticationMode', description: 'Specifies the authentication mode to use.' },
)

export type AuthenticationMode = Static<typeof AuthenticationModeSchema>

export const AuthorizeCacheSecurityGroupIngressMessageSchema = Type.Object(
  {
    CacheSecurityGroupName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The cache security group that allows network ingress.' }),
    ]),
    EC2SecurityGroupName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon EC2 security group to be authorized for ingress to the cache security group.',
      }),
    ]),
    EC2SecurityGroupOwnerId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon account number of the Amazon EC2 security group owner. Note that this is not the same thing as an Amazon access key ID - you must provide a valid Amazon account number for this parameter.',
      }),
    ]),
  },
  {
    ref: 'AuthorizeCacheSecurityGroupIngressMessage',
    description: 'Represents the input of an AuthorizeCacheSecurityGroupIngress operation.',
  },
)

export type AuthorizeCacheSecurityGroupIngressMessage = Static<
  typeof AuthorizeCacheSecurityGroupIngressMessageSchema
>

export const ReplicationGroupIdListSchema = Type.Array(StringSchema, {
  ref: 'ReplicationGroupIdList',
  maxItems: 20,
})

export type ReplicationGroupIdList = Static<typeof ReplicationGroupIdListSchema>

export const CacheClusterIdListSchema = Type.Array(StringSchema, {
  ref: 'CacheClusterIdList',
  maxItems: 20,
})

export type CacheClusterIdList = Static<typeof CacheClusterIdListSchema>

export const BatchApplyUpdateActionMessageSchema = Type.Object(
  {
    ReplicationGroupIds: Type.Optional(
      Type.Intersect([
        ReplicationGroupIdListSchema,
        Type.Any({ description: 'The replication group IDs' }),
      ]),
    ),
    CacheClusterIds: Type.Optional(
      Type.Intersect([
        CacheClusterIdListSchema,
        Type.Any({ description: 'The cache cluster IDs' }),
      ]),
    ),
    ServiceUpdateName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique ID of the service update' }),
    ]),
  },
  { ref: 'BatchApplyUpdateActionMessage' },
)

export type BatchApplyUpdateActionMessage = Static<typeof BatchApplyUpdateActionMessageSchema>

export const BatchStopUpdateActionMessageSchema = Type.Object(
  {
    ReplicationGroupIds: Type.Optional(
      Type.Intersect([
        ReplicationGroupIdListSchema,
        Type.Any({ description: 'The replication group IDs' }),
      ]),
    ),
    CacheClusterIds: Type.Optional(
      Type.Intersect([
        CacheClusterIdListSchema,
        Type.Any({ description: 'The cache cluster IDs' }),
      ]),
    ),
    ServiceUpdateName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique ID of the service update' }),
    ]),
  },
  { ref: 'BatchStopUpdateActionMessage' },
)

export type BatchStopUpdateActionMessage = Static<typeof BatchStopUpdateActionMessageSchema>

export const CacheSecurityGroupNameListSchema = Type.Array(
  Type.Intersect([StringSchema, Type.Any()]),
  { ref: 'CacheSecurityGroupNameList' },
)

export type CacheSecurityGroupNameList = Static<typeof CacheSecurityGroupNameListSchema>

export const CompleteMigrationMessageSchema = Type.Object(
  {
    ReplicationGroupId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the replication group to which data is being migrated.' }),
    ]),
    Force: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Forces the migration to stop without ensuring that data is in sync. It is recommended to use this option only to abort the migration and not recommended when application wants to continue migration to ElastiCache.',
        }),
      ]),
    ),
  },
  { ref: 'CompleteMigrationMessage' },
)

export type CompleteMigrationMessage = Static<typeof CompleteMigrationMessageSchema>

export const CopySnapshotMessageSchema = Type.Object(
  {
    SourceSnapshotName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of an existing snapshot from which to make a copy.' }),
    ]),
    TargetSnapshotName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'A name for the snapshot copy. ElastiCache does not permit overwriting a snapshot, therefore this name must be unique within its context - ElastiCache or an Amazon S3 bucket if exporting.',
      }),
    ]),
    TargetBucket: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The Amazon S3 bucket to which the snapshot is exported. This parameter is used only when exporting a snapshot for external access.</p> <p>When using this parameter to export a snapshot, be sure Amazon ElastiCache has the needed permissions to this S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/backups-exporting.html#backups-exporting-grant-access">Step 2: Grant ElastiCache Access to Your Amazon S3 Bucket</a> in the <i>Amazon ElastiCache User Guide</i>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/backups-exporting.html">Exporting a Snapshot</a> in the <i>Amazon ElastiCache User Guide</i>.</p>',
        }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the KMS key used to encrypt the target snapshot.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of tags to be added to this resource. A tag is a key-value pair. A tag key must be accompanied by a tag value, although null is accepted.',
        }),
      ]),
    ),
  },
  {
    ref: 'CopySnapshotMessage',
    description: 'Represents the input of a <code>CopySnapshotMessage</code> operation.',
  },
)

export type CopySnapshotMessage = Static<typeof CopySnapshotMessageSchema>

export const SecurityGroupIdsListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'SecurityGroupIdsList',
})

export type SecurityGroupIdsList = Static<typeof SecurityGroupIdsListSchema>

export const SnapshotArnsListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'SnapshotArnsList',
})

export type SnapshotArnsList = Static<typeof SnapshotArnsListSchema>

export const OutpostModeSchema = Type.Union(
  [Type.Literal('single-outpost'), Type.Literal('cross-outpost')],
  { ref: 'OutpostMode' },
)

export type OutpostMode = Static<typeof OutpostModeSchema>

export const LogDeliveryConfigurationRequestListSchema = Type.Array(
  Type.Intersect([LogDeliveryConfigurationRequestSchema, Type.Any()]),
  { ref: 'LogDeliveryConfigurationRequestList' },
)

export type LogDeliveryConfigurationRequestList = Static<
  typeof LogDeliveryConfigurationRequestListSchema
>

export const CreateCacheClusterMessageSchema = Type.Object(
  {
    CacheClusterId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The node group (shard) identifier. This parameter is stored as a lowercase string.</p> <p> <b>Constraints:</b> </p> <ul> <li> <p>A name must contain from 1 to 50 alphanumeric characters or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>A name cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
      }),
    ]),
    ReplicationGroupId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The ID of the replication group to which this cluster should belong. If this parameter is specified, the cluster is added to the specified replication group as a read replica; otherwise, the cluster is a standalone primary that is not part of any replication group.</p> <p>If the specified replication group is Multi-AZ enabled and the Availability Zone is not specified, the cluster is created in Availability Zones that provide the best spread of read replicas across Availability Zones.</p> <note> <p>This parameter is only valid if the <code>Engine</code> parameter is <code>redis</code>.</p> </note>',
        }),
      ]),
    ),
    AZMode: Type.Optional(
      Type.Intersect([
        AZModeSchema,
        Type.Any({
          description:
            "<p>Specifies whether the nodes in this Memcached cluster are created in a single Availability Zone or created across multiple Availability Zones in the cluster's region.</p> <p>This parameter is only supported for Memcached clusters.</p> <p>If the <code>AZMode</code> and <code>PreferredAvailabilityZones</code> are not specified, ElastiCache assumes <code>single-az</code> mode.</p>",
        }),
      ]),
    ),
    PreferredAvailabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The EC2 Availability Zone in which the cluster is created.</p> <p>All nodes belonging to this cluster are placed in the preferred Availability Zone. If you want to create your nodes across multiple Availability Zones, use <code>PreferredAvailabilityZones</code>.</p> <p>Default: System chosen Availability Zone.</p>',
        }),
      ]),
    ),
    PreferredAvailabilityZones: Type.Optional(
      Type.Intersect([
        PreferredAvailabilityZoneListSchema,
        Type.Any({
          description:
            '<p>A list of the Availability Zones in which cache nodes are created. The order of the zones in the list is not important.</p> <p>This option is only supported on Memcached.</p> <note> <p>If you are creating your cluster in an Amazon VPC (recommended) you can only locate nodes in Availability Zones that are associated with the subnets in the selected subnet group.</p> <p>The number of Availability Zones listed must equal the value of <code>NumCacheNodes</code>.</p> </note> <p>If you want all the nodes in the same Availability Zone, use <code>PreferredAvailabilityZone</code> instead, or repeat the Availability Zone multiple times in the list.</p> <p>Default: System chosen Availability Zones.</p>',
        }),
      ]),
    ),
    NumCacheNodes: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The initial number of cache nodes that the cluster has.</p> <p>For clusters running Redis, this value must be 1. For clusters running Memcached, this value must be between 1 and 40.</p> <p>If you need more than 40 nodes for your Memcached cluster, please fill out the ElastiCache Limit Increase Request form at <a href="http://aws.amazon.com/contact-us/elasticache-node-limit-request/">http://aws.amazon.com/contact-us/elasticache-node-limit-request/</a>.</p>',
        }),
      ]),
    ),
    CacheNodeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The compute and memory capacity of the nodes in the node group (shard).</p> <p>The following node types are supported by ElastiCache. Generally speaking, the current generation types provide more memory and computational power at lower cost when compared to their equivalent previous generation counterparts.</p> <ul> <li> <p>General purpose:</p> <ul> <li> <p>Current generation: </p> <p> <b>M6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward): <code>cache.m6g.large</code>, <code>cache.m6g.xlarge</code>, <code>cache.m6g.2xlarge</code>, <code>cache.m6g.4xlarge</code>, <code>cache.m6g.8xlarge</code>, <code>cache.m6g.12xlarge</code>, <code>cache.m6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>M5 node types:</b> <code>cache.m5.large</code>, <code>cache.m5.xlarge</code>, <code>cache.m5.2xlarge</code>, <code>cache.m5.4xlarge</code>, <code>cache.m5.12xlarge</code>, <code>cache.m5.24xlarge</code> </p> <p> <b>M4 node types:</b> <code>cache.m4.large</code>, <code>cache.m4.xlarge</code>, <code>cache.m4.2xlarge</code>, <code>cache.m4.4xlarge</code>, <code>cache.m4.10xlarge</code> </p> <p> <b>T4g node types</b> (available only for Redis engine version 5.0.6 onward and Memcached engine version 1.5.16 onward): <code>cache.t4g.micro</code>, <code>cache.t4g.small</code>, <code>cache.t4g.medium</code> </p> <p> <b>T3 node types:</b> <code>cache.t3.micro</code>, <code>cache.t3.small</code>, <code>cache.t3.medium</code> </p> <p> <b>T2 node types:</b> <code>cache.t2.micro</code>, <code>cache.t2.small</code>, <code>cache.t2.medium</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>T1 node types:</b> <code>cache.t1.micro</code> </p> <p> <b>M1 node types:</b> <code>cache.m1.small</code>, <code>cache.m1.medium</code>, <code>cache.m1.large</code>, <code>cache.m1.xlarge</code> </p> <p> <b>M3 node types:</b> <code>cache.m3.medium</code>, <code>cache.m3.large</code>, <code>cache.m3.xlarge</code>, <code>cache.m3.2xlarge</code> </p> </li> </ul> </li> <li> <p>Compute optimized:</p> <ul> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>C1 node types:</b> <code>cache.c1.xlarge</code> </p> </li> </ul> </li> <li> <p>Memory optimized:</p> <ul> <li> <p>Current generation: </p> <p> <b>R6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward).</p> <p> <code>cache.r6g.large</code>, <code>cache.r6g.xlarge</code>, <code>cache.r6g.2xlarge</code>, <code>cache.r6g.4xlarge</code>, <code>cache.r6g.8xlarge</code>, <code>cache.r6g.12xlarge</code>, <code>cache.r6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>R5 node types:</b> <code>cache.r5.large</code>, <code>cache.r5.xlarge</code>, <code>cache.r5.2xlarge</code>, <code>cache.r5.4xlarge</code>, <code>cache.r5.12xlarge</code>, <code>cache.r5.24xlarge</code> </p> <p> <b>R4 node types:</b> <code>cache.r4.large</code>, <code>cache.r4.xlarge</code>, <code>cache.r4.2xlarge</code>, <code>cache.r4.4xlarge</code>, <code>cache.r4.8xlarge</code>, <code>cache.r4.16xlarge</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>M2 node types:</b> <code>cache.m2.xlarge</code>, <code>cache.m2.2xlarge</code>, <code>cache.m2.4xlarge</code> </p> <p> <b>R3 node types:</b> <code>cache.r3.large</code>, <code>cache.r3.xlarge</code>, <code>cache.r3.2xlarge</code>, <code>cache.r3.4xlarge</code>, <code>cache.r3.8xlarge</code> </p> </li> </ul> </li> </ul> <p> <b>Additional node type info</b> </p> <ul> <li> <p>All current generation instance types are created in Amazon VPC by default.</p> </li> <li> <p>Redis append-only files (AOF) are not supported for T1 or T2 instances.</p> </li> <li> <p>Redis Multi-AZ with automatic failover is not supported on T1 instances.</p> </li> <li> <p>Redis configuration variables <code>appendonly</code> and <code>appendfsync</code> are not supported on Redis version 2.8.22 and later.</p> </li> </ul>',
        }),
      ]),
    ),
    Engine: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the cache engine to be used for this cluster.</p> <p>Valid values for this parameter are: <code>memcached</code> | <code>redis</code> </p>',
        }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The version number of the cache engine to be used for this cluster. To view the supported cache engine versions, use the DescribeCacheEngineVersions operation.</p> <p> <b>Important:</b> You can upgrade to a newer engine version (see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/SelectEngine.html#VersionManagement">Selecting a Cache Engine and Version</a>), but you cannot downgrade to an earlier engine version. If you want to use an earlier engine version, you must delete the existing cluster or replication group and create it anew with the earlier engine version. </p>',
        }),
      ]),
    ),
    CacheParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The name of the parameter group to associate with this cluster. If this argument is omitted, the default parameter group for the specified engine is used. You cannot use any parameter group which has <code>cluster-enabled='yes'</code> when creating a cluster.",
        }),
      ]),
    ),
    CacheSubnetGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the subnet group to be used for the cluster.</p> <p>Use this parameter only when you are creating a cluster in an Amazon Virtual Private Cloud (Amazon VPC).</p> <important> <p>If you\'re going to launch your cluster in an Amazon VPC, you need to create a subnet group before you start creating a cluster. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/SubnetGroups.html">Subnets and Subnet Groups</a>.</p> </important>',
        }),
      ]),
    ),
    CacheSecurityGroupNames: Type.Optional(
      Type.Intersect([
        CacheSecurityGroupNameListSchema,
        Type.Any({
          description:
            '<p>A list of security group names to associate with this cluster.</p> <p>Use this parameter only when you are creating a cluster outside of an Amazon Virtual Private Cloud (Amazon VPC).</p>',
        }),
      ]),
    ),
    SecurityGroupIds: Type.Optional(
      Type.Intersect([
        SecurityGroupIdsListSchema,
        Type.Any({
          description:
            '<p>One or more VPC security groups associated with the cluster.</p> <p>Use this parameter only when you are creating a cluster in an Amazon Virtual Private Cloud (Amazon VPC).</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'A list of tags to be added to this resource.' }),
      ]),
    ),
    SnapshotArns: Type.Optional(
      Type.Intersect([
        SnapshotArnsListSchema,
        Type.Any({
          description:
            '<p>A single-element string list containing an Amazon Resource Name (ARN) that uniquely identifies a Redis RDB snapshot file stored in Amazon S3. The snapshot file is used to populate the node group (shard). The Amazon S3 object name in the ARN cannot contain any commas.</p> <note> <p>This parameter is only valid if the <code>Engine</code> parameter is <code>redis</code>.</p> </note> <p>Example of an Amazon S3 ARN: <code>arn:aws:s3:::my_bucket/snapshot1.rdb</code> </p>',
        }),
      ]),
    ),
    SnapshotName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of a Redis snapshot from which to restore data into the new node group (shard). The snapshot status changes to <code>restoring</code> while the new node group (shard) is being created.</p> <note> <p>This parameter is only valid if the <code>Engine</code> parameter is <code>redis</code>.</p> </note>',
        }),
      ]),
    ),
    PreferredMaintenanceWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the weekly time range during which maintenance on the cluster is performed. It is specified as a range in the format ddd:hh24:mi-ddd:hh24:mi (24H Clock UTC). The minimum maintenance window is a 60 minute period. ',
        }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description: 'The port number on which each of the cache nodes accepts connections.',
        }),
      ]),
    ),
    NotificationTopicArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the Amazon Simple Notification Service (SNS) topic to which notifications are sent.</p> <note> <p>The Amazon SNS topic owner must be the same as the cluster owner.</p> </note>',
        }),
      ]),
    ),
    AutoMinorVersionUpgrade: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            ' If you are running Redis engine version 6.0 or later, set this parameter to yes if you want to opt-in to the next auto minor version upgrade campaign. This parameter is disabled for previous versions.  ',
        }),
      ]),
    ),
    SnapshotRetentionLimit: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The number of days for which ElastiCache retains automatic snapshots before deleting them. For example, if you set <code>SnapshotRetentionLimit</code> to 5, a snapshot taken today is retained for 5 days before being deleted.</p> <note> <p>This parameter is only valid if the <code>Engine</code> parameter is <code>redis</code>.</p> </note> <p>Default: 0 (i.e., automatic backups are disabled for this cache cluster).</p>',
        }),
      ]),
    ),
    SnapshotWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The daily time range (in UTC) during which ElastiCache begins taking a daily snapshot of your node group (shard).</p> <p>Example: <code>05:00-09:00</code> </p> <p>If you do not specify this parameter, ElastiCache automatically chooses an appropriate time range.</p> <note> <p>This parameter is only valid if the <code>Engine</code> parameter is <code>redis</code>.</p> </note>',
        }),
      ]),
    ),
    AuthToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p> <b>Reserved parameter.</b> The password used to access a password protected server.</p> <p>Password constraints:</p> <ul> <li> <p>Must be only printable ASCII characters.</p> </li> <li> <p>Must be at least 16 characters and no more than 128 characters in length.</p> </li> <li> <p>The only permitted printable special characters are !, &amp;, #, $, ^, &lt;, &gt;, and -. Other printable special characters cannot be used in the AUTH token.</p> </li> </ul> <p>For more information, see <a href="http://redis.io/commands/AUTH">AUTH password</a> at http://redis.io/commands/AUTH.</p>',
        }),
      ]),
    ),
    OutpostMode: Type.Optional(
      Type.Intersect([
        OutpostModeSchema,
        Type.Any({
          description:
            'Specifies whether the nodes in the cluster are created in a single outpost or across multiple outposts.',
        }),
      ]),
    ),
    PreferredOutpostArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The outpost ARN in which the cache cluster is created.' }),
      ]),
    ),
    PreferredOutpostArns: Type.Optional(
      Type.Intersect([
        PreferredOutpostArnListSchema,
        Type.Any({ description: 'The outpost ARNs in which the cache cluster is created.' }),
      ]),
    ),
    LogDeliveryConfigurations: Type.Optional(
      Type.Intersect([
        LogDeliveryConfigurationRequestListSchema,
        Type.Any({ description: 'Specifies the destination, format and type of the logs. ' }),
      ]),
    ),
    TransitEncryptionEnabled: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({ description: 'A flag that enables in-transit encryption when set to true.' }),
      ]),
    ),
    NetworkType: Type.Optional(
      Type.Intersect([
        NetworkTypeSchema,
        Type.Any({
          description:
            'Must be either <code>ipv4</code> | <code>ipv6</code> | <code>dual_stack</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>. ',
        }),
      ]),
    ),
    IpDiscovery: Type.Optional(
      Type.Intersect([
        IpDiscoverySchema,
        Type.Any({
          description:
            'The network type you choose when modifying a cluster, either <code>ipv4</code> | <code>ipv6</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateCacheClusterMessage',
    description: 'Represents the input of a CreateCacheCluster operation.',
  },
)

export type CreateCacheClusterMessage = Static<typeof CreateCacheClusterMessageSchema>

export const CreateCacheParameterGroupMessageSchema = Type.Object(
  {
    CacheParameterGroupName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A user-specified name for the cache parameter group.' }),
    ]),
    CacheParameterGroupFamily: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of the cache parameter group family that the cache parameter group can be used with.</p> <p>Valid values are: <code>memcached1.4</code> | <code>memcached1.5</code> | <code>memcached1.6</code> | <code>redis2.6</code> | <code>redis2.8</code> | <code>redis3.2</code> | <code>redis4.0</code> | <code>redis5.0</code> | <code>redis6.x</code> | <code>redis7</code> </p>',
      }),
    ]),
    Description: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A user-specified description for the cache parameter group.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of tags to be added to this resource. A tag is a key-value pair. A tag key must be accompanied by a tag value, although null is accepted.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateCacheParameterGroupMessage',
    description: 'Represents the input of a <code>CreateCacheParameterGroup</code> operation.',
  },
)

export type CreateCacheParameterGroupMessage = Static<typeof CreateCacheParameterGroupMessageSchema>

export const CreateCacheSecurityGroupMessageSchema = Type.Object(
  {
    CacheSecurityGroupName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>A name for the cache security group. This value is stored as a lowercase string.</p> <p>Constraints: Must contain no more than 255 alphanumeric characters. Cannot be the word "Default".</p> <p>Example: <code>mysecuritygroup</code> </p>',
      }),
    ]),
    Description: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A description for the cache security group.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of tags to be added to this resource. A tag is a key-value pair. A tag key must be accompanied by a tag value, although null is accepted.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateCacheSecurityGroupMessage',
    description: 'Represents the input of a <code>CreateCacheSecurityGroup</code> operation.',
  },
)

export type CreateCacheSecurityGroupMessage = Static<typeof CreateCacheSecurityGroupMessageSchema>

export const SubnetIdentifierListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'SubnetIdentifierList',
})

export type SubnetIdentifierList = Static<typeof SubnetIdentifierListSchema>

export const CreateCacheSubnetGroupMessageSchema = Type.Object(
  {
    CacheSubnetGroupName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>A name for the cache subnet group. This value is stored as a lowercase string.</p> <p>Constraints: Must contain no more than 255 alphanumeric characters or hyphens.</p> <p>Example: <code>mysubnetgroup</code> </p>',
      }),
    ]),
    CacheSubnetGroupDescription: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A description for the cache subnet group.' }),
    ]),
    SubnetIds: Type.Intersect([
      SubnetIdentifierListSchema,
      Type.Any({ description: 'A list of VPC subnet IDs for the cache subnet group.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of tags to be added to this resource. A tag is a key-value pair. A tag key must be accompanied by a tag value, although null is accepted.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateCacheSubnetGroupMessage',
    description: 'Represents the input of a <code>CreateCacheSubnetGroup</code> operation.',
  },
)

export type CreateCacheSubnetGroupMessage = Static<typeof CreateCacheSubnetGroupMessageSchema>

export const CreateGlobalReplicationGroupMessageSchema = Type.Object(
  {
    GlobalReplicationGroupIdSuffix: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The suffix name of a Global datastore. Amazon ElastiCache automatically applies a prefix to the Global datastore ID when it is created. Each Amazon Region has its own prefix. For instance, a Global datastore ID created in the US-West-1 region will begin with "dsdfu" along with the suffix name you provide. The suffix, combined with the auto-generated prefix, guarantees uniqueness of the Global datastore name across multiple regions. </p> <p>For a full list of Amazon Regions and their respective Global datastore iD prefixes, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Redis-Global-Datastores-CLI.html">Using the Amazon CLI with Global datastores </a>.</p>',
      }),
    ]),
    GlobalReplicationGroupDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Provides details of the Global datastore' }),
      ]),
    ),
    PrimaryReplicationGroupId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the primary cluster that accepts writes and will replicate updates to the secondary cluster.',
      }),
    ]),
  },
  { ref: 'CreateGlobalReplicationGroupMessage' },
)

export type CreateGlobalReplicationGroupMessage = Static<
  typeof CreateGlobalReplicationGroupMessageSchema
>

export const NodeGroupConfigurationListSchema = Type.Array(
  Type.Intersect([NodeGroupConfigurationSchema, Type.Any()]),
  { ref: 'NodeGroupConfigurationList' },
)

export type NodeGroupConfigurationList = Static<typeof NodeGroupConfigurationListSchema>

export const UserGroupIdListInputSchema = Type.Array(UserGroupIdSchema, {
  ref: 'UserGroupIdListInput',
  minItems: 1,
})

export type UserGroupIdListInput = Static<typeof UserGroupIdListInputSchema>

export const CreateReplicationGroupMessageSchema = Type.Object(
  {
    ReplicationGroupId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The replication group identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>A name must contain from 1 to 40 alphanumeric characters or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>A name cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
      }),
    ]),
    ReplicationGroupDescription: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A user-created description for the replication group.' }),
    ]),
    GlobalReplicationGroupId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the Global datastore' })]),
    ),
    PrimaryClusterId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The identifier of the cluster that serves as the primary for this replication group. This cluster must already exist and have a status of <code>available</code>.</p> <p>This parameter is not required if <code>NumCacheClusters</code>, <code>NumNodeGroups</code>, or <code>ReplicasPerNodeGroup</code> is specified.</p>',
        }),
      ]),
    ),
    AutomaticFailoverEnabled: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>Specifies whether a read-only replica is automatically promoted to read/write primary if the existing primary fails.</p> <p> <code>AutomaticFailoverEnabled</code> must be enabled for Redis (cluster mode enabled) replication groups.</p> <p>Default: false</p>',
        }),
      ]),
    ),
    MultiAZEnabled: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'A flag indicating if you have Multi-AZ enabled to enhance fault tolerance. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/AutoFailover.html">Minimizing Downtime: Multi-AZ</a>.',
        }),
      ]),
    ),
    NumCacheClusters: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The number of clusters this replication group initially has.</p> <p>This parameter is not used if there is more than one node group (shard). You should use <code>ReplicasPerNodeGroup</code> instead.</p> <p>If <code>AutomaticFailoverEnabled</code> is <code>true</code>, the value of this parameter must be at least 2. If <code>AutomaticFailoverEnabled</code> is <code>false</code> you can omit this parameter (it will default to 1), or you can explicitly set it to a value between 2 and 6.</p> <p>The maximum permitted value for <code>NumCacheClusters</code> is 6 (1 primary plus 5 replicas).</p>',
        }),
      ]),
    ),
    PreferredCacheClusterAZs: Type.Optional(
      Type.Intersect([
        AvailabilityZonesListSchema,
        Type.Any({
          description:
            "<p>A list of EC2 Availability Zones in which the replication group's clusters are created. The order of the Availability Zones in the list is the order in which clusters are allocated. The primary cluster is created in the first AZ in the list.</p> <p>This parameter is not used if there is more than one node group (shard). You should use <code>NodeGroupConfiguration</code> instead.</p> <note> <p>If you are creating your replication group in an Amazon VPC (recommended), you can only locate clusters in Availability Zones associated with the subnets in the selected subnet group.</p> <p>The number of Availability Zones listed must equal the value of <code>NumCacheClusters</code>.</p> </note> <p>Default: system chosen Availability Zones.</p>",
        }),
      ]),
    ),
    NumNodeGroups: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>An optional parameter that specifies the number of node groups (shards) for this Redis (cluster mode enabled) replication group. For Redis (cluster mode disabled) either omit this parameter or set it to 1.</p> <p>Default: 1</p>',
        }),
      ]),
    ),
    ReplicasPerNodeGroup: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'An optional parameter that specifies the number of replica nodes in each node group (shard). Valid values are 0 to 5.',
        }),
      ]),
    ),
    NodeGroupConfiguration: Type.Optional(
      Type.Intersect([
        NodeGroupConfigurationListSchema,
        Type.Any({
          description:
            "<p>A list of node group (shard) configuration options. Each node group (shard) configuration has the following members: <code>PrimaryAvailabilityZone</code>, <code>ReplicaAvailabilityZones</code>, <code>ReplicaCount</code>, and <code>Slots</code>.</p> <p>If you're creating a Redis (cluster mode disabled) or a Redis (cluster mode enabled) replication group, you can use this parameter to individually configure each node group (shard), or you can omit this parameter. However, it is required when seeding a Redis (cluster mode enabled) cluster from a S3 rdb file. You must configure each node group (shard) using this parameter because you must specify the slots for each node group.</p>",
        }),
      ]),
    ),
    CacheNodeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The compute and memory capacity of the nodes in the node group (shard).</p> <p>The following node types are supported by ElastiCache. Generally speaking, the current generation types provide more memory and computational power at lower cost when compared to their equivalent previous generation counterparts.</p> <ul> <li> <p>General purpose:</p> <ul> <li> <p>Current generation: </p> <p> <b>M6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward): <code>cache.m6g.large</code>, <code>cache.m6g.xlarge</code>, <code>cache.m6g.2xlarge</code>, <code>cache.m6g.4xlarge</code>, <code>cache.m6g.8xlarge</code>, <code>cache.m6g.12xlarge</code>, <code>cache.m6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>M5 node types:</b> <code>cache.m5.large</code>, <code>cache.m5.xlarge</code>, <code>cache.m5.2xlarge</code>, <code>cache.m5.4xlarge</code>, <code>cache.m5.12xlarge</code>, <code>cache.m5.24xlarge</code> </p> <p> <b>M4 node types:</b> <code>cache.m4.large</code>, <code>cache.m4.xlarge</code>, <code>cache.m4.2xlarge</code>, <code>cache.m4.4xlarge</code>, <code>cache.m4.10xlarge</code> </p> <p> <b>T4g node types</b> (available only for Redis engine version 5.0.6 onward and Memcached engine version 1.5.16 onward): <code>cache.t4g.micro</code>, <code>cache.t4g.small</code>, <code>cache.t4g.medium</code> </p> <p> <b>T3 node types:</b> <code>cache.t3.micro</code>, <code>cache.t3.small</code>, <code>cache.t3.medium</code> </p> <p> <b>T2 node types:</b> <code>cache.t2.micro</code>, <code>cache.t2.small</code>, <code>cache.t2.medium</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>T1 node types:</b> <code>cache.t1.micro</code> </p> <p> <b>M1 node types:</b> <code>cache.m1.small</code>, <code>cache.m1.medium</code>, <code>cache.m1.large</code>, <code>cache.m1.xlarge</code> </p> <p> <b>M3 node types:</b> <code>cache.m3.medium</code>, <code>cache.m3.large</code>, <code>cache.m3.xlarge</code>, <code>cache.m3.2xlarge</code> </p> </li> </ul> </li> <li> <p>Compute optimized:</p> <ul> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>C1 node types:</b> <code>cache.c1.xlarge</code> </p> </li> </ul> </li> <li> <p>Memory optimized:</p> <ul> <li> <p>Current generation: </p> <p> <b>R6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward).</p> <p> <code>cache.r6g.large</code>, <code>cache.r6g.xlarge</code>, <code>cache.r6g.2xlarge</code>, <code>cache.r6g.4xlarge</code>, <code>cache.r6g.8xlarge</code>, <code>cache.r6g.12xlarge</code>, <code>cache.r6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>R5 node types:</b> <code>cache.r5.large</code>, <code>cache.r5.xlarge</code>, <code>cache.r5.2xlarge</code>, <code>cache.r5.4xlarge</code>, <code>cache.r5.12xlarge</code>, <code>cache.r5.24xlarge</code> </p> <p> <b>R4 node types:</b> <code>cache.r4.large</code>, <code>cache.r4.xlarge</code>, <code>cache.r4.2xlarge</code>, <code>cache.r4.4xlarge</code>, <code>cache.r4.8xlarge</code>, <code>cache.r4.16xlarge</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>M2 node types:</b> <code>cache.m2.xlarge</code>, <code>cache.m2.2xlarge</code>, <code>cache.m2.4xlarge</code> </p> <p> <b>R3 node types:</b> <code>cache.r3.large</code>, <code>cache.r3.xlarge</code>, <code>cache.r3.2xlarge</code>, <code>cache.r3.4xlarge</code>, <code>cache.r3.8xlarge</code> </p> </li> </ul> </li> </ul> <p> <b>Additional node type info</b> </p> <ul> <li> <p>All current generation instance types are created in Amazon VPC by default.</p> </li> <li> <p>Redis append-only files (AOF) are not supported for T1 or T2 instances.</p> </li> <li> <p>Redis Multi-AZ with automatic failover is not supported on T1 instances.</p> </li> <li> <p>Redis configuration variables <code>appendonly</code> and <code>appendfsync</code> are not supported on Redis version 2.8.22 and later.</p> </li> </ul>',
        }),
      ]),
    ),
    Engine: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the cache engine to be used for the clusters in this replication group. The value must be set to <code>Redis</code>.',
        }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The version number of the cache engine to be used for the clusters in this replication group. To view the supported cache engine versions, use the <code>DescribeCacheEngineVersions</code> operation.</p> <p> <b>Important:</b> You can upgrade to a newer engine version (see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/SelectEngine.html#VersionManagement">Selecting a Cache Engine and Version</a>) in the <i>ElastiCache User Guide</i>, but you cannot downgrade to an earlier engine version. If you want to use an earlier engine version, you must delete the existing cluster or replication group and create it anew with the earlier engine version. </p>',
        }),
      ]),
    ),
    CacheParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the parameter group to associate with this replication group. If this argument is omitted, the default cache parameter group for the specified engine is used.</p> <p>If you are running Redis version 3.2.4 or later, only one node group (shard), and want to use a default parameter group, we recommend that you specify the parameter group by name. </p> <ul> <li> <p>To create a Redis (cluster mode disabled) replication group, use <code>CacheParameterGroupName=default.redis3.2</code>.</p> </li> <li> <p>To create a Redis (cluster mode enabled) replication group, use <code>CacheParameterGroupName=default.redis3.2.cluster.on</code>.</p> </li> </ul>',
        }),
      ]),
    ),
    CacheSubnetGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the cache subnet group to be used for the replication group.</p> <important> <p>If you\'re going to launch your cluster in an Amazon VPC, you need to create a subnet group before you start creating a cluster. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/SubnetGroups.html">Subnets and Subnet Groups</a>.</p> </important>',
        }),
      ]),
    ),
    CacheSecurityGroupNames: Type.Optional(
      Type.Intersect([
        CacheSecurityGroupNameListSchema,
        Type.Any({
          description:
            'A list of cache security group names to associate with this replication group.',
        }),
      ]),
    ),
    SecurityGroupIds: Type.Optional(
      Type.Intersect([
        SecurityGroupIdsListSchema,
        Type.Any({
          description:
            '<p>One or more Amazon VPC security groups associated with this replication group.</p> <p>Use this parameter only when you are creating a replication group in an Amazon Virtual Private Cloud (Amazon VPC).</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of tags to be added to this resource. Tags are comma-separated key,value pairs (e.g. Key=<code>myKey</code>, Value=<code>myKeyValue</code>. You can include multiple tags as shown following: Key=<code>myKey</code>, Value=<code>myKeyValue</code> Key=<code>mySecondKey</code>, Value=<code>mySecondKeyValue</code>. Tags on replication groups will be replicated to all nodes.',
        }),
      ]),
    ),
    SnapshotArns: Type.Optional(
      Type.Intersect([
        SnapshotArnsListSchema,
        Type.Any({
          description:
            '<p>A list of Amazon Resource Names (ARN) that uniquely identify the Redis RDB snapshot files stored in Amazon S3. The snapshot files are used to populate the new replication group. The Amazon S3 object name in the ARN cannot contain any commas. The new replication group will have the number of node groups (console: shards) specified by the parameter <i>NumNodeGroups</i> or the number of node groups configured by <i>NodeGroupConfiguration</i> regardless of the number of ARNs specified here.</p> <p>Example of an Amazon S3 ARN: <code>arn:aws:s3:::my_bucket/snapshot1.rdb</code> </p>',
        }),
      ]),
    ),
    SnapshotName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of a snapshot from which to restore data into the new replication group. The snapshot status changes to <code>restoring</code> while the new replication group is being created.',
        }),
      ]),
    ),
    PreferredMaintenanceWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies the weekly time range during which maintenance on the cluster is performed. It is specified as a range in the format ddd:hh24:mi-ddd:hh24:mi (24H Clock UTC). The minimum maintenance window is a 60 minute period. Valid values for <code>ddd</code> are:</p> <p>Specifies the weekly time range during which maintenance on the cluster is performed. It is specified as a range in the format ddd:hh24:mi-ddd:hh24:mi (24H Clock UTC). The minimum maintenance window is a 60 minute period.</p> <p>Valid values for <code>ddd</code> are:</p> <ul> <li> <p> <code>sun</code> </p> </li> <li> <p> <code>mon</code> </p> </li> <li> <p> <code>tue</code> </p> </li> <li> <p> <code>wed</code> </p> </li> <li> <p> <code>thu</code> </p> </li> <li> <p> <code>fri</code> </p> </li> <li> <p> <code>sat</code> </p> </li> </ul> <p>Example: <code>sun:23:00-mon:01:30</code> </p>',
        }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The port number on which each member of the replication group accepts connections.',
        }),
      ]),
    ),
    NotificationTopicArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the Amazon Simple Notification Service (SNS) topic to which notifications are sent.</p> <note> <p>The Amazon SNS topic owner must be the same as the cluster owner.</p> </note>',
        }),
      ]),
    ),
    AutoMinorVersionUpgrade: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            ' If you are running Redis engine version 6.0 or later, set this parameter to yes if you want to opt-in to the next auto minor version upgrade campaign. This parameter is disabled for previous versions.  ',
        }),
      ]),
    ),
    SnapshotRetentionLimit: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The number of days for which ElastiCache retains automatic snapshots before deleting them. For example, if you set <code>SnapshotRetentionLimit</code> to 5, a snapshot that was taken today is retained for 5 days before being deleted.</p> <p>Default: 0 (i.e., automatic backups are disabled for this cluster).</p>',
        }),
      ]),
    ),
    SnapshotWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The daily time range (in UTC) during which ElastiCache begins taking a daily snapshot of your node group (shard).</p> <p>Example: <code>05:00-09:00</code> </p> <p>If you do not specify this parameter, ElastiCache automatically chooses an appropriate time range.</p>',
        }),
      ]),
    ),
    AuthToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p> <b>Reserved parameter.</b> The password used to access a password protected server.</p> <p> <code>AuthToken</code> can be specified only on replication groups where <code>TransitEncryptionEnabled</code> is <code>true</code>.</p> <important> <p>For HIPAA compliance, you must specify <code>TransitEncryptionEnabled</code> as <code>true</code>, an <code>AuthToken</code>, and a <code>CacheSubnetGroup</code>.</p> </important> <p>Password constraints:</p> <ul> <li> <p>Must be only printable ASCII characters.</p> </li> <li> <p>Must be at least 16 characters and no more than 128 characters in length.</p> </li> <li> <p>The only permitted printable special characters are !, &amp;, #, $, ^, &lt;, &gt;, and -. Other printable special characters cannot be used in the AUTH token.</p> </li> </ul> <p>For more information, see <a href="http://redis.io/commands/AUTH">AUTH password</a> at http://redis.io/commands/AUTH.</p>',
        }),
      ]),
    ),
    TransitEncryptionEnabled: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>A flag that enables in-transit encryption when set to <code>true</code>.</p> <p>This parameter is valid only if the <code>Engine</code> parameter is <code>redis</code>, the <code>EngineVersion</code> parameter is <code>3.2.6</code>, <code>4.x</code> or later, and the cluster is being created in an Amazon VPC.</p> <p>If you enable in-transit encryption, you must also specify a value for <code>CacheSubnetGroup</code>.</p> <p> <b>Required:</b> Only available when creating a replication group in an Amazon VPC using redis version <code>3.2.6</code>, <code>4.x</code> or later.</p> <p>Default: <code>false</code> </p> <important> <p>For HIPAA compliance, you must specify <code>TransitEncryptionEnabled</code> as <code>true</code>, an <code>AuthToken</code>, and a <code>CacheSubnetGroup</code>.</p> </important>',
        }),
      ]),
    ),
    AtRestEncryptionEnabled: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>A flag that enables encryption at rest when set to <code>true</code>.</p> <p>You cannot modify the value of <code>AtRestEncryptionEnabled</code> after the replication group is created. To enable encryption at rest on a replication group you must set <code>AtRestEncryptionEnabled</code> to <code>true</code> when you create the replication group. </p> <p> <b>Required:</b> Only available when creating a replication group in an Amazon VPC using redis version <code>3.2.6</code>, <code>4.x</code> or later.</p> <p>Default: <code>false</code> </p>',
        }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the KMS key used to encrypt the disk in the cluster.' }),
      ]),
    ),
    UserGroupIds: Type.Optional(
      Type.Intersect([
        UserGroupIdListInputSchema,
        Type.Any({ description: 'The user group to associate with the replication group.' }),
      ]),
    ),
    LogDeliveryConfigurations: Type.Optional(
      Type.Intersect([
        LogDeliveryConfigurationRequestListSchema,
        Type.Any({ description: 'Specifies the destination, format and type of the logs.' }),
      ]),
    ),
    DataTieringEnabled: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Enables data tiering. Data tiering is only supported for replication groups using the r6gd node type. This parameter must be set to true when using r6gd nodes. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/data-tiering.html">Data tiering</a>.',
        }),
      ]),
    ),
    NetworkType: Type.Optional(
      Type.Intersect([
        NetworkTypeSchema,
        Type.Any({
          description:
            'Must be either <code>ipv4</code> | <code>ipv6</code> | <code>dual_stack</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
        }),
      ]),
    ),
    IpDiscovery: Type.Optional(
      Type.Intersect([
        IpDiscoverySchema,
        Type.Any({
          description:
            'The network type you choose when creating a replication group, either <code>ipv4</code> | <code>ipv6</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
        }),
      ]),
    ),
    TransitEncryptionMode: Type.Optional(
      Type.Intersect([
        TransitEncryptionModeSchema,
        Type.Any({
          description:
            '<p>A setting that allows you to migrate your clients to use in-transit encryption, with no downtime.</p> <p>When setting <code>TransitEncryptionEnabled</code> to <code>true</code>, you can set your <code>TransitEncryptionMode</code> to <code>preferred</code> in the same request, to allow both encrypted and unencrypted connections at the same time. Once you migrate all your Redis clients to use encrypted connections you can modify the value to <code>required</code> to allow encrypted connections only.</p> <p>Setting <code>TransitEncryptionMode</code> to <code>required</code> is a two-step process that requires you to first set the <code>TransitEncryptionMode</code> to <code>preferred</code>, after that you can set <code>TransitEncryptionMode</code> to <code>required</code>.</p> <p>This process will not trigger the replacement of the replication group.</p>',
        }),
      ]),
    ),
    ClusterMode: Type.Optional(
      Type.Intersect([
        ClusterModeSchema,
        Type.Any({
          description:
            'Enabled or Disabled. To modify cluster mode from Disabled to Enabled, you must first set the cluster mode to Compatible. Compatible mode allows your Redis clients to connect using both cluster mode enabled and cluster mode disabled. After you migrate all Redis clients to use cluster mode enabled, you can then complete cluster mode configuration and set the cluster mode to Enabled.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateReplicationGroupMessage',
    description: 'Represents the input of a <code>CreateReplicationGroup</code> operation.',
  },
)

export type CreateReplicationGroupMessage = Static<typeof CreateReplicationGroupMessageSchema>

export const CreateSnapshotMessageSchema = Type.Object(
  {
    ReplicationGroupId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The identifier of an existing replication group. The snapshot is created from this replication group.',
        }),
      ]),
    ),
    CacheClusterId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The identifier of an existing cluster. The snapshot is created from this cluster.',
        }),
      ]),
    ),
    SnapshotName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A name for the snapshot being created.' }),
    ]),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the KMS key used to encrypt the snapshot.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of tags to be added to this resource. A tag is a key-value pair. A tag key must be accompanied by a tag value, although null is accepted.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateSnapshotMessage',
    description: 'Represents the input of a <code>CreateSnapshot</code> operation.',
  },
)

export type CreateSnapshotMessage = Static<typeof CreateSnapshotMessageSchema>

export const UserIdListInputSchema = Type.Array(UserIdSchema, {
  ref: 'UserIdListInput',
  minItems: 1,
})

export type UserIdListInput = Static<typeof UserIdListInputSchema>

export const CreateUserGroupMessageSchema = Type.Object(
  {
    UserGroupId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the user group.' }),
    ]),
    Engine: Type.Intersect([
      EngineTypeSchema,
      Type.Any({ description: 'The current supported value is Redis. ' }),
    ]),
    UserIds: Type.Optional(
      Type.Intersect([
        UserIdListInputSchema,
        Type.Any({ description: 'The list of user IDs that belong to the user group.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of tags to be added to this resource. A tag is a key-value pair. A tag key must be accompanied by a tag value, although null is accepted.',
        }),
      ]),
    ),
  },
  { ref: 'CreateUserGroupMessage' },
)

export type CreateUserGroupMessage = Static<typeof CreateUserGroupMessageSchema>

export const UserNameSchema = Type.String({ ref: 'UserName', minLength: 1 })

export type UserName = Static<typeof UserNameSchema>

export const CreateUserMessageSchema = Type.Object(
  {
    UserId: Type.Intersect([UserIdSchema, Type.Any({ description: 'The ID of the user.' })]),
    UserName: Type.Intersect([
      UserNameSchema,
      Type.Any({ description: 'The username of the user.' }),
    ]),
    Engine: Type.Intersect([
      EngineTypeSchema,
      Type.Any({ description: 'The current supported value is Redis. ' }),
    ]),
    Passwords: Type.Optional(
      Type.Intersect([
        PasswordListInputSchema,
        Type.Any({
          description:
            'Passwords used for this user. You can create up to two passwords for each user.',
        }),
      ]),
    ),
    AccessString: Type.Intersect([
      AccessStringSchema,
      Type.Any({ description: 'Access permissions string used for this user.' }),
    ]),
    NoPasswordRequired: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({ description: 'Indicates a password is not required for this user.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of tags to be added to this resource. A tag is a key-value pair. A tag key must be accompanied by a tag value, although null is accepted.',
        }),
      ]),
    ),
    AuthenticationMode: Type.Optional(
      Type.Intersect([
        AuthenticationModeSchema,
        Type.Any({ description: 'Specifies how to authenticate the user.' }),
      ]),
    ),
  },
  { ref: 'CreateUserMessage' },
)

export type CreateUserMessage = Static<typeof CreateUserMessageSchema>

export const CustomerNodeEndpointListSchema = Type.Array(CustomerNodeEndpointSchema, {
  ref: 'CustomerNodeEndpointList',
})

export type CustomerNodeEndpointList = Static<typeof CustomerNodeEndpointListSchema>

export const GlobalNodeGroupIdListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'GlobalNodeGroupIdList',
})

export type GlobalNodeGroupIdList = Static<typeof GlobalNodeGroupIdListSchema>

export const DecreaseNodeGroupsInGlobalReplicationGroupMessageSchema = Type.Object(
  {
    GlobalReplicationGroupId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the Global datastore' }),
    ]),
    NodeGroupCount: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The number of node groups (shards) that results from the modification of the shard configuration',
      }),
    ]),
    GlobalNodeGroupsToRemove: Type.Optional(
      Type.Intersect([
        GlobalNodeGroupIdListSchema,
        Type.Any({
          description:
            'If the value of NodeGroupCount is less than the current number of node groups (shards), then either NodeGroupsToRemove or NodeGroupsToRetain is required. GlobalNodeGroupsToRemove is a list of NodeGroupIds to remove from the cluster. ElastiCache for Redis will attempt to remove all node groups listed by GlobalNodeGroupsToRemove from the cluster. ',
        }),
      ]),
    ),
    GlobalNodeGroupsToRetain: Type.Optional(
      Type.Intersect([
        GlobalNodeGroupIdListSchema,
        Type.Any({
          description:
            'If the value of NodeGroupCount is less than the current number of node groups (shards), then either NodeGroupsToRemove or NodeGroupsToRetain is required. GlobalNodeGroupsToRetain is a list of NodeGroupIds to retain from the cluster. ElastiCache for Redis will attempt to retain all node groups listed by GlobalNodeGroupsToRetain from the cluster. ',
        }),
      ]),
    ),
    ApplyImmediately: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Indicates that the shard reconfiguration process begins immediately. At present, the only permitted value for this parameter is true. ',
      }),
    ]),
  },
  { ref: 'DecreaseNodeGroupsInGlobalReplicationGroupMessage' },
)

export type DecreaseNodeGroupsInGlobalReplicationGroupMessage = Static<
  typeof DecreaseNodeGroupsInGlobalReplicationGroupMessageSchema
>

export const ReplicaConfigurationListSchema = Type.Array(
  Type.Intersect([ConfigureShardSchema, Type.Any()]),
  { ref: 'ReplicaConfigurationList' },
)

export type ReplicaConfigurationList = Static<typeof ReplicaConfigurationListSchema>

export const RemoveReplicasListSchema = Type.Array(StringSchema, { ref: 'RemoveReplicasList' })

export type RemoveReplicasList = Static<typeof RemoveReplicasListSchema>

export const DecreaseReplicaCountMessageSchema = Type.Object(
  {
    ReplicationGroupId: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The id of the replication group from which you want to remove replica nodes.',
      }),
    ]),
    NewReplicaCount: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            "<p>The number of read replica nodes you want at the completion of this operation. For Redis (cluster mode disabled) replication groups, this is the number of replica nodes in the replication group. For Redis (cluster mode enabled) replication groups, this is the number of replica nodes in each of the replication group's node groups.</p> <p>The minimum number of replicas in a shard or replication group is:</p> <ul> <li> <p>Redis (cluster mode disabled)</p> <ul> <li> <p>If Multi-AZ is enabled: 1</p> </li> <li> <p>If Multi-AZ is not enabled: 0</p> </li> </ul> </li> <li> <p>Redis (cluster mode enabled): 0 (though you will not be able to failover to a replica if your primary node fails)</p> </li> </ul>",
        }),
      ]),
    ),
    ReplicaConfiguration: Type.Optional(
      Type.Intersect([
        ReplicaConfigurationListSchema,
        Type.Any({
          description:
            'A list of <code>ConfigureShard</code> objects that can be used to configure each shard in a Redis (cluster mode enabled) replication group. The <code>ConfigureShard</code> has three members: <code>NewReplicaCount</code>, <code>NodeGroupId</code>, and <code>PreferredAvailabilityZones</code>.',
        }),
      ]),
    ),
    ReplicasToRemove: Type.Optional(
      Type.Intersect([
        RemoveReplicasListSchema,
        Type.Any({
          description:
            'A list of the node ids to remove from the replication group or node group (shard).',
        }),
      ]),
    ),
    ApplyImmediately: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'If <code>True</code>, the number of replica nodes is decreased immediately. <code>ApplyImmediately=False</code> is not currently supported.',
      }),
    ]),
  },
  { ref: 'DecreaseReplicaCountMessage' },
)

export type DecreaseReplicaCountMessage = Static<typeof DecreaseReplicaCountMessageSchema>

export const DeleteCacheClusterMessageSchema = Type.Object(
  {
    CacheClusterId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The cluster identifier for the cluster to be deleted. This parameter is not case sensitive.',
      }),
    ]),
    FinalSnapshotIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The user-supplied name of a final cluster snapshot. This is the unique name that identifies the snapshot. ElastiCache creates the snapshot, and then deletes the cluster immediately afterward.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeleteCacheClusterMessage',
    description: 'Represents the input of a <code>DeleteCacheCluster</code> operation.',
  },
)

export type DeleteCacheClusterMessage = Static<typeof DeleteCacheClusterMessageSchema>

export const DeleteCacheParameterGroupMessageSchema = Type.Object(
  {
    CacheParameterGroupName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of the cache parameter group to delete.</p> <note> <p>The specified cache security group must not be associated with any clusters.</p> </note>',
      }),
    ]),
  },
  {
    ref: 'DeleteCacheParameterGroupMessage',
    description: 'Represents the input of a <code>DeleteCacheParameterGroup</code> operation.',
  },
)

export type DeleteCacheParameterGroupMessage = Static<typeof DeleteCacheParameterGroupMessageSchema>

export const DeleteCacheSecurityGroupMessageSchema = Type.Object(
  {
    CacheSecurityGroupName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of the cache security group to delete.</p> <note> <p>You cannot delete the default security group.</p> </note>',
      }),
    ]),
  },
  {
    ref: 'DeleteCacheSecurityGroupMessage',
    description: 'Represents the input of a <code>DeleteCacheSecurityGroup</code> operation.',
  },
)

export type DeleteCacheSecurityGroupMessage = Static<typeof DeleteCacheSecurityGroupMessageSchema>

export const DeleteCacheSubnetGroupMessageSchema = Type.Object(
  {
    CacheSubnetGroupName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of the cache subnet group to delete.</p> <p>Constraints: Must contain no more than 255 alphanumeric characters or hyphens.</p>',
      }),
    ]),
  },
  {
    ref: 'DeleteCacheSubnetGroupMessage',
    description: 'Represents the input of a <code>DeleteCacheSubnetGroup</code> operation.',
  },
)

export type DeleteCacheSubnetGroupMessage = Static<typeof DeleteCacheSubnetGroupMessageSchema>

export const DeleteGlobalReplicationGroupMessageSchema = Type.Object(
  {
    GlobalReplicationGroupId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the Global datastore' }),
    ]),
    RetainPrimaryReplicationGroup: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'The primary replication group is retained as a standalone replication group. ',
      }),
    ]),
  },
  { ref: 'DeleteGlobalReplicationGroupMessage' },
)

export type DeleteGlobalReplicationGroupMessage = Static<
  typeof DeleteGlobalReplicationGroupMessageSchema
>

export const DeleteReplicationGroupMessageSchema = Type.Object(
  {
    ReplicationGroupId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The identifier for the cluster to be deleted. This parameter is not case sensitive.',
      }),
    ]),
    RetainPrimaryCluster: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'If set to <code>true</code>, all of the read replicas are deleted, but the primary node is retained.',
        }),
      ]),
    ),
    FinalSnapshotIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of a final node group (shard) snapshot. ElastiCache creates the snapshot from the primary node in the cluster, rather than one of the replicas; this is to ensure that it captures the freshest data. After the final snapshot is taken, the replication group is immediately deleted.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeleteReplicationGroupMessage',
    description: 'Represents the input of a <code>DeleteReplicationGroup</code> operation.',
  },
)

export type DeleteReplicationGroupMessage = Static<typeof DeleteReplicationGroupMessageSchema>

export const DeleteSnapshotMessageSchema = Type.Object(
  {
    SnapshotName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the snapshot to be deleted.' }),
    ]),
  },
  {
    ref: 'DeleteSnapshotMessage',
    description: 'Represents the input of a <code>DeleteSnapshot</code> operation.',
  },
)

export type DeleteSnapshotMessage = Static<typeof DeleteSnapshotMessageSchema>

export const DeleteUserGroupMessageSchema = Type.Object(
  {
    UserGroupId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the user group.' }),
    ]),
  },
  { ref: 'DeleteUserGroupMessage' },
)

export type DeleteUserGroupMessage = Static<typeof DeleteUserGroupMessageSchema>

export const DeleteUserMessageSchema = Type.Object(
  { UserId: Type.Intersect([UserIdSchema, Type.Any({ description: 'The ID of the user.' })]) },
  { ref: 'DeleteUserMessage' },
)

export type DeleteUserMessage = Static<typeof DeleteUserMessageSchema>

export const DescribeCacheClustersMessageSchema = Type.Object(
  {
    CacheClusterId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The user-supplied cluster identifier. If this parameter is specified, only information about that specific cluster is returned. This parameter isn't case sensitive.",
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
    ShowCacheNodeInfo: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'An optional flag that can be included in the <code>DescribeCacheCluster</code> request to retrieve information about the individual cache nodes.',
        }),
      ]),
    ),
    ShowCacheClustersNotInReplicationGroups: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'An optional flag that can be included in the <code>DescribeCacheCluster</code> request to show only nodes (API/CLI: clusters) that are not members of a replication group. In practice, this mean Memcached and single node Redis clusters.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeCacheClustersMessage',
    description: 'Represents the input of a <code>DescribeCacheClusters</code> operation.',
  },
)

export type DescribeCacheClustersMessage = Static<typeof DescribeCacheClustersMessageSchema>

export const DescribeCacheEngineVersionsMessageSchema = Type.Object(
  {
    Engine: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The cache engine to return. Valid values: <code>memcached</code> | <code>redis</code> ',
        }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The cache engine version to return.</p> <p>Example: <code>1.4.14</code> </p>',
        }),
      ]),
    ),
    CacheParameterGroupFamily: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of a specific cache parameter group family to return details for.</p> <p>Valid values are: <code>memcached1.4</code> | <code>memcached1.5</code> | <code>memcached1.6</code> | <code>redis2.6</code> | <code>redis2.8</code> | <code>redis3.2</code> | <code>redis4.0</code> | <code>redis5.0</code> | <code>redis6.x</code> | <code>redis6.2</code> | <code>redis7</code> </p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 alphanumeric characters</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul>',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
    DefaultOnly: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'If <code>true</code>, specifies that only the default version of the specified engine or engine and major version combination is to be returned.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeCacheEngineVersionsMessage',
    description: 'Represents the input of a <code>DescribeCacheEngineVersions</code> operation.',
  },
)

export type DescribeCacheEngineVersionsMessage = Static<
  typeof DescribeCacheEngineVersionsMessageSchema
>

export const DescribeCacheParameterGroupsMessageSchema = Type.Object(
  {
    CacheParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of a specific cache parameter group to return details for.',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeCacheParameterGroupsMessage',
    description: 'Represents the input of a <code>DescribeCacheParameterGroups</code> operation.',
  },
)

export type DescribeCacheParameterGroupsMessage = Static<
  typeof DescribeCacheParameterGroupsMessageSchema
>

export const DescribeCacheParametersMessageSchema = Type.Object(
  {
    CacheParameterGroupName: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The name of a specific cache parameter group to return details for.',
      }),
    ]),
    Source: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The parameter types to return.</p> <p>Valid values: <code>user</code> | <code>system</code> | <code>engine-default</code> </p>',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeCacheParametersMessage',
    description: 'Represents the input of a <code>DescribeCacheParameters</code> operation.',
  },
)

export type DescribeCacheParametersMessage = Static<typeof DescribeCacheParametersMessageSchema>

export const DescribeCacheSecurityGroupsMessageSchema = Type.Object(
  {
    CacheSecurityGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the cache security group to return details for.' }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeCacheSecurityGroupsMessage',
    description: 'Represents the input of a <code>DescribeCacheSecurityGroups</code> operation.',
  },
)

export type DescribeCacheSecurityGroupsMessage = Static<
  typeof DescribeCacheSecurityGroupsMessageSchema
>

export const DescribeCacheSubnetGroupsMessageSchema = Type.Object(
  {
    CacheSubnetGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the cache subnet group to return details for.' }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeCacheSubnetGroupsMessage',
    description: 'Represents the input of a <code>DescribeCacheSubnetGroups</code> operation.',
  },
)

export type DescribeCacheSubnetGroupsMessage = Static<typeof DescribeCacheSubnetGroupsMessageSchema>

export const DescribeEngineDefaultParametersMessageSchema = Type.Object(
  {
    CacheParameterGroupFamily: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of the cache parameter group family.</p> <p>Valid values are: <code>memcached1.4</code> | <code>memcached1.5</code> | <code>memcached1.6</code> | <code>redis2.6</code> | <code>redis2.8</code> | <code>redis3.2</code> | <code>redis4.0</code> | <code>redis5.0</code> | <code>redis6.x</code> | <code>redis6.2</code> | <code>redis7</code> </p>',
      }),
    ]),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeEngineDefaultParametersMessage',
    description:
      'Represents the input of a <code>DescribeEngineDefaultParameters</code> operation.',
  },
)

export type DescribeEngineDefaultParametersMessage = Static<
  typeof DescribeEngineDefaultParametersMessageSchema
>

export const DescribeEventsMessageSchema = Type.Object(
  {
    SourceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The identifier of the event source for which events are returned. If not specified, all sources are included in the response.',
        }),
      ]),
    ),
    SourceType: Type.Optional(
      Type.Intersect([
        SourceTypeSchema,
        Type.Any({
          description:
            'The event source to retrieve events for. If no value is specified, all events are returned.',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            '<p>The beginning of the time interval to retrieve events for, specified in ISO 8601 format.</p> <p> <b>Example:</b> 2017-03-30T07:03:49.555Z</p>',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            '<p>The end of the time interval for which to retrieve events, specified in ISO 8601 format.</p> <p> <b>Example:</b> 2017-03-30T07:03:49.555Z</p>',
        }),
      ]),
    ),
    Duration: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({ description: 'The number of minutes worth of events to retrieve.' }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeEventsMessage',
    description: 'Represents the input of a <code>DescribeEvents</code> operation.',
  },
)

export type DescribeEventsMessage = Static<typeof DescribeEventsMessageSchema>

export const DescribeGlobalReplicationGroupsMessageSchema = Type.Object(
  {
    GlobalReplicationGroupId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the Global datastore' })]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The maximum number of records to include in the response. If more records exist than the specified MaxRecords value, a marker is included in the response so that the remaining results can be retrieved. ',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
      ]),
    ),
    ShowMemberInfo: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description: 'Returns the list of members that comprise the Global datastore.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeGlobalReplicationGroupsMessage' },
)

export type DescribeGlobalReplicationGroupsMessage = Static<
  typeof DescribeGlobalReplicationGroupsMessageSchema
>

export const DescribeReplicationGroupsMessageSchema = Type.Object(
  {
    ReplicationGroupId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The identifier for the replication group to be described. This parameter is not case sensitive.</p> <p>If you do not specify this parameter, information about all replication groups is returned.</p>',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeReplicationGroupsMessage',
    description: 'Represents the input of a <code>DescribeReplicationGroups</code> operation.',
  },
)

export type DescribeReplicationGroupsMessage = Static<typeof DescribeReplicationGroupsMessageSchema>

export const DescribeReservedCacheNodesMessageSchema = Type.Object(
  {
    ReservedCacheNodeId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The reserved cache node identifier filter value. Use this parameter to show only the reservation that matches the specified reservation ID.',
        }),
      ]),
    ),
    ReservedCacheNodesOfferingId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The offering identifier filter value. Use this parameter to show only purchased reservations matching the specified offering identifier.',
        }),
      ]),
    ),
    CacheNodeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The cache node type filter value. Use this parameter to show only those reservations matching the specified cache node type.</p> <p>The following node types are supported by ElastiCache. Generally speaking, the current generation types provide more memory and computational power at lower cost when compared to their equivalent previous generation counterparts.</p> <ul> <li> <p>General purpose:</p> <ul> <li> <p>Current generation: </p> <p> <b>M6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward): <code>cache.m6g.large</code>, <code>cache.m6g.xlarge</code>, <code>cache.m6g.2xlarge</code>, <code>cache.m6g.4xlarge</code>, <code>cache.m6g.8xlarge</code>, <code>cache.m6g.12xlarge</code>, <code>cache.m6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>M5 node types:</b> <code>cache.m5.large</code>, <code>cache.m5.xlarge</code>, <code>cache.m5.2xlarge</code>, <code>cache.m5.4xlarge</code>, <code>cache.m5.12xlarge</code>, <code>cache.m5.24xlarge</code> </p> <p> <b>M4 node types:</b> <code>cache.m4.large</code>, <code>cache.m4.xlarge</code>, <code>cache.m4.2xlarge</code>, <code>cache.m4.4xlarge</code>, <code>cache.m4.10xlarge</code> </p> <p> <b>T4g node types</b> (available only for Redis engine version 5.0.6 onward and Memcached engine version 1.5.16 onward): <code>cache.t4g.micro</code>, <code>cache.t4g.small</code>, <code>cache.t4g.medium</code> </p> <p> <b>T3 node types:</b> <code>cache.t3.micro</code>, <code>cache.t3.small</code>, <code>cache.t3.medium</code> </p> <p> <b>T2 node types:</b> <code>cache.t2.micro</code>, <code>cache.t2.small</code>, <code>cache.t2.medium</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>T1 node types:</b> <code>cache.t1.micro</code> </p> <p> <b>M1 node types:</b> <code>cache.m1.small</code>, <code>cache.m1.medium</code>, <code>cache.m1.large</code>, <code>cache.m1.xlarge</code> </p> <p> <b>M3 node types:</b> <code>cache.m3.medium</code>, <code>cache.m3.large</code>, <code>cache.m3.xlarge</code>, <code>cache.m3.2xlarge</code> </p> </li> </ul> </li> <li> <p>Compute optimized:</p> <ul> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>C1 node types:</b> <code>cache.c1.xlarge</code> </p> </li> </ul> </li> <li> <p>Memory optimized:</p> <ul> <li> <p>Current generation: </p> <p> <b>R6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward).</p> <p> <code>cache.r6g.large</code>, <code>cache.r6g.xlarge</code>, <code>cache.r6g.2xlarge</code>, <code>cache.r6g.4xlarge</code>, <code>cache.r6g.8xlarge</code>, <code>cache.r6g.12xlarge</code>, <code>cache.r6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>R5 node types:</b> <code>cache.r5.large</code>, <code>cache.r5.xlarge</code>, <code>cache.r5.2xlarge</code>, <code>cache.r5.4xlarge</code>, <code>cache.r5.12xlarge</code>, <code>cache.r5.24xlarge</code> </p> <p> <b>R4 node types:</b> <code>cache.r4.large</code>, <code>cache.r4.xlarge</code>, <code>cache.r4.2xlarge</code>, <code>cache.r4.4xlarge</code>, <code>cache.r4.8xlarge</code>, <code>cache.r4.16xlarge</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>M2 node types:</b> <code>cache.m2.xlarge</code>, <code>cache.m2.2xlarge</code>, <code>cache.m2.4xlarge</code> </p> <p> <b>R3 node types:</b> <code>cache.r3.large</code>, <code>cache.r3.xlarge</code>, <code>cache.r3.2xlarge</code>, <code>cache.r3.4xlarge</code>, <code>cache.r3.8xlarge</code> </p> </li> </ul> </li> </ul> <p> <b>Additional node type info</b> </p> <ul> <li> <p>All current generation instance types are created in Amazon VPC by default.</p> </li> <li> <p>Redis append-only files (AOF) are not supported for T1 or T2 instances.</p> </li> <li> <p>Redis Multi-AZ with automatic failover is not supported on T1 instances.</p> </li> <li> <p>Redis configuration variables <code>appendonly</code> and <code>appendfsync</code> are not supported on Redis version 2.8.22 and later.</p> </li> </ul>',
        }),
      ]),
    ),
    Duration: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The duration filter value, specified in years or seconds. Use this parameter to show only reservations for this duration.</p> <p>Valid Values: <code>1 | 3 | 31536000 | 94608000</code> </p>',
        }),
      ]),
    ),
    ProductDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The product description filter value. Use this parameter to show only those reservations matching the specified product description.',
        }),
      ]),
    ),
    OfferingType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The offering type filter value. Use this parameter to show only the available offerings matching the specified offering type.</p> <p>Valid values: <code>"Light Utilization"|"Medium Utilization"|"Heavy Utilization"|"All Upfront"|"Partial Upfront"| "No Upfront"</code> </p>',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeReservedCacheNodesMessage',
    description: 'Represents the input of a <code>DescribeReservedCacheNodes</code> operation.',
  },
)

export type DescribeReservedCacheNodesMessage = Static<
  typeof DescribeReservedCacheNodesMessageSchema
>

export const DescribeReservedCacheNodesOfferingsMessageSchema = Type.Object(
  {
    ReservedCacheNodesOfferingId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The offering identifier filter value. Use this parameter to show only the available offering that matches the specified reservation identifier.</p> <p>Example: <code>438012d3-4052-4cc7-b2e3-8d3372e0e706</code> </p>',
        }),
      ]),
    ),
    CacheNodeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The cache node type filter value. Use this parameter to show only the available offerings matching the specified cache node type.</p> <p>The following node types are supported by ElastiCache. Generally speaking, the current generation types provide more memory and computational power at lower cost when compared to their equivalent previous generation counterparts.</p> <ul> <li> <p>General purpose:</p> <ul> <li> <p>Current generation: </p> <p> <b>M6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward): <code>cache.m6g.large</code>, <code>cache.m6g.xlarge</code>, <code>cache.m6g.2xlarge</code>, <code>cache.m6g.4xlarge</code>, <code>cache.m6g.8xlarge</code>, <code>cache.m6g.12xlarge</code>, <code>cache.m6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>M5 node types:</b> <code>cache.m5.large</code>, <code>cache.m5.xlarge</code>, <code>cache.m5.2xlarge</code>, <code>cache.m5.4xlarge</code>, <code>cache.m5.12xlarge</code>, <code>cache.m5.24xlarge</code> </p> <p> <b>M4 node types:</b> <code>cache.m4.large</code>, <code>cache.m4.xlarge</code>, <code>cache.m4.2xlarge</code>, <code>cache.m4.4xlarge</code>, <code>cache.m4.10xlarge</code> </p> <p> <b>T4g node types</b> (available only for Redis engine version 5.0.6 onward and Memcached engine version 1.5.16 onward): <code>cache.t4g.micro</code>, <code>cache.t4g.small</code>, <code>cache.t4g.medium</code> </p> <p> <b>T3 node types:</b> <code>cache.t3.micro</code>, <code>cache.t3.small</code>, <code>cache.t3.medium</code> </p> <p> <b>T2 node types:</b> <code>cache.t2.micro</code>, <code>cache.t2.small</code>, <code>cache.t2.medium</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>T1 node types:</b> <code>cache.t1.micro</code> </p> <p> <b>M1 node types:</b> <code>cache.m1.small</code>, <code>cache.m1.medium</code>, <code>cache.m1.large</code>, <code>cache.m1.xlarge</code> </p> <p> <b>M3 node types:</b> <code>cache.m3.medium</code>, <code>cache.m3.large</code>, <code>cache.m3.xlarge</code>, <code>cache.m3.2xlarge</code> </p> </li> </ul> </li> <li> <p>Compute optimized:</p> <ul> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>C1 node types:</b> <code>cache.c1.xlarge</code> </p> </li> </ul> </li> <li> <p>Memory optimized:</p> <ul> <li> <p>Current generation: </p> <p> <b>R6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward).</p> <p> <code>cache.r6g.large</code>, <code>cache.r6g.xlarge</code>, <code>cache.r6g.2xlarge</code>, <code>cache.r6g.4xlarge</code>, <code>cache.r6g.8xlarge</code>, <code>cache.r6g.12xlarge</code>, <code>cache.r6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>R5 node types:</b> <code>cache.r5.large</code>, <code>cache.r5.xlarge</code>, <code>cache.r5.2xlarge</code>, <code>cache.r5.4xlarge</code>, <code>cache.r5.12xlarge</code>, <code>cache.r5.24xlarge</code> </p> <p> <b>R4 node types:</b> <code>cache.r4.large</code>, <code>cache.r4.xlarge</code>, <code>cache.r4.2xlarge</code>, <code>cache.r4.4xlarge</code>, <code>cache.r4.8xlarge</code>, <code>cache.r4.16xlarge</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>M2 node types:</b> <code>cache.m2.xlarge</code>, <code>cache.m2.2xlarge</code>, <code>cache.m2.4xlarge</code> </p> <p> <b>R3 node types:</b> <code>cache.r3.large</code>, <code>cache.r3.xlarge</code>, <code>cache.r3.2xlarge</code>, <code>cache.r3.4xlarge</code>, <code>cache.r3.8xlarge</code> </p> </li> </ul> </li> </ul> <p> <b>Additional node type info</b> </p> <ul> <li> <p>All current generation instance types are created in Amazon VPC by default.</p> </li> <li> <p>Redis append-only files (AOF) are not supported for T1 or T2 instances.</p> </li> <li> <p>Redis Multi-AZ with automatic failover is not supported on T1 instances.</p> </li> <li> <p>Redis configuration variables <code>appendonly</code> and <code>appendfsync</code> are not supported on Redis version 2.8.22 and later.</p> </li> </ul>',
        }),
      ]),
    ),
    Duration: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Duration filter value, specified in years or seconds. Use this parameter to show only reservations for a given duration.</p> <p>Valid Values: <code>1 | 3 | 31536000 | 94608000</code> </p>',
        }),
      ]),
    ),
    ProductDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The product description filter value. Use this parameter to show only the available offerings matching the specified product description.',
        }),
      ]),
    ),
    OfferingType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The offering type filter value. Use this parameter to show only the available offerings matching the specified offering type.</p> <p>Valid Values: <code>"Light Utilization"|"Medium Utilization"|"Heavy Utilization" |"All Upfront"|"Partial Upfront"| "No Upfront"</code> </p>',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeReservedCacheNodesOfferingsMessage',
    description:
      'Represents the input of a <code>DescribeReservedCacheNodesOfferings</code> operation.',
  },
)

export type DescribeReservedCacheNodesOfferingsMessage = Static<
  typeof DescribeReservedCacheNodesOfferingsMessageSchema
>

export const ServiceUpdateStatusListSchema = Type.Array(ServiceUpdateStatusSchema, {
  ref: 'ServiceUpdateStatusList',
  maxItems: 3,
})

export type ServiceUpdateStatusList = Static<typeof ServiceUpdateStatusListSchema>

export const DescribeServiceUpdatesMessageSchema = Type.Object(
  {
    ServiceUpdateName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique ID of the service update' }),
      ]),
    ),
    ServiceUpdateStatus: Type.Optional(
      Type.Intersect([
        ServiceUpdateStatusListSchema,
        Type.Any({ description: 'The status of the service update' }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({ description: 'The maximum number of records to include in the response' }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeServiceUpdatesMessage' },
)

export type DescribeServiceUpdatesMessage = Static<typeof DescribeServiceUpdatesMessageSchema>

export const DescribeSnapshotsMessageSchema = Type.Object(
  {
    ReplicationGroupId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A user-supplied replication group identifier. If this parameter is specified, only snapshots associated with that specific replication group are described.',
        }),
      ]),
    ),
    CacheClusterId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A user-supplied cluster identifier. If this parameter is specified, only snapshots associated with that specific cluster are described.',
        }),
      ]),
    ),
    SnapshotName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A user-supplied name of the snapshot. If this parameter is specified, only this snapshot are described.',
        }),
      ]),
    ),
    SnapshotSource: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If set to <code>system</code>, the output shows snapshots that were automatically created by ElastiCache. If set to <code>user</code> the output shows snapshots that were manually created. If omitted, the output shows both automatically and manually created snapshots.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 50</p> <p>Constraints: minimum 20; maximum 50.</p>',
        }),
      ]),
    ),
    ShowNodeGroupConfig: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'A Boolean value which if true, the node group (shard) configuration is included in the snapshot description.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeSnapshotsMessage',
    description: 'Represents the input of a <code>DescribeSnapshotsMessage</code> operation.',
  },
)

export type DescribeSnapshotsMessage = Static<typeof DescribeSnapshotsMessageSchema>

export const TimeRangeFilterSchema = Type.Object(
  {
    StartTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The start time of the time range filter' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The end time of the time range filter' }),
      ]),
    ),
  },
  {
    ref: 'TimeRangeFilter',
    description:
      'Filters update actions from the service updates that are in available status during the time range.',
  },
)

export type TimeRangeFilter = Static<typeof TimeRangeFilterSchema>

export const UpdateActionStatusListSchema = Type.Array(UpdateActionStatusSchema, {
  ref: 'UpdateActionStatusList',
  maxItems: 9,
})

export type UpdateActionStatusList = Static<typeof UpdateActionStatusListSchema>

export const DescribeUpdateActionsMessageSchema = Type.Object(
  {
    ServiceUpdateName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique ID of the service update' }),
      ]),
    ),
    ReplicationGroupIds: Type.Optional(
      Type.Intersect([
        ReplicationGroupIdListSchema,
        Type.Any({ description: 'The replication group IDs' }),
      ]),
    ),
    CacheClusterIds: Type.Optional(
      Type.Intersect([
        CacheClusterIdListSchema,
        Type.Any({ description: 'The cache cluster IDs' }),
      ]),
    ),
    Engine: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Elasticache engine to which the update applies. Either Redis or Memcached ',
        }),
      ]),
    ),
    ServiceUpdateStatus: Type.Optional(
      Type.Intersect([
        ServiceUpdateStatusListSchema,
        Type.Any({ description: 'The status of the service update' }),
      ]),
    ),
    ServiceUpdateTimeRange: Type.Optional(
      Type.Intersect([
        TimeRangeFilterSchema,
        Type.Any({
          description:
            'The range of time specified to search for service updates that are in available status',
        }),
      ]),
    ),
    UpdateActionStatus: Type.Optional(
      Type.Intersect([
        UpdateActionStatusListSchema,
        Type.Any({ description: 'The status of the update action.' }),
      ]),
    ),
    ShowNodeLevelUpdateStatus: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description: 'Dictates whether to include node level update status in the response ',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({ description: 'The maximum number of records to include in the response' }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeUpdateActionsMessage' },
)

export type DescribeUpdateActionsMessage = Static<typeof DescribeUpdateActionsMessageSchema>

export const DescribeUserGroupsMessageSchema = Type.Object(
  {
    UserGroupId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the user group.' })]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The maximum number of records to include in the response. If more records exist than the specified MaxRecords value, a marker is included in the response so that the remaining results can be retrieved. ',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by MaxRecords. &gt;',
        }),
      ]),
    ),
  },
  { ref: 'DescribeUserGroupsMessage' },
)

export type DescribeUserGroupsMessage = Static<typeof DescribeUserGroupsMessageSchema>

export const FilterListSchema = Type.Array(FilterSchema, { ref: 'FilterList' })

export type FilterList = Static<typeof FilterListSchema>

export const DescribeUsersMessageSchema = Type.Object(
  {
    Engine: Type.Optional(
      Type.Intersect([EngineTypeSchema, Type.Any({ description: 'The Redis engine. ' })]),
    ),
    UserId: Type.Optional(
      Type.Intersect([UserIdSchema, Type.Any({ description: 'The ID of the user.' })]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({ description: 'Filter to determine the list of User IDs to return.' }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The maximum number of records to include in the response. If more records exist than the specified MaxRecords value, a marker is included in the response so that the remaining results can be retrieved. ',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by MaxRecords. &gt;',
        }),
      ]),
    ),
  },
  { ref: 'DescribeUsersMessage' },
)

export type DescribeUsersMessage = Static<typeof DescribeUsersMessageSchema>

export const DisassociateGlobalReplicationGroupMessageSchema = Type.Object(
  {
    GlobalReplicationGroupId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the Global datastore' }),
    ]),
    ReplicationGroupId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the secondary cluster you wish to remove from the Global datastore',
      }),
    ]),
    ReplicationGroupRegion: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon region of secondary cluster you wish to remove from the Global datastore',
      }),
    ]),
  },
  { ref: 'DisassociateGlobalReplicationGroupMessage' },
)

export type DisassociateGlobalReplicationGroupMessage = Static<
  typeof DisassociateGlobalReplicationGroupMessageSchema
>

export const FailoverGlobalReplicationGroupMessageSchema = Type.Object(
  {
    GlobalReplicationGroupId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the Global datastore' }),
    ]),
    PrimaryRegion: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon region of the primary cluster of the Global datastore' }),
    ]),
    PrimaryReplicationGroupId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the primary replication group' }),
    ]),
  },
  { ref: 'FailoverGlobalReplicationGroupMessage' },
)

export type FailoverGlobalReplicationGroupMessage = Static<
  typeof FailoverGlobalReplicationGroupMessageSchema
>

export const RegionalConfigurationListSchema = Type.Array(
  Type.Intersect([RegionalConfigurationSchema, Type.Any()]),
  { ref: 'RegionalConfigurationList' },
)

export type RegionalConfigurationList = Static<typeof RegionalConfigurationListSchema>

export const IncreaseNodeGroupsInGlobalReplicationGroupMessageSchema = Type.Object(
  {
    GlobalReplicationGroupId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the Global datastore' }),
    ]),
    NodeGroupCount: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The number of node groups you wish to add' }),
    ]),
    RegionalConfigurations: Type.Optional(
      Type.Intersect([
        RegionalConfigurationListSchema,
        Type.Any({
          description:
            'Describes the replication group IDs, the Amazon regions where they are stored and the shard configuration for each that comprise the Global datastore',
        }),
      ]),
    ),
    ApplyImmediately: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Indicates that the process begins immediately. At present, the only permitted value for this parameter is true.',
      }),
    ]),
  },
  { ref: 'IncreaseNodeGroupsInGlobalReplicationGroupMessage' },
)

export type IncreaseNodeGroupsInGlobalReplicationGroupMessage = Static<
  typeof IncreaseNodeGroupsInGlobalReplicationGroupMessageSchema
>

export const IncreaseReplicaCountMessageSchema = Type.Object(
  {
    ReplicationGroupId: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The id of the replication group to which you want to add replica nodes.',
      }),
    ]),
    NewReplicaCount: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            "The number of read replica nodes you want at the completion of this operation. For Redis (cluster mode disabled) replication groups, this is the number of replica nodes in the replication group. For Redis (cluster mode enabled) replication groups, this is the number of replica nodes in each of the replication group's node groups.",
        }),
      ]),
    ),
    ReplicaConfiguration: Type.Optional(
      Type.Intersect([
        ReplicaConfigurationListSchema,
        Type.Any({
          description:
            'A list of <code>ConfigureShard</code> objects that can be used to configure each shard in a Redis (cluster mode enabled) replication group. The <code>ConfigureShard</code> has three members: <code>NewReplicaCount</code>, <code>NodeGroupId</code>, and <code>PreferredAvailabilityZones</code>.',
        }),
      ]),
    ),
    ApplyImmediately: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'If <code>True</code>, the number of replica nodes is increased immediately. <code>ApplyImmediately=False</code> is not currently supported.',
      }),
    ]),
  },
  { ref: 'IncreaseReplicaCountMessage' },
)

export type IncreaseReplicaCountMessage = Static<typeof IncreaseReplicaCountMessageSchema>

export const KeyListSchema = Type.Array(StringSchema, { ref: 'KeyList' })

export type KeyList = Static<typeof KeyListSchema>

export const ListAllowedNodeTypeModificationsMessageSchema = Type.Object(
  {
    CacheClusterId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the cluster you want to scale up to a larger node instanced type. ElastiCache uses the cluster id to identify the current node type of this cluster and from that to create a list of node types you can scale up to.</p> <important> <p>You must provide a value for either the <code>CacheClusterId</code> or the <code>ReplicationGroupId</code>.</p> </important>',
        }),
      ]),
    ),
    ReplicationGroupId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the replication group want to scale up to a larger node type. ElastiCache uses the replication group id to identify the current node type being used by this replication group, and from that to create a list of node types you can scale up to.</p> <important> <p>You must provide a value for either the <code>CacheClusterId</code> or the <code>ReplicationGroupId</code>.</p> </important>',
        }),
      ]),
    ),
  },
  {
    ref: 'ListAllowedNodeTypeModificationsMessage',
    description:
      'The input parameters for the <code>ListAllowedNodeTypeModifications</code> operation.',
  },
)

export type ListAllowedNodeTypeModificationsMessage = Static<
  typeof ListAllowedNodeTypeModificationsMessageSchema
>

export const ListTagsForResourceMessageSchema = Type.Object(
  {
    ResourceName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the resource for which you want the list of tags, for example <code>arn:aws:elasticache:us-west-2:0123456789:cluster:myCluster</code> or <code>arn:aws:elasticache:us-west-2:0123456789:snapshot:mySnapshot</code>.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.</p>',
      }),
    ]),
  },
  {
    ref: 'ListTagsForResourceMessage',
    description: 'The input parameters for the <code>ListTagsForResource</code> operation.',
  },
)

export type ListTagsForResourceMessage = Static<typeof ListTagsForResourceMessageSchema>

export const ModifyCacheClusterMessageSchema = Type.Object(
  {
    CacheClusterId: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The cluster identifier. This value is stored as a lowercase string.',
      }),
    ]),
    NumCacheNodes: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            "<p>The number of cache nodes that the cluster should have. If the value for <code>NumCacheNodes</code> is greater than the sum of the number of current cache nodes and the number of cache nodes pending creation (which may be zero), more nodes are added. If the value is less than the number of existing cache nodes, nodes are removed. If the value is equal to the number of current cache nodes, any pending add or remove requests are canceled.</p> <p>If you are removing cache nodes, you must use the <code>CacheNodeIdsToRemove</code> parameter to provide the IDs of the specific cache nodes to remove.</p> <p>For clusters running Redis, this value must be 1. For clusters running Memcached, this value must be between 1 and 40.</p> <note> <p>Adding or removing Memcached cache nodes can be applied immediately or as a pending operation (see <code>ApplyImmediately</code>).</p> <p>A pending operation to modify the number of cache nodes in a cluster during its maintenance window, whether by adding or removing nodes in accordance with the scale out architecture, is not queued. The customer's latest request to add or remove nodes to the cluster overrides any previous pending operations to modify the number of cache nodes in the cluster. For example, a request to remove 2 nodes would override a previous pending operation to remove 3 nodes. Similarly, a request to add 2 nodes would override a previous pending operation to remove 3 nodes and vice versa. As Memcached cache nodes may now be provisioned in different Availability Zones with flexible cache node placement, a request to add nodes does not automatically override a previous pending operation to add nodes. The customer can modify the previous pending operation to add more nodes or explicitly cancel the pending request and retry the new request. To cancel pending operations to modify the number of cache nodes in a cluster, use the <code>ModifyCacheCluster</code> request and set <code>NumCacheNodes</code> equal to the number of cache nodes currently in the cluster.</p> </note>",
        }),
      ]),
    ),
    CacheNodeIdsToRemove: Type.Optional(
      Type.Intersect([
        CacheNodeIdsListSchema,
        Type.Any({
          description:
            '<p>A list of cache node IDs to be removed. A node ID is a numeric identifier (0001, 0002, etc.). This parameter is only valid when <code>NumCacheNodes</code> is less than the existing number of cache nodes. The number of cache node IDs supplied in this parameter must match the difference between the existing number of cache nodes in the cluster or pending cache nodes, whichever is greater, and the value of <code>NumCacheNodes</code> in the request.</p> <p>For example: If you have 3 active cache nodes, 7 pending cache nodes, and the number of cache nodes in this <code>ModifyCacheCluster</code> call is 5, you must list 2 (7 - 5) cache node IDs to remove.</p>',
        }),
      ]),
    ),
    AZMode: Type.Optional(
      Type.Intersect([
        AZModeSchema,
        Type.Any({
          description:
            '<p>Specifies whether the new nodes in this Memcached cluster are all created in a single Availability Zone or created across multiple Availability Zones.</p> <p>Valid values: <code>single-az</code> | <code>cross-az</code>.</p> <p>This option is only supported for Memcached clusters.</p> <note> <p>You cannot specify <code>single-az</code> if the Memcached cluster already has cache nodes in different Availability Zones. If <code>cross-az</code> is specified, existing Memcached nodes remain in their current Availability Zone.</p> <p>Only newly created nodes are located in different Availability Zones. </p> </note>',
        }),
      ]),
    ),
    NewAvailabilityZones: Type.Optional(
      Type.Intersect([
        PreferredAvailabilityZoneListSchema,
        Type.Any({
          description:
            '<note> <p>This option is only supported on Memcached clusters.</p> </note> <p>The list of Availability Zones where the new Memcached cache nodes are created.</p> <p>This parameter is only valid when <code>NumCacheNodes</code> in the request is greater than the sum of the number of active cache nodes and the number of cache nodes pending creation (which may be zero). The number of Availability Zones supplied in this list must match the cache nodes being added in this request.</p> <p>Scenarios:</p> <ul> <li> <p> <b>Scenario 1:</b> You have 3 active nodes and wish to add 2 nodes. Specify <code>NumCacheNodes=5</code> (3 + 2) and optionally specify two Availability Zones for the two new nodes.</p> </li> <li> <p> <b>Scenario 2:</b> You have 3 active nodes and 2 nodes pending creation (from the scenario 1 call) and want to add 1 more node. Specify <code>NumCacheNodes=6</code> ((3 + 2) + 1) and optionally specify an Availability Zone for the new node.</p> </li> <li> <p> <b>Scenario 3:</b> You want to cancel all pending operations. Specify <code>NumCacheNodes=3</code> to cancel all pending operations.</p> </li> </ul> <p>The Availability Zone placement of nodes pending creation cannot be modified. If you wish to cancel any nodes pending creation, add 0 nodes by setting <code>NumCacheNodes</code> to the number of current nodes.</p> <p>If <code>cross-az</code> is specified, existing Memcached nodes remain in their current Availability Zone. Only newly created nodes can be located in different Availability Zones. For guidance on how to move existing Memcached nodes to different Availability Zones, see the <b>Availability Zone Considerations</b> section of <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/mem-ug/CacheNodes.SupportedTypes.html">Cache Node Considerations for Memcached</a>.</p> <p> <b>Impact of new add/remove requests upon pending requests</b> </p> <ul> <li> <p>Scenario-1</p> <ul> <li> <p>Pending Action: Delete</p> </li> <li> <p>New Request: Delete</p> </li> <li> <p>Result: The new delete, pending or immediate, replaces the pending delete.</p> </li> </ul> </li> <li> <p>Scenario-2</p> <ul> <li> <p>Pending Action: Delete</p> </li> <li> <p>New Request: Create</p> </li> <li> <p>Result: The new create, pending or immediate, replaces the pending delete.</p> </li> </ul> </li> <li> <p>Scenario-3</p> <ul> <li> <p>Pending Action: Create</p> </li> <li> <p>New Request: Delete</p> </li> <li> <p>Result: The new delete, pending or immediate, replaces the pending create.</p> </li> </ul> </li> <li> <p>Scenario-4</p> <ul> <li> <p>Pending Action: Create</p> </li> <li> <p>New Request: Create</p> </li> <li> <p>Result: The new create is added to the pending create.</p> <important> <p> <b>Important:</b> If the new create request is <b>Apply Immediately - Yes</b>, all creates are performed immediately. If the new create request is <b>Apply Immediately - No</b>, all creates are pending.</p> </important> </li> </ul> </li> </ul>',
        }),
      ]),
    ),
    CacheSecurityGroupNames: Type.Optional(
      Type.Intersect([
        CacheSecurityGroupNameListSchema,
        Type.Any({
          description:
            '<p>A list of cache security group names to authorize on this cluster. This change is asynchronously applied as soon as possible.</p> <p>You can use this parameter only with clusters that are created outside of an Amazon Virtual Private Cloud (Amazon VPC).</p> <p>Constraints: Must contain no more than 255 alphanumeric characters. Must not be "Default".</p>',
        }),
      ]),
    ),
    SecurityGroupIds: Type.Optional(
      Type.Intersect([
        SecurityGroupIdsListSchema,
        Type.Any({
          description:
            '<p>Specifies the VPC Security Groups associated with the cluster.</p> <p>This parameter can be used only with clusters that are created in an Amazon Virtual Private Cloud (Amazon VPC).</p>',
        }),
      ]),
    ),
    PreferredMaintenanceWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies the weekly time range during which maintenance on the cluster is performed. It is specified as a range in the format ddd:hh24:mi-ddd:hh24:mi (24H Clock UTC). The minimum maintenance window is a 60 minute period.</p> <p>Valid values for <code>ddd</code> are:</p> <ul> <li> <p> <code>sun</code> </p> </li> <li> <p> <code>mon</code> </p> </li> <li> <p> <code>tue</code> </p> </li> <li> <p> <code>wed</code> </p> </li> <li> <p> <code>thu</code> </p> </li> <li> <p> <code>fri</code> </p> </li> <li> <p> <code>sat</code> </p> </li> </ul> <p>Example: <code>sun:23:00-mon:01:30</code> </p>',
        }),
      ]),
    ),
    NotificationTopicArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the Amazon SNS topic to which notifications are sent.</p> <note> <p>The Amazon SNS topic owner must be same as the cluster owner.</p> </note>',
        }),
      ]),
    ),
    CacheParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the cache parameter group to apply to this cluster. This change is asynchronously applied as soon as possible for parameters when the <code>ApplyImmediately</code> parameter is specified as <code>true</code> for this request.',
        }),
      ]),
    ),
    NotificationTopicStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The status of the Amazon SNS notification topic. Notifications are sent only if the status is <code>active</code>.</p> <p>Valid values: <code>active</code> | <code>inactive</code> </p>',
        }),
      ]),
    ),
    ApplyImmediately: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>If <code>true</code>, this parameter causes the modifications in this request and any pending modifications to be applied, asynchronously and as soon as possible, regardless of the <code>PreferredMaintenanceWindow</code> setting for the cluster.</p> <p>If <code>false</code>, changes to the cluster are applied on the next maintenance reboot, or the next failure reboot, whichever occurs first.</p> <important> <p>If you perform a <code>ModifyCacheCluster</code> before a pending modification is applied, the pending modification is replaced by the newer modification.</p> </important> <p>Valid values: <code>true</code> | <code>false</code> </p> <p>Default: <code>false</code> </p>',
        }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The upgraded version of the cache engine to be run on the cache nodes.</p> <p> <b>Important:</b> You can upgrade to a newer engine version (see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/SelectEngine.html#VersionManagement">Selecting a Cache Engine and Version</a>), but you cannot downgrade to an earlier engine version. If you want to use an earlier engine version, you must delete the existing cluster and create it anew with the earlier engine version. </p>',
        }),
      ]),
    ),
    AutoMinorVersionUpgrade: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            ' If you are running Redis engine version 6.0 or later, set this parameter to yes if you want to opt-in to the next auto minor version upgrade campaign. This parameter is disabled for previous versions.  ',
        }),
      ]),
    ),
    SnapshotRetentionLimit: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The number of days for which ElastiCache retains automatic cluster snapshots before deleting them. For example, if you set <code>SnapshotRetentionLimit</code> to 5, a snapshot that was taken today is retained for 5 days before being deleted.</p> <note> <p>If the value of <code>SnapshotRetentionLimit</code> is set to zero (0), backups are turned off.</p> </note>',
        }),
      ]),
    ),
    SnapshotWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The daily time range (in UTC) during which ElastiCache begins taking a daily snapshot of your cluster. ',
        }),
      ]),
    ),
    CacheNodeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'A valid cache node type that you want to scale this cluster up to.',
        }),
      ]),
    ),
    AuthToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>Reserved parameter. The password used to access a password protected server. This parameter must be specified with the <code>auth-token-update</code> parameter. Password constraints:</p> <ul> <li> <p>Must be only printable ASCII characters</p> </li> <li> <p>Must be at least 16 characters and no more than 128 characters in length</p> </li> <li> <p>Cannot contain any of the following characters: '/', '\"', or '@', '%'</p> </li> </ul> <p> For more information, see AUTH password at <a href=\"http://redis.io/commands/AUTH\">AUTH</a>.</p>",
        }),
      ]),
    ),
    AuthTokenUpdateStrategy: Type.Optional(
      Type.Intersect([
        AuthTokenUpdateStrategyTypeSchema,
        Type.Any({
          description:
            '<p>Specifies the strategy to use to update the AUTH token. This parameter must be specified with the <code>auth-token</code> parameter. Possible values:</p> <ul> <li> <p>Rotate</p> </li> <li> <p>Set</p> </li> </ul> <p> For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/auth.html">Authenticating Users with Redis AUTH</a> </p>',
        }),
      ]),
    ),
    LogDeliveryConfigurations: Type.Optional(
      Type.Intersect([
        LogDeliveryConfigurationRequestListSchema,
        Type.Any({ description: 'Specifies the destination, format and type of the logs.' }),
      ]),
    ),
    IpDiscovery: Type.Optional(
      Type.Intersect([
        IpDiscoverySchema,
        Type.Any({
          description:
            'The network type you choose when modifying a cluster, either <code>ipv4</code> | <code>ipv6</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ModifyCacheClusterMessage',
    description: 'Represents the input of a <code>ModifyCacheCluster</code> operation.',
  },
)

export type ModifyCacheClusterMessage = Static<typeof ModifyCacheClusterMessageSchema>

export const ParameterNameValueListSchema = Type.Array(
  Type.Intersect([ParameterNameValueSchema, Type.Any()]),
  { ref: 'ParameterNameValueList' },
)

export type ParameterNameValueList = Static<typeof ParameterNameValueListSchema>

export const ModifyCacheParameterGroupMessageSchema = Type.Object(
  {
    CacheParameterGroupName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the cache parameter group to modify.' }),
    ]),
    ParameterNameValues: Type.Intersect([
      ParameterNameValueListSchema,
      Type.Any({
        description:
          'An array of parameter names and values for the parameter update. You must supply at least one parameter name and value; subsequent arguments are optional. A maximum of 20 parameters may be modified per request.',
      }),
    ]),
  },
  {
    ref: 'ModifyCacheParameterGroupMessage',
    description: 'Represents the input of a <code>ModifyCacheParameterGroup</code> operation.',
  },
)

export type ModifyCacheParameterGroupMessage = Static<typeof ModifyCacheParameterGroupMessageSchema>

export const ModifyCacheSubnetGroupMessageSchema = Type.Object(
  {
    CacheSubnetGroupName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name for the cache subnet group. This value is stored as a lowercase string.</p> <p>Constraints: Must contain no more than 255 alphanumeric characters or hyphens.</p> <p>Example: <code>mysubnetgroup</code> </p>',
      }),
    ]),
    CacheSubnetGroupDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A description of the cache subnet group.' }),
      ]),
    ),
    SubnetIds: Type.Optional(
      Type.Intersect([
        SubnetIdentifierListSchema,
        Type.Any({ description: 'The EC2 subnet IDs for the cache subnet group.' }),
      ]),
    ),
  },
  {
    ref: 'ModifyCacheSubnetGroupMessage',
    description: 'Represents the input of a <code>ModifyCacheSubnetGroup</code> operation.',
  },
)

export type ModifyCacheSubnetGroupMessage = Static<typeof ModifyCacheSubnetGroupMessageSchema>

export const ModifyGlobalReplicationGroupMessageSchema = Type.Object(
  {
    GlobalReplicationGroupId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the Global datastore' }),
    ]),
    ApplyImmediately: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'This parameter causes the modifications in this request and any pending modifications to be applied, asynchronously and as soon as possible. Modifications to Global Replication Groups cannot be requested to be applied in PreferredMaintenceWindow. ',
      }),
    ]),
    CacheNodeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'A valid cache node type that you want to scale this Global datastore to.',
        }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The upgraded version of the cache engine to be run on the clusters in the Global datastore. ',
        }),
      ]),
    ),
    CacheParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the cache parameter group to use with the Global datastore. It must be compatible with the major engine version used by the Global datastore.',
        }),
      ]),
    ),
    GlobalReplicationGroupDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A description of the Global datastore' }),
      ]),
    ),
    AutomaticFailoverEnabled: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Determines whether a read replica is automatically promoted to read/write primary if the existing primary encounters a failure. ',
        }),
      ]),
    ),
  },
  { ref: 'ModifyGlobalReplicationGroupMessage' },
)

export type ModifyGlobalReplicationGroupMessage = Static<
  typeof ModifyGlobalReplicationGroupMessageSchema
>

export const ModifyReplicationGroupMessageSchema = Type.Object(
  {
    ReplicationGroupId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The identifier of the replication group to modify.' }),
    ]),
    ReplicationGroupDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'A description for the replication group. Maximum length is 255 characters.',
        }),
      ]),
    ),
    PrimaryClusterId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'For replication groups with a single primary, if this parameter is specified, ElastiCache promotes the specified cluster in the specified replication group to the primary role. The nodes of all other clusters in the replication group are read replicas.',
        }),
      ]),
    ),
    SnapshottingClusterId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The cluster ID that is used as the daily snapshot source for the replication group. This parameter cannot be set for Redis (cluster mode enabled) replication groups.',
        }),
      ]),
    ),
    AutomaticFailoverEnabled: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>Determines whether a read replica is automatically promoted to read/write primary if the existing primary encounters a failure.</p> <p>Valid values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
    MultiAZEnabled: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({ description: 'A flag to indicate MultiAZ is enabled.' }),
      ]),
    ),
    NodeGroupId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Deprecated. This parameter is not used.', deprecated: true }),
      ]),
    ),
    CacheSecurityGroupNames: Type.Optional(
      Type.Intersect([
        CacheSecurityGroupNameListSchema,
        Type.Any({
          description:
            '<p>A list of cache security group names to authorize for the clusters in this replication group. This change is asynchronously applied as soon as possible.</p> <p>This parameter can be used only with replication group containing clusters running outside of an Amazon Virtual Private Cloud (Amazon VPC).</p> <p>Constraints: Must contain no more than 255 alphanumeric characters. Must not be <code>Default</code>.</p>',
        }),
      ]),
    ),
    SecurityGroupIds: Type.Optional(
      Type.Intersect([
        SecurityGroupIdsListSchema,
        Type.Any({
          description:
            '<p>Specifies the VPC Security Groups associated with the clusters in the replication group.</p> <p>This parameter can be used only with replication group containing clusters running in an Amazon Virtual Private Cloud (Amazon VPC).</p>',
        }),
      ]),
    ),
    PreferredMaintenanceWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies the weekly time range during which maintenance on the cluster is performed. It is specified as a range in the format ddd:hh24:mi-ddd:hh24:mi (24H Clock UTC). The minimum maintenance window is a 60 minute period.</p> <p>Valid values for <code>ddd</code> are:</p> <ul> <li> <p> <code>sun</code> </p> </li> <li> <p> <code>mon</code> </p> </li> <li> <p> <code>tue</code> </p> </li> <li> <p> <code>wed</code> </p> </li> <li> <p> <code>thu</code> </p> </li> <li> <p> <code>fri</code> </p> </li> <li> <p> <code>sat</code> </p> </li> </ul> <p>Example: <code>sun:23:00-mon:01:30</code> </p>',
        }),
      ]),
    ),
    NotificationTopicArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the Amazon SNS topic to which notifications are sent.</p> <note> <p>The Amazon SNS topic owner must be same as the replication group owner. </p> </note>',
        }),
      ]),
    ),
    CacheParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the cache parameter group to apply to all of the clusters in this replication group. This change is asynchronously applied as soon as possible for parameters when the <code>ApplyImmediately</code> parameter is specified as <code>true</code> for this request.',
        }),
      ]),
    ),
    NotificationTopicStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The status of the Amazon SNS notification topic for the replication group. Notifications are sent only if the status is <code>active</code>.</p> <p>Valid values: <code>active</code> | <code>inactive</code> </p>',
        }),
      ]),
    ),
    ApplyImmediately: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>If <code>true</code>, this parameter causes the modifications in this request and any pending modifications to be applied, asynchronously and as soon as possible, regardless of the <code>PreferredMaintenanceWindow</code> setting for the replication group.</p> <p>If <code>false</code>, changes to the nodes in the replication group are applied on the next maintenance reboot, or the next failure reboot, whichever occurs first.</p> <p>Valid values: <code>true</code> | <code>false</code> </p> <p>Default: <code>false</code> </p>',
        }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The upgraded version of the cache engine to be run on the clusters in the replication group.</p> <p> <b>Important:</b> You can upgrade to a newer engine version (see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/SelectEngine.html#VersionManagement">Selecting a Cache Engine and Version</a>), but you cannot downgrade to an earlier engine version. If you want to use an earlier engine version, you must delete the existing replication group and create it anew with the earlier engine version. </p>',
        }),
      ]),
    ),
    AutoMinorVersionUpgrade: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            ' If you are running Redis engine version 6.0 or later, set this parameter to yes if you want to opt-in to the next auto minor version upgrade campaign. This parameter is disabled for previous versions.  ',
        }),
      ]),
    ),
    SnapshotRetentionLimit: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The number of days for which ElastiCache retains automatic node group (shard) snapshots before deleting them. For example, if you set <code>SnapshotRetentionLimit</code> to 5, a snapshot that was taken today is retained for 5 days before being deleted.</p> <p> <b>Important</b> If the value of SnapshotRetentionLimit is set to zero (0), backups are turned off.</p>',
        }),
      ]),
    ),
    SnapshotWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The daily time range (in UTC) during which ElastiCache begins taking a daily snapshot of the node group (shard) specified by <code>SnapshottingClusterId</code>.</p> <p>Example: <code>05:00-09:00</code> </p> <p>If you do not specify this parameter, ElastiCache automatically chooses an appropriate time range.</p>',
        }),
      ]),
    ),
    CacheNodeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'A valid cache node type that you want to scale this replication group to.',
        }),
      ]),
    ),
    AuthToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>Reserved parameter. The password used to access a password protected server. This parameter must be specified with the <code>auth-token-update-strategy </code> parameter. Password constraints:</p> <ul> <li> <p>Must be only printable ASCII characters</p> </li> <li> <p>Must be at least 16 characters and no more than 128 characters in length</p> </li> <li> <p>Cannot contain any of the following characters: '/', '\"', or '@', '%'</p> </li> </ul> <p> For more information, see AUTH password at <a href=\"http://redis.io/commands/AUTH\">AUTH</a>.</p>",
        }),
      ]),
    ),
    AuthTokenUpdateStrategy: Type.Optional(
      Type.Intersect([
        AuthTokenUpdateStrategyTypeSchema,
        Type.Any({
          description:
            '<p>Specifies the strategy to use to update the AUTH token. This parameter must be specified with the <code>auth-token</code> parameter. Possible values:</p> <ul> <li> <p>Rotate</p> </li> <li> <p>Set</p> </li> </ul> <p> For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/auth.html">Authenticating Users with Redis AUTH</a> </p>',
        }),
      ]),
    ),
    UserGroupIdsToAdd: Type.Optional(
      Type.Intersect([
        UserGroupIdListSchema,
        Type.Any({
          description: 'The ID of the user group you are associating with the replication group.',
        }),
      ]),
    ),
    UserGroupIdsToRemove: Type.Optional(
      Type.Intersect([
        UserGroupIdListSchema,
        Type.Any({
          description:
            'The ID of the user group to disassociate from the replication group, meaning the users in the group no longer can access the replication group.',
        }),
      ]),
    ),
    RemoveUserGroups: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({ description: 'Removes the user group associated with this replication group.' }),
      ]),
    ),
    LogDeliveryConfigurations: Type.Optional(
      Type.Intersect([
        LogDeliveryConfigurationRequestListSchema,
        Type.Any({ description: 'Specifies the destination, format and type of the logs.' }),
      ]),
    ),
    IpDiscovery: Type.Optional(
      Type.Intersect([
        IpDiscoverySchema,
        Type.Any({
          description:
            'The network type you choose when modifying a cluster, either <code>ipv4</code> | <code>ipv6</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
        }),
      ]),
    ),
    TransitEncryptionEnabled: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'A flag that enables in-transit encryption when set to true. If you are enabling in-transit encryption for an existing cluster, you must also set <code>TransitEncryptionMode</code> to <code>preferred</code>.',
        }),
      ]),
    ),
    TransitEncryptionMode: Type.Optional(
      Type.Intersect([
        TransitEncryptionModeSchema,
        Type.Any({
          description:
            '<p>A setting that allows you to migrate your clients to use in-transit encryption, with no downtime.</p> <p>You must set <code>TransitEncryptionEnabled</code> to <code>true</code>, for your existing cluster, and set <code>TransitEncryptionMode</code> to <code>preferred</code> in the same request to allow both encrypted and unencrypted connections at the same time. Once you migrate all your Redis clients to use encrypted connections you can set the value to <code>required</code> to allow encrypted connections only.</p> <p>Setting <code>TransitEncryptionMode</code> to <code>required</code> is a two-step process that requires you to first set the <code>TransitEncryptionMode</code> to <code>preferred</code>, after that you can set <code>TransitEncryptionMode</code> to <code>required</code>. </p>',
        }),
      ]),
    ),
    ClusterMode: Type.Optional(
      Type.Intersect([
        ClusterModeSchema,
        Type.Any({
          description:
            'Enabled or Disabled. To modify cluster mode from Disabled to Enabled, you must first set the cluster mode to Compatible. Compatible mode allows your Redis clients to connect using both cluster mode enabled and cluster mode disabled. After you migrate all Redis clients to use cluster mode enabled, you can then complete cluster mode configuration and set the cluster mode to Enabled.',
        }),
      ]),
    ),
  },
  {
    ref: 'ModifyReplicationGroupMessage',
    description: 'Represents the input of a <code>ModifyReplicationGroups</code> operation.',
  },
)

export type ModifyReplicationGroupMessage = Static<typeof ModifyReplicationGroupMessageSchema>

export const NodeGroupsToRemoveListSchema = Type.Array(
  Type.Intersect([AllowedNodeGroupIdSchema, Type.Any()]),
  { ref: 'NodeGroupsToRemoveList' },
)

export type NodeGroupsToRemoveList = Static<typeof NodeGroupsToRemoveListSchema>

export const NodeGroupsToRetainListSchema = Type.Array(
  Type.Intersect([AllowedNodeGroupIdSchema, Type.Any()]),
  { ref: 'NodeGroupsToRetainList' },
)

export type NodeGroupsToRetainList = Static<typeof NodeGroupsToRetainListSchema>

export const ModifyReplicationGroupShardConfigurationMessageSchema = Type.Object(
  {
    ReplicationGroupId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the Redis (cluster mode enabled) cluster (replication group) on which the shards are to be configured.',
      }),
    ]),
    NodeGroupCount: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The number of node groups (shards) that results from the modification of the shard configuration.',
      }),
    ]),
    ApplyImmediately: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          '<p>Indicates that the shard reconfiguration process begins immediately. At present, the only permitted value for this parameter is <code>true</code>.</p> <p>Value: true</p>',
      }),
    ]),
    ReshardingConfiguration: Type.Optional(
      Type.Intersect([
        ReshardingConfigurationListSchema,
        Type.Any({
          description:
            "<p>Specifies the preferred availability zones for each node group in the cluster. If the value of <code>NodeGroupCount</code> is greater than the current number of node groups (shards), you can use this parameter to specify the preferred availability zones of the cluster's shards. If you omit this parameter ElastiCache selects availability zones for you.</p> <p>You can specify this parameter only if the value of <code>NodeGroupCount</code> is greater than the current number of node groups (shards).</p>",
        }),
      ]),
    ),
    NodeGroupsToRemove: Type.Optional(
      Type.Intersect([
        NodeGroupsToRemoveListSchema,
        Type.Any({
          description:
            '<p>If the value of <code>NodeGroupCount</code> is less than the current number of node groups (shards), then either <code>NodeGroupsToRemove</code> or <code>NodeGroupsToRetain</code> is required. <code>NodeGroupsToRemove</code> is a list of <code>NodeGroupId</code>s to remove from the cluster.</p> <p>ElastiCache for Redis will attempt to remove all node groups listed by <code>NodeGroupsToRemove</code> from the cluster.</p>',
        }),
      ]),
    ),
    NodeGroupsToRetain: Type.Optional(
      Type.Intersect([
        NodeGroupsToRetainListSchema,
        Type.Any({
          description:
            '<p>If the value of <code>NodeGroupCount</code> is less than the current number of node groups (shards), then either <code>NodeGroupsToRemove</code> or <code>NodeGroupsToRetain</code> is required. <code>NodeGroupsToRetain</code> is a list of <code>NodeGroupId</code>s to retain in the cluster.</p> <p>ElastiCache for Redis will attempt to remove all node groups except those listed by <code>NodeGroupsToRetain</code> from the cluster.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ModifyReplicationGroupShardConfigurationMessage',
    description:
      'Represents the input for a <code>ModifyReplicationGroupShardConfiguration</code> operation.',
  },
)

export type ModifyReplicationGroupShardConfigurationMessage = Static<
  typeof ModifyReplicationGroupShardConfigurationMessageSchema
>

export const ModifyUserGroupMessageSchema = Type.Object(
  {
    UserGroupId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the user group.' }),
    ]),
    UserIdsToAdd: Type.Optional(
      Type.Intersect([
        UserIdListInputSchema,
        Type.Any({ description: 'The list of user IDs to add to the user group.' }),
      ]),
    ),
    UserIdsToRemove: Type.Optional(
      Type.Intersect([
        UserIdListInputSchema,
        Type.Any({ description: 'The list of user IDs to remove from the user group.' }),
      ]),
    ),
  },
  { ref: 'ModifyUserGroupMessage' },
)

export type ModifyUserGroupMessage = Static<typeof ModifyUserGroupMessageSchema>

export const ModifyUserMessageSchema = Type.Object(
  {
    UserId: Type.Intersect([UserIdSchema, Type.Any({ description: 'The ID of the user.' })]),
    AccessString: Type.Optional(
      Type.Intersect([
        AccessStringSchema,
        Type.Any({ description: 'Access permissions string used for this user.' }),
      ]),
    ),
    AppendAccessString: Type.Optional(
      Type.Intersect([
        AccessStringSchema,
        Type.Any({ description: 'Adds additional user permissions to the access string.' }),
      ]),
    ),
    Passwords: Type.Optional(
      Type.Intersect([
        PasswordListInputSchema,
        Type.Any({
          description: 'The passwords belonging to the user. You are allowed up to two.',
        }),
      ]),
    ),
    NoPasswordRequired: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({ description: 'Indicates no password is required for the user.' }),
      ]),
    ),
    AuthenticationMode: Type.Optional(
      Type.Intersect([
        AuthenticationModeSchema,
        Type.Any({ description: 'Specifies how to authenticate the user.' }),
      ]),
    ),
  },
  { ref: 'ModifyUserMessage' },
)

export type ModifyUserMessage = Static<typeof ModifyUserMessageSchema>

export const PurchaseReservedCacheNodesOfferingMessageSchema = Type.Object(
  {
    ReservedCacheNodesOfferingId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The ID of the reserved cache node offering to purchase.</p> <p>Example: <code>438012d3-4052-4cc7-b2e3-8d3372e0e706</code> </p>',
      }),
    ]),
    ReservedCacheNodeId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A customer-specified identifier to track this reservation.</p> <note> <p>The Reserved Cache Node ID is an unique customer-specified identifier to track this reservation. If this parameter is not specified, ElastiCache automatically generates an identifier for the reservation.</p> </note> <p>Example: myreservationID</p>',
        }),
      ]),
    ),
    CacheNodeCount: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The number of cache node instances to reserve.</p> <p>Default: <code>1</code> </p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of tags to be added to this resource. A tag is a key-value pair. A tag key must be accompanied by a tag value, although null is accepted.',
        }),
      ]),
    ),
  },
  {
    ref: 'PurchaseReservedCacheNodesOfferingMessage',
    description:
      'Represents the input of a <code>PurchaseReservedCacheNodesOffering</code> operation.',
  },
)

export type PurchaseReservedCacheNodesOfferingMessage = Static<
  typeof PurchaseReservedCacheNodesOfferingMessageSchema
>

export const RebalanceSlotsInGlobalReplicationGroupMessageSchema = Type.Object(
  {
    GlobalReplicationGroupId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the Global datastore' }),
    ]),
    ApplyImmediately: Type.Intersect([
      BooleanSchema,
      Type.Any({ description: 'If <code>True</code>, redistribution is applied immediately.' }),
    ]),
  },
  { ref: 'RebalanceSlotsInGlobalReplicationGroupMessage' },
)

export type RebalanceSlotsInGlobalReplicationGroupMessage = Static<
  typeof RebalanceSlotsInGlobalReplicationGroupMessageSchema
>

export const RebootCacheClusterMessageSchema = Type.Object(
  {
    CacheClusterId: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The cluster identifier. This parameter is stored as a lowercase string.',
      }),
    ]),
    CacheNodeIdsToReboot: Type.Intersect([
      CacheNodeIdsListSchema,
      Type.Any({
        description:
          'A list of cache node IDs to reboot. A node ID is a numeric identifier (0001, 0002, etc.). To reboot an entire cluster, specify all of the cache node IDs.',
      }),
    ]),
  },
  {
    ref: 'RebootCacheClusterMessage',
    description: 'Represents the input of a <code>RebootCacheCluster</code> operation.',
  },
)

export type RebootCacheClusterMessage = Static<typeof RebootCacheClusterMessageSchema>

export const RemoveTagsFromResourceMessageSchema = Type.Object(
  {
    ResourceName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the resource from which you want the tags removed, for example <code>arn:aws:elasticache:us-west-2:0123456789:cluster:myCluster</code> or <code>arn:aws:elasticache:us-west-2:0123456789:snapshot:mySnapshot</code>.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Service Namespaces</a>.</p>',
      }),
    ]),
    TagKeys: Type.Intersect([
      KeyListSchema,
      Type.Any({
        description:
          'A list of <code>TagKeys</code> identifying the tags you want removed from the named resource.',
      }),
    ]),
  },
  {
    ref: 'RemoveTagsFromResourceMessage',
    description: 'Represents the input of a <code>RemoveTagsFromResource</code> operation.',
  },
)

export type RemoveTagsFromResourceMessage = Static<typeof RemoveTagsFromResourceMessageSchema>

export const ResetCacheParameterGroupMessageSchema = Type.Object(
  {
    CacheParameterGroupName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the cache parameter group to reset.' }),
    ]),
    ResetAllParameters: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>If <code>true</code>, all parameters in the cache parameter group are reset to their default values. If <code>false</code>, only the parameters listed by <code>ParameterNameValues</code> are reset to their default values.</p> <p>Valid values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
    ParameterNameValues: Type.Optional(
      Type.Intersect([
        ParameterNameValueListSchema,
        Type.Any({
          description:
            'An array of parameter names to reset to their default values. If <code>ResetAllParameters</code> is <code>true</code>, do not use <code>ParameterNameValues</code>. If <code>ResetAllParameters</code> is <code>false</code>, you must specify the name of at least one parameter to reset.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResetCacheParameterGroupMessage',
    description: 'Represents the input of a <code>ResetCacheParameterGroup</code> operation.',
  },
)

export type ResetCacheParameterGroupMessage = Static<typeof ResetCacheParameterGroupMessageSchema>

export const RevokeCacheSecurityGroupIngressMessageSchema = Type.Object(
  {
    CacheSecurityGroupName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the cache security group to revoke ingress from.' }),
    ]),
    EC2SecurityGroupName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the Amazon EC2 security group to revoke access from.' }),
    ]),
    EC2SecurityGroupOwnerId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon account number of the Amazon EC2 security group owner. Note that this is not the same thing as an Amazon access key ID - you must provide a valid Amazon account number for this parameter.',
      }),
    ]),
  },
  {
    ref: 'RevokeCacheSecurityGroupIngressMessage',
    description:
      'Represents the input of a <code>RevokeCacheSecurityGroupIngress</code> operation.',
  },
)

export type RevokeCacheSecurityGroupIngressMessage = Static<
  typeof RevokeCacheSecurityGroupIngressMessageSchema
>

export const StartMigrationMessageSchema = Type.Object(
  {
    ReplicationGroupId: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The ID of the replication group to which data should be migrated.',
      }),
    ]),
    CustomerNodeEndpointList: Type.Intersect([
      CustomerNodeEndpointListSchema,
      Type.Any({
        description:
          'List of endpoints from which data should be migrated. For Redis (cluster mode disabled), list should have only one element.',
      }),
    ]),
  },
  { ref: 'StartMigrationMessage' },
)

export type StartMigrationMessage = Static<typeof StartMigrationMessageSchema>

export const TestFailoverMessageSchema = Type.Object(
  {
    ReplicationGroupId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the replication group (console: cluster) whose automatic failover is being tested by this operation.',
      }),
    ]),
    NodeGroupId: Type.Intersect([
      AllowedNodeGroupIdSchema,
      Type.Any({
        description:
          'The name of the node group (called shard in the console) in this replication group on which automatic failover is to be tested. You may test automatic failover on up to 5 node groups in any rolling 24-hour period.',
      }),
    ]),
  },
  { ref: 'TestFailoverMessage' },
)

export type TestFailoverMessage = Static<typeof TestFailoverMessageSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const TagSchema = z
  .object({
    Key: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The key for the tag. May not be null.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(StringSchema, z.any().meta({ description: "The tag's value. May be null." }))
      .exactOptional(),
  })
  .meta({
    description:
      'A tag that can be added to an ElastiCache cluster or replication group. Tags are composed of a Key/Value pair. You can use tags to categorize and track all your ElastiCache resources, with the exception of global replication group. When you add or remove tags on replication groups, those actions will be replicated to all nodes in the replication group. A tag with a null Value is permitted.',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(z.intersection(TagSchema, z.any()))

export type TagList = z.infer<typeof TagListSchema>

export const TagListMessageSchema = z
  .object({
    TagList: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'A list of tags as key-value pairs.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the output from the <code>AddTagsToResource</code>, <code>ListTagsForResource</code>, and <code>RemoveTagsFromResource</code> operations.',
  })

export type TagListMessage = z.infer<typeof TagListMessageSchema>

export const CacheClusterNotFoundFaultSchema = z.any()

export type CacheClusterNotFoundFault = z.infer<typeof CacheClusterNotFoundFaultSchema>

export const CacheParameterGroupNotFoundFaultSchema = z.any()

export type CacheParameterGroupNotFoundFault = z.infer<
  typeof CacheParameterGroupNotFoundFaultSchema
>

export const CacheSecurityGroupNotFoundFaultSchema = z.any()

export type CacheSecurityGroupNotFoundFault = z.infer<typeof CacheSecurityGroupNotFoundFaultSchema>

export const CacheSubnetGroupNotFoundFaultSchema = z.any()

export type CacheSubnetGroupNotFoundFault = z.infer<typeof CacheSubnetGroupNotFoundFaultSchema>

export const InvalidReplicationGroupStateFaultSchema = z.any()

export type InvalidReplicationGroupStateFault = z.infer<
  typeof InvalidReplicationGroupStateFaultSchema
>

export const ReplicationGroupNotFoundFaultSchema = z.any()

export type ReplicationGroupNotFoundFault = z.infer<typeof ReplicationGroupNotFoundFaultSchema>

export const ReservedCacheNodeNotFoundFaultSchema = z.any()

export type ReservedCacheNodeNotFoundFault = z.infer<typeof ReservedCacheNodeNotFoundFaultSchema>

export const SnapshotNotFoundFaultSchema = z.any()

export type SnapshotNotFoundFault = z.infer<typeof SnapshotNotFoundFaultSchema>

export const UserNotFoundFaultSchema = z.any()

export type UserNotFoundFault = z.infer<typeof UserNotFoundFaultSchema>

export const UserGroupNotFoundFaultSchema = z.any()

export type UserGroupNotFoundFault = z.infer<typeof UserGroupNotFoundFaultSchema>

export const TagQuotaPerResourceExceededSchema = z.any()

export type TagQuotaPerResourceExceeded = z.infer<typeof TagQuotaPerResourceExceededSchema>

export const InvalidARNFaultSchema = z.any()

export type InvalidARNFault = z.infer<typeof InvalidARNFaultSchema>

export const EC2SecurityGroupSchema = z
  .object({
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The status of the Amazon EC2 security group.' }),
      )
      .exactOptional(),
    EC2SecurityGroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the Amazon EC2 security group.' }),
      )
      .exactOptional(),
    EC2SecurityGroupOwnerId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The Amazon account ID of the Amazon EC2 security group owner.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Provides ownership and status information for an Amazon EC2 security group.',
  })

export type EC2SecurityGroup = z.infer<typeof EC2SecurityGroupSchema>

export const EC2SecurityGroupListSchema = z.array(z.intersection(EC2SecurityGroupSchema, z.any()))

export type EC2SecurityGroupList = z.infer<typeof EC2SecurityGroupListSchema>

export const CacheSecurityGroupSchema = z
  .object({
    OwnerId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon account ID of the cache security group owner.' }),
      )
      .exactOptional(),
    CacheSecurityGroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the cache security group.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description of the cache security group.' }),
      )
      .exactOptional(),
    EC2SecurityGroups: z
      .intersection(
        EC2SecurityGroupListSchema,
        z
          .any()
          .meta({
            description:
              'A list of Amazon EC2 security groups that are associated with this cache security group.',
          }),
      )
      .exactOptional(),
    ARN: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN of the cache security group,' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Represents the output of one of the following operations:</p> <ul> <li> <p> <code>AuthorizeCacheSecurityGroupIngress</code> </p> </li> <li> <p> <code>CreateCacheSecurityGroup</code> </p> </li> <li> <p> <code>RevokeCacheSecurityGroupIngress</code> </p> </li> </ul>',
  })

export type CacheSecurityGroup = z.infer<typeof CacheSecurityGroupSchema>

export const AuthorizeCacheSecurityGroupIngressResultSchema = z.object({
  CacheSecurityGroup: CacheSecurityGroupSchema.exactOptional(),
})

export type AuthorizeCacheSecurityGroupIngressResult = z.infer<
  typeof AuthorizeCacheSecurityGroupIngressResultSchema
>

export const InvalidCacheSecurityGroupStateFaultSchema = z.any()

export type InvalidCacheSecurityGroupStateFault = z.infer<
  typeof InvalidCacheSecurityGroupStateFaultSchema
>

export const AuthorizationAlreadyExistsFaultSchema = z.any()

export type AuthorizationAlreadyExistsFault = z.infer<typeof AuthorizationAlreadyExistsFaultSchema>

export const InvalidParameterValueExceptionSchema = z.any()

export type InvalidParameterValueException = z.infer<typeof InvalidParameterValueExceptionSchema>

export const InvalidParameterCombinationExceptionSchema = z.any()

export type InvalidParameterCombinationException = z.infer<
  typeof InvalidParameterCombinationExceptionSchema
>

export const UpdateActionStatusSchema = z.enum([
  'not-applied',
  'waiting-to-start',
  'in-progress',
  'stopping',
  'stopped',
  'complete',
  'scheduling',
  'scheduled',
  'not-applicable',
])

export type UpdateActionStatus = z.infer<typeof UpdateActionStatusSchema>

export const ProcessedUpdateActionSchema = z
  .object({
    ReplicationGroupId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the replication group' }))
      .exactOptional(),
    CacheClusterId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the cache cluster' }))
      .exactOptional(),
    ServiceUpdateName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique ID of the service update' }),
      )
      .exactOptional(),
    UpdateActionStatus: z
      .intersection(
        UpdateActionStatusSchema,
        z.any().meta({ description: 'The status of the update action on the Redis cluster' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Update action that has been processed for the corresponding apply/stop request',
  })

export type ProcessedUpdateAction = z.infer<typeof ProcessedUpdateActionSchema>

export const ProcessedUpdateActionListSchema = z.array(
  z.intersection(ProcessedUpdateActionSchema, z.any()),
)

export type ProcessedUpdateActionList = z.infer<typeof ProcessedUpdateActionListSchema>

export const UnprocessedUpdateActionSchema = z
  .object({
    ReplicationGroupId: z
      .intersection(StringSchema, z.any().meta({ description: 'The replication group ID' }))
      .exactOptional(),
    CacheClusterId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the cache cluster' }))
      .exactOptional(),
    ServiceUpdateName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique ID of the service update' }),
      )
      .exactOptional(),
    ErrorType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The error type for requests that are not processed' }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The error message that describes the reason the request was not processed',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Update action that has failed to be processed for the corresponding apply/stop request',
  })

export type UnprocessedUpdateAction = z.infer<typeof UnprocessedUpdateActionSchema>

export const UnprocessedUpdateActionListSchema = z.array(
  z.intersection(UnprocessedUpdateActionSchema, z.any()),
)

export type UnprocessedUpdateActionList = z.infer<typeof UnprocessedUpdateActionListSchema>

export const UpdateActionResultsMessageSchema = z.object({
  ProcessedUpdateActions: z
    .intersection(
      ProcessedUpdateActionListSchema,
      z.any().meta({ description: 'Update actions that have been processed successfully' }),
    )
    .exactOptional(),
  UnprocessedUpdateActions: z
    .intersection(
      UnprocessedUpdateActionListSchema,
      z.any().meta({ description: "Update actions that haven't been processed successfully" }),
    )
    .exactOptional(),
})

export type UpdateActionResultsMessage = z.infer<typeof UpdateActionResultsMessageSchema>

export const ServiceUpdateNotFoundFaultSchema = z.any()

export type ServiceUpdateNotFoundFault = z.infer<typeof ServiceUpdateNotFoundFaultSchema>

export const GlobalReplicationGroupInfoSchema = z
  .object({
    GlobalReplicationGroupId: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the Global datastore' }))
      .exactOptional(),
    GlobalReplicationGroupMemberRole: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The role of the replication group in a Global datastore. Can be primary or secondary.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The name of the Global datastore and role of this replication group in the Global datastore.',
  })

export type GlobalReplicationGroupInfo = z.infer<typeof GlobalReplicationGroupInfoSchema>

export const PendingAutomaticFailoverStatusSchema = z.enum(['enabled', 'disabled'])

export type PendingAutomaticFailoverStatus = z.infer<typeof PendingAutomaticFailoverStatusSchema>

export const DoubleSchema = z.number()

export type Double = z.infer<typeof DoubleSchema>

export const SlotMigrationSchema = z
  .object({
    ProgressPercentage: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The percentage of the slot migration that is complete.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the progress of an online resharding operation.' })

export type SlotMigration = z.infer<typeof SlotMigrationSchema>

export const ReshardingStatusSchema = z
  .object({
    SlotMigration: z
      .intersection(
        SlotMigrationSchema,
        z.any().meta({ description: 'Represents the progress of an online resharding operation.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The status of an online resharding operation.' })

export type ReshardingStatus = z.infer<typeof ReshardingStatusSchema>

export const AuthTokenUpdateStatusSchema = z.enum(['SETTING', 'ROTATING'])

export type AuthTokenUpdateStatus = z.infer<typeof AuthTokenUpdateStatusSchema>

export const UserGroupIdSchema = z
  .string()
  .regex(/[a-zA-Z][a-zA-Z0-9\-]*/)
  .min(1)

export type UserGroupId = z.infer<typeof UserGroupIdSchema>

export const UserGroupIdListSchema = z.array(UserGroupIdSchema)

export type UserGroupIdList = z.infer<typeof UserGroupIdListSchema>

export const UserGroupsUpdateStatusSchema = z
  .object({
    UserGroupIdsToAdd: z
      .intersection(
        UserGroupIdListSchema,
        z.any().meta({ description: 'The ID of the user group to add.' }),
      )
      .exactOptional(),
    UserGroupIdsToRemove: z
      .intersection(
        UserGroupIdListSchema,
        z.any().meta({ description: 'The ID of the user group to remove.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The status of the user group update.' })

export type UserGroupsUpdateStatus = z.infer<typeof UserGroupsUpdateStatusSchema>

export const LogTypeSchema = z.enum(['slow-log', 'engine-log'])

export type LogType = z.infer<typeof LogTypeSchema>

export const DestinationTypeSchema = z.enum(['cloudwatch-logs', 'kinesis-firehose'])

export type DestinationType = z.infer<typeof DestinationTypeSchema>

export const CloudWatchLogsDestinationDetailsSchema = z
  .object({
    LogGroup: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the CloudWatch Logs log group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration details of the CloudWatch Logs destination.' })

export type CloudWatchLogsDestinationDetails = z.infer<
  typeof CloudWatchLogsDestinationDetailsSchema
>

export const KinesisFirehoseDestinationDetailsSchema = z
  .object({
    DeliveryStream: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the Kinesis Data Firehose delivery stream.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration details of the Kinesis Data Firehose destination.' })

export type KinesisFirehoseDestinationDetails = z.infer<
  typeof KinesisFirehoseDestinationDetailsSchema
>

export const DestinationDetailsSchema = z
  .object({
    CloudWatchLogsDetails: z
      .intersection(
        CloudWatchLogsDestinationDetailsSchema,
        z
          .any()
          .meta({ description: 'The configuration details of the CloudWatch Logs destination.' }),
      )
      .exactOptional(),
    KinesisFirehoseDetails: z
      .intersection(
        KinesisFirehoseDestinationDetailsSchema,
        z
          .any()
          .meta({
            description: 'The configuration details of the Kinesis Data Firehose destination.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration details of either a CloudWatch Logs destination or Kinesis Data Firehose destination.',
  })

export type DestinationDetails = z.infer<typeof DestinationDetailsSchema>

export const LogFormatSchema = z.enum(['text', 'json'])

export type LogFormat = z.infer<typeof LogFormatSchema>

export const PendingLogDeliveryConfigurationSchema = z
  .object({
    LogType: z
      .intersection(
        LogTypeSchema,
        z
          .any()
          .meta({
            description:
              'Refers to <a href="https://redis.io/commands/slowlog">slow-log</a> or engine-log..',
          }),
      )
      .exactOptional(),
    DestinationType: z
      .intersection(
        DestinationTypeSchema,
        z
          .any()
          .meta({
            description:
              'Returns the destination type, either CloudWatch Logs or Kinesis Data Firehose.',
          }),
      )
      .exactOptional(),
    DestinationDetails: z
      .intersection(
        DestinationDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Configuration details of either a CloudWatch Logs destination or Kinesis Data Firehose destination.',
          }),
      )
      .exactOptional(),
    LogFormat: z
      .intersection(
        LogFormatSchema,
        z.any().meta({ description: 'Returns the log format, either JSON or TEXT' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The log delivery configurations being modified ' })

export type PendingLogDeliveryConfiguration = z.infer<typeof PendingLogDeliveryConfigurationSchema>

export const PendingLogDeliveryConfigurationListSchema = z.array(
  PendingLogDeliveryConfigurationSchema,
)

export type PendingLogDeliveryConfigurationList = z.infer<
  typeof PendingLogDeliveryConfigurationListSchema
>

export const BooleanOptionalSchema = z.boolean()

export type BooleanOptional = z.infer<typeof BooleanOptionalSchema>

export const TransitEncryptionModeSchema = z.enum(['preferred', 'required'])

export type TransitEncryptionMode = z.infer<typeof TransitEncryptionModeSchema>

export const ClusterModeSchema = z.enum(['enabled', 'disabled', 'compatible'])

export type ClusterMode = z.infer<typeof ClusterModeSchema>

export const ReplicationGroupPendingModifiedValuesSchema = z
  .object({
    PrimaryClusterId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The primary cluster ID that is applied immediately (if <code>--apply-immediately</code> was specified), or during the next maintenance window.',
          }),
      )
      .exactOptional(),
    AutomaticFailoverStatus: z
      .intersection(
        PendingAutomaticFailoverStatusSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the status of automatic failover for this Redis replication group.',
          }),
      )
      .exactOptional(),
    Resharding: z
      .intersection(
        ReshardingStatusSchema,
        z.any().meta({ description: 'The status of an online resharding operation.' }),
      )
      .exactOptional(),
    AuthTokenStatus: z
      .intersection(
        AuthTokenUpdateStatusSchema,
        z.any().meta({ description: 'The auth token status' }),
      )
      .exactOptional(),
    UserGroups: z
      .intersection(
        UserGroupsUpdateStatusSchema,
        z.any().meta({ description: 'The user group being modified.' }),
      )
      .exactOptional(),
    LogDeliveryConfigurations: z
      .intersection(
        PendingLogDeliveryConfigurationListSchema,
        z.any().meta({ description: 'The log delivery configurations being modified ' }),
      )
      .exactOptional(),
    TransitEncryptionEnabled: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({ description: 'A flag that enables in-transit encryption when set to true.' }),
      )
      .exactOptional(),
    TransitEncryptionMode: z
      .intersection(
        TransitEncryptionModeSchema,
        z
          .any()
          .meta({
            description:
              'A setting that allows you to migrate your clients to use in-transit encryption, with no downtime.',
          }),
      )
      .exactOptional(),
    ClusterMode: z
      .intersection(
        ClusterModeSchema,
        z
          .any()
          .meta({
            description:
              'Enabled or Disabled. To modify cluster mode from Disabled to Enabled, you must first set the cluster mode to Compatible. Compatible mode allows your Redis clients to connect using both cluster mode enabled and cluster mode disabled. After you migrate all Redis clients to use cluster mode enabled, you can then complete cluster mode configuration and set the cluster mode to Enabled.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The settings to be applied to the Redis replication group, either immediately or during the next maintenance window.',
  })

export type ReplicationGroupPendingModifiedValues = z.infer<
  typeof ReplicationGroupPendingModifiedValuesSchema
>

export const ClusterIdListSchema = z.array(z.intersection(StringSchema, z.any()))

export type ClusterIdList = z.infer<typeof ClusterIdListSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const EndpointSchema = z
  .object({
    Address: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The DNS hostname of the cache node.' }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The port number that the cache engine is listening on.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the information required for client programs to connect to a cache node.',
  })

export type Endpoint = z.infer<typeof EndpointSchema>

export const NodeGroupMemberSchema = z
  .object({
    CacheClusterId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of the cluster to which the node belongs.' }),
      )
      .exactOptional(),
    CacheNodeId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the node within its cluster. A node ID is a numeric identifier (0001, 0002, etc.).',
          }),
      )
      .exactOptional(),
    ReadEndpoint: z
      .intersection(
        EndpointSchema,
        z
          .any()
          .meta({
            description:
              'The information required for client programs to connect to a node for read operations. The read endpoint is only applicable on Redis (cluster mode disabled) clusters.',
          }),
      )
      .exactOptional(),
    PreferredAvailabilityZone: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The name of the Availability Zone in which the node is located.' }),
      )
      .exactOptional(),
    PreferredOutpostArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The outpost ARN of the node group member.' }),
      )
      .exactOptional(),
    CurrentRole: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The role that is currently assigned to the node - <code>primary</code> or <code>replica</code>. This member is only applicable for Redis (cluster mode disabled) replication groups.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a single node within a node group (shard).' })

export type NodeGroupMember = z.infer<typeof NodeGroupMemberSchema>

export const NodeGroupMemberListSchema = z.array(z.intersection(NodeGroupMemberSchema, z.any()))

export type NodeGroupMemberList = z.infer<typeof NodeGroupMemberListSchema>

export const NodeGroupSchema = z
  .object({
    NodeGroupId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the node group (shard). A Redis (cluster mode disabled) replication group contains only 1 node group; therefore, the node group ID is 0001. A Redis (cluster mode enabled) replication group contains 1 to 90 node groups numbered 0001 to 0090. Optionally, the user can provide the id for a node group. ',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The current state of this replication group - <code>creating</code>, <code>available</code>, <code>modifying</code>, <code>deleting</code>.',
          }),
      )
      .exactOptional(),
    PrimaryEndpoint: z
      .intersection(
        EndpointSchema,
        z
          .any()
          .meta({ description: 'The endpoint of the primary node in this node group (shard).' }),
      )
      .exactOptional(),
    ReaderEndpoint: z
      .intersection(
        EndpointSchema,
        z
          .any()
          .meta({ description: 'The endpoint of the replica nodes in this node group (shard).' }),
      )
      .exactOptional(),
    Slots: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The keyspace for this node group (shard).' }),
      )
      .exactOptional(),
    NodeGroupMembers: z
      .intersection(
        NodeGroupMemberListSchema,
        z
          .any()
          .meta({
            description:
              'A list containing information about individual nodes within the node group (shard).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a collection of cache nodes in a replication group. One node in the node group is the read/write primary node. All the other nodes are read-only Replica nodes.',
  })

export type NodeGroup = z.infer<typeof NodeGroupSchema>

export const NodeGroupListSchema = z.array(z.intersection(NodeGroupSchema, z.any()))

export type NodeGroupList = z.infer<typeof NodeGroupListSchema>

export const AutomaticFailoverStatusSchema = z.enum([
  'enabled',
  'disabled',
  'enabling',
  'disabling',
])

export type AutomaticFailoverStatus = z.infer<typeof AutomaticFailoverStatusSchema>

export const MultiAZStatusSchema = z.enum(['enabled', 'disabled'])

export type MultiAZStatus = z.infer<typeof MultiAZStatusSchema>

export const IntegerOptionalSchema = z.int()

export type IntegerOptional = z.infer<typeof IntegerOptionalSchema>

export const TStampSchema = z.iso.datetime({ offset: true })

export type TStamp = z.infer<typeof TStampSchema>

export const ReplicationGroupOutpostArnListSchema = z.array(z.intersection(StringSchema, z.any()))

export type ReplicationGroupOutpostArnList = z.infer<typeof ReplicationGroupOutpostArnListSchema>

export const LogDeliveryConfigurationStatusSchema = z.enum([
  'active',
  'enabling',
  'modifying',
  'disabling',
  'error',
])

export type LogDeliveryConfigurationStatus = z.infer<typeof LogDeliveryConfigurationStatusSchema>

export const LogDeliveryConfigurationSchema = z
  .object({
    LogType: z
      .intersection(
        LogTypeSchema,
        z
          .any()
          .meta({
            description:
              'Refers to <a href="https://redis.io/commands/slowlog">slow-log</a> or engine-log.',
          }),
      )
      .exactOptional(),
    DestinationType: z
      .intersection(
        DestinationTypeSchema,
        z
          .any()
          .meta({
            description:
              'Returns the destination type, either <code>cloudwatch-logs</code> or <code>kinesis-firehose</code>.',
          }),
      )
      .exactOptional(),
    DestinationDetails: z
      .intersection(
        DestinationDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Configuration details of either a CloudWatch Logs destination or Kinesis Data Firehose destination.',
          }),
      )
      .exactOptional(),
    LogFormat: z
      .intersection(
        LogFormatSchema,
        z.any().meta({ description: 'Returns the log format, either JSON or TEXT.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        LogDeliveryConfigurationStatusSchema,
        z
          .any()
          .meta({
            description:
              'Returns the log delivery configuration status. Values are one of <code>enabling</code> | <code>disabling</code> | <code>modifying</code> | <code>active</code> | <code>error</code> ',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'Returns an error message for the log delivery configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returns the destination, format and type of the logs. ' })

export type LogDeliveryConfiguration = z.infer<typeof LogDeliveryConfigurationSchema>

export const LogDeliveryConfigurationListSchema = z.array(
  z.intersection(LogDeliveryConfigurationSchema, z.any()),
)

export type LogDeliveryConfigurationList = z.infer<typeof LogDeliveryConfigurationListSchema>

export const DataTieringStatusSchema = z.enum(['enabled', 'disabled'])

export type DataTieringStatus = z.infer<typeof DataTieringStatusSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const NetworkTypeSchema = z.enum(['ipv4', 'ipv6', 'dual_stack'])

export type NetworkType = z.infer<typeof NetworkTypeSchema>

export const IpDiscoverySchema = z.enum(['ipv4', 'ipv6'])

export type IpDiscovery = z.infer<typeof IpDiscoverySchema>

export const ReplicationGroupSchema = z
  .object({
    ReplicationGroupId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier for the replication group.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The user supplied description of the replication group.' }),
      )
      .exactOptional(),
    GlobalReplicationGroupInfo: z
      .intersection(
        GlobalReplicationGroupInfoSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Global datastore and role of this replication group in the Global datastore.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The current state of this replication group - <code>creating</code>, <code>available</code>, <code>modifying</code>, <code>deleting</code>, <code>create-failed</code>, <code>snapshotting</code>.',
          }),
      )
      .exactOptional(),
    PendingModifiedValues: z
      .intersection(
        ReplicationGroupPendingModifiedValuesSchema,
        z
          .any()
          .meta({
            description:
              'A group of settings to be applied to the replication group, either immediately or during the next maintenance window.',
          }),
      )
      .exactOptional(),
    MemberClusters: z
      .intersection(
        ClusterIdListSchema,
        z
          .any()
          .meta({
            description:
              'The names of all the cache clusters that are part of this replication group.',
          }),
      )
      .exactOptional(),
    NodeGroups: z
      .intersection(
        NodeGroupListSchema,
        z
          .any()
          .meta({
            description:
              'A list of node groups in this replication group. For Redis (cluster mode disabled) replication groups, this is a single-element list. For Redis (cluster mode enabled) replication groups, the list contains an entry for each node group (shard).',
          }),
      )
      .exactOptional(),
    SnapshottingClusterId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The cluster ID that is used as the daily snapshot source for the replication group.',
          }),
      )
      .exactOptional(),
    AutomaticFailover: z
      .intersection(
        AutomaticFailoverStatusSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the status of automatic failover for this Redis replication group.',
          }),
      )
      .exactOptional(),
    MultiAZ: z
      .intersection(
        MultiAZStatusSchema,
        z
          .any()
          .meta({
            description:
              'A flag indicating if you have Multi-AZ enabled to enhance fault tolerance. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/AutoFailover.html">Minimizing Downtime: Multi-AZ</a> ',
          }),
      )
      .exactOptional(),
    ConfigurationEndpoint: z
      .intersection(
        EndpointSchema,
        z
          .any()
          .meta({
            description:
              'The configuration endpoint for this replication group. Use the configuration endpoint to connect to this replication group.',
          }),
      )
      .exactOptional(),
    SnapshotRetentionLimit: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of days for which ElastiCache retains automatic cluster snapshots before deleting them. For example, if you set <code>SnapshotRetentionLimit</code> to 5, a snapshot that was taken today is retained for 5 days before being deleted.</p> <important> <p> If the value of <code>SnapshotRetentionLimit</code> is set to zero (0), backups are turned off.</p> </important>',
          }),
      )
      .exactOptional(),
    SnapshotWindow: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The daily time range (in UTC) during which ElastiCache begins taking a daily snapshot of your node group (shard).</p> <p>Example: <code>05:00-09:00</code> </p> <p>If you do not specify this parameter, ElastiCache automatically chooses an appropriate time range.</p> <note> <p>This parameter is only valid if the <code>Engine</code> parameter is <code>redis</code>.</p> </note>',
          }),
      )
      .exactOptional(),
    ClusterEnabled: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>A flag indicating whether or not this replication group is cluster enabled; i.e., whether its data can be partitioned across multiple shards (API/CLI: node groups).</p> <p>Valid values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    CacheNodeType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the compute and memory capacity node type for each node in the replication group.',
          }),
      )
      .exactOptional(),
    AuthTokenEnabled: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>A flag that enables using an <code>AuthToken</code> (password) when issuing Redis commands.</p> <p>Default: <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    AuthTokenLastModifiedDate: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The date the auth token was last modified' }),
      )
      .exactOptional(),
    TransitEncryptionEnabled: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>A flag that enables in-transit encryption when set to <code>true</code>.</p> <p> <b>Required:</b> Only available when creating a replication group in an Amazon VPC using redis version <code>3.2.6</code>, <code>4.x</code> or later.</p> <p>Default: <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    AtRestEncryptionEnabled: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>A flag that enables encryption at-rest when set to <code>true</code>.</p> <p>You cannot modify the value of <code>AtRestEncryptionEnabled</code> after the cluster is created. To enable encryption at-rest on a cluster you must set <code>AtRestEncryptionEnabled</code> to <code>true</code> when you create a cluster.</p> <p> <b>Required:</b> Only available when creating a replication group in an Amazon VPC using redis version <code>3.2.6</code>, <code>4.x</code> or later.</p> <p>Default: <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    MemberClustersOutpostArns: z
      .intersection(
        ReplicationGroupOutpostArnListSchema,
        z
          .any()
          .meta({ description: "The outpost ARNs of the replication group's member clusters." }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ID of the KMS key used to encrypt the disk in the cluster.' }),
      )
      .exactOptional(),
    ARN: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN (Amazon Resource Name) of the replication group.' }),
      )
      .exactOptional(),
    UserGroupIds: z
      .intersection(
        UserGroupIdListSchema,
        z
          .any()
          .meta({ description: 'The ID of the user group associated to the replication group.' }),
      )
      .exactOptional(),
    LogDeliveryConfigurations: z
      .intersection(
        LogDeliveryConfigurationListSchema,
        z.any().meta({ description: 'Returns the destination, format and type of the logs. ' }),
      )
      .exactOptional(),
    ReplicationGroupCreateTime: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The date and time when the cluster was created.' }),
      )
      .exactOptional(),
    DataTiering: z
      .intersection(
        DataTieringStatusSchema,
        z
          .any()
          .meta({
            description:
              'Enables data tiering. Data tiering is only supported for replication groups using the r6gd node type. This parameter must be set to true when using r6gd nodes. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/data-tiering.html">Data tiering</a>.',
          }),
      )
      .exactOptional(),
    AutoMinorVersionUpgrade: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'If you are running Redis engine version 6.0 or later, set this parameter to yes if you want to opt-in to the next auto minor version upgrade campaign. This parameter is disabled for previous versions. ',
          }),
      )
      .exactOptional(),
    NetworkType: z
      .intersection(
        NetworkTypeSchema,
        z
          .any()
          .meta({
            description:
              'Must be either <code>ipv4</code> | <code>ipv6</code> | <code>dual_stack</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
          }),
      )
      .exactOptional(),
    IpDiscovery: z
      .intersection(
        IpDiscoverySchema,
        z
          .any()
          .meta({
            description:
              'The network type you choose when modifying a cluster, either <code>ipv4</code> | <code>ipv6</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
          }),
      )
      .exactOptional(),
    TransitEncryptionMode: z
      .intersection(
        TransitEncryptionModeSchema,
        z
          .any()
          .meta({
            description:
              'A setting that allows you to migrate your clients to use in-transit encryption, with no downtime.',
          }),
      )
      .exactOptional(),
    ClusterMode: z
      .intersection(
        ClusterModeSchema,
        z
          .any()
          .meta({
            description:
              'Enabled or Disabled. To modify cluster mode from Disabled to Enabled, you must first set the cluster mode to Compatible. Compatible mode allows your Redis clients to connect using both cluster mode enabled and cluster mode disabled. After you migrate all Redis clients to use cluster mode enabled, you can then complete cluster mode configuration and set the cluster mode to Enabled.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains all of the attributes of a specific Redis replication group.' })

export type ReplicationGroup = z.infer<typeof ReplicationGroupSchema>

export const CompleteMigrationResponseSchema = z.object({
  ReplicationGroup: ReplicationGroupSchema.exactOptional(),
})

export type CompleteMigrationResponse = z.infer<typeof CompleteMigrationResponseSchema>

export const ReplicationGroupNotUnderMigrationFaultSchema = z.any()

export type ReplicationGroupNotUnderMigrationFault = z.infer<
  typeof ReplicationGroupNotUnderMigrationFaultSchema
>

export const AllowedNodeGroupIdSchema = z.string().regex(/\d+/).min(1).max(4)

export type AllowedNodeGroupId = z.infer<typeof AllowedNodeGroupIdSchema>

export const AvailabilityZonesListSchema = z.array(z.intersection(StringSchema, z.any()))

export type AvailabilityZonesList = z.infer<typeof AvailabilityZonesListSchema>

export const OutpostArnsListSchema = z.array(z.intersection(StringSchema, z.any()))

export type OutpostArnsList = z.infer<typeof OutpostArnsListSchema>

export const NodeGroupConfigurationSchema = z
  .object({
    NodeGroupId: z
      .intersection(
        AllowedNodeGroupIdSchema,
        z
          .any()
          .meta({
            description:
              'Either the ElastiCache for Redis supplied 4-digit id or a user supplied id for the node group these configuration values apply to.',
          }),
      )
      .exactOptional(),
    Slots: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>A string that specifies the keyspace for a particular node group. Keyspaces range from 0 to 16,383. The string is in the format <code>startkey-endkey</code>.</p> <p>Example: <code>"0-3999"</code> </p>',
          }),
      )
      .exactOptional(),
    ReplicaCount: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({ description: 'The number of read replica nodes in this node group (shard).' }),
      )
      .exactOptional(),
    PrimaryAvailabilityZone: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Availability Zone where the primary node of this node group (shard) is launched.',
          }),
      )
      .exactOptional(),
    ReplicaAvailabilityZones: z
      .intersection(
        AvailabilityZonesListSchema,
        z
          .any()
          .meta({
            description:
              'A list of Availability Zones to be used for the read replicas. The number of Availability Zones in this list must match the value of <code>ReplicaCount</code> or <code>ReplicasPerNodeGroup</code> if not specified.',
          }),
      )
      .exactOptional(),
    PrimaryOutpostArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The outpost ARN of the primary node.' }),
      )
      .exactOptional(),
    ReplicaOutpostArns: z
      .intersection(
        OutpostArnsListSchema,
        z.any().meta({ description: 'The outpost ARN of the node replicas.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Node group (shard) configuration options. Each node group (shard) configuration has the following: <code>Slots</code>, <code>PrimaryAvailabilityZone</code>, <code>ReplicaAvailabilityZones</code>, <code>ReplicaCount</code>.',
  })

export type NodeGroupConfiguration = z.infer<typeof NodeGroupConfigurationSchema>

export const NodeSnapshotSchema = z
  .object({
    CacheClusterId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A unique identifier for the source cluster.' }),
      )
      .exactOptional(),
    NodeGroupId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A unique identifier for the source node group (shard).' }),
      )
      .exactOptional(),
    CacheNodeId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The cache node identifier for the node in the source cluster.' }),
      )
      .exactOptional(),
    NodeGroupConfiguration: z
      .intersection(
        NodeGroupConfigurationSchema,
        z.any().meta({ description: 'The configuration for the source node group (shard).' }),
      )
      .exactOptional(),
    CacheSize: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The size of the cache on the source cache node.' }),
      )
      .exactOptional(),
    CacheNodeCreateTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description: 'The date and time when the cache node was created in the source cluster.',
          }),
      )
      .exactOptional(),
    SnapshotCreateTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              "The date and time when the source node's metadata and cache data set was obtained for the snapshot.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents an individual cache node in a snapshot of a cluster.' })

export type NodeSnapshot = z.infer<typeof NodeSnapshotSchema>

export const NodeSnapshotListSchema = z.array(z.intersection(NodeSnapshotSchema, z.any()))

export type NodeSnapshotList = z.infer<typeof NodeSnapshotListSchema>

export const SnapshotSchema = z
  .object({
    SnapshotName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of a snapshot. For an automatic snapshot, the name is system-generated. For a manual snapshot, this is the user-provided name.',
          }),
      )
      .exactOptional(),
    ReplicationGroupId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique identifier of the source replication group.' }),
      )
      .exactOptional(),
    ReplicationGroupDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A description of the source replication group.' }),
      )
      .exactOptional(),
    CacheClusterId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The user-supplied identifier of the source cluster.' }),
      )
      .exactOptional(),
    SnapshotStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The status of the snapshot. Valid values: <code>creating</code> | <code>available</code> | <code>restoring</code> | <code>copying</code> | <code>deleting</code>.',
          }),
      )
      .exactOptional(),
    SnapshotSource: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the snapshot is from an automatic backup (<code>automated</code>) or was created manually (<code>manual</code>).',
          }),
      )
      .exactOptional(),
    CacheNodeType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the compute and memory capacity node type for the source cluster.</p> <p>The following node types are supported by ElastiCache. Generally speaking, the current generation types provide more memory and computational power at lower cost when compared to their equivalent previous generation counterparts.</p> <ul> <li> <p>General purpose:</p> <ul> <li> <p>Current generation: </p> <p> <b>M6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward): <code>cache.m6g.large</code>, <code>cache.m6g.xlarge</code>, <code>cache.m6g.2xlarge</code>, <code>cache.m6g.4xlarge</code>, <code>cache.m6g.8xlarge</code>, <code>cache.m6g.12xlarge</code>, <code>cache.m6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>M5 node types:</b> <code>cache.m5.large</code>, <code>cache.m5.xlarge</code>, <code>cache.m5.2xlarge</code>, <code>cache.m5.4xlarge</code>, <code>cache.m5.12xlarge</code>, <code>cache.m5.24xlarge</code> </p> <p> <b>M4 node types:</b> <code>cache.m4.large</code>, <code>cache.m4.xlarge</code>, <code>cache.m4.2xlarge</code>, <code>cache.m4.4xlarge</code>, <code>cache.m4.10xlarge</code> </p> <p> <b>T4g node types</b> (available only for Redis engine version 5.0.6 onward and Memcached engine version 1.5.16 onward): <code>cache.t4g.micro</code>, <code>cache.t4g.small</code>, <code>cache.t4g.medium</code> </p> <p> <b>T3 node types:</b> <code>cache.t3.micro</code>, <code>cache.t3.small</code>, <code>cache.t3.medium</code> </p> <p> <b>T2 node types:</b> <code>cache.t2.micro</code>, <code>cache.t2.small</code>, <code>cache.t2.medium</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>T1 node types:</b> <code>cache.t1.micro</code> </p> <p> <b>M1 node types:</b> <code>cache.m1.small</code>, <code>cache.m1.medium</code>, <code>cache.m1.large</code>, <code>cache.m1.xlarge</code> </p> <p> <b>M3 node types:</b> <code>cache.m3.medium</code>, <code>cache.m3.large</code>, <code>cache.m3.xlarge</code>, <code>cache.m3.2xlarge</code> </p> </li> </ul> </li> <li> <p>Compute optimized:</p> <ul> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>C1 node types:</b> <code>cache.c1.xlarge</code> </p> </li> </ul> </li> <li> <p>Memory optimized:</p> <ul> <li> <p>Current generation: </p> <p> <b>R6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward).</p> <p> <code>cache.r6g.large</code>, <code>cache.r6g.xlarge</code>, <code>cache.r6g.2xlarge</code>, <code>cache.r6g.4xlarge</code>, <code>cache.r6g.8xlarge</code>, <code>cache.r6g.12xlarge</code>, <code>cache.r6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>R5 node types:</b> <code>cache.r5.large</code>, <code>cache.r5.xlarge</code>, <code>cache.r5.2xlarge</code>, <code>cache.r5.4xlarge</code>, <code>cache.r5.12xlarge</code>, <code>cache.r5.24xlarge</code> </p> <p> <b>R4 node types:</b> <code>cache.r4.large</code>, <code>cache.r4.xlarge</code>, <code>cache.r4.2xlarge</code>, <code>cache.r4.4xlarge</code>, <code>cache.r4.8xlarge</code>, <code>cache.r4.16xlarge</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>M2 node types:</b> <code>cache.m2.xlarge</code>, <code>cache.m2.2xlarge</code>, <code>cache.m2.4xlarge</code> </p> <p> <b>R3 node types:</b> <code>cache.r3.large</code>, <code>cache.r3.xlarge</code>, <code>cache.r3.2xlarge</code>, <code>cache.r3.4xlarge</code>, <code>cache.r3.8xlarge</code> </p> </li> </ul> </li> </ul> <p> <b>Additional node type info</b> </p> <ul> <li> <p>All current generation instance types are created in Amazon VPC by default.</p> </li> <li> <p>Redis append-only files (AOF) are not supported for T1 or T2 instances.</p> </li> <li> <p>Redis Multi-AZ with automatic failover is not supported on T1 instances.</p> </li> <li> <p>Redis configuration variables <code>appendonly</code> and <code>appendfsync</code> are not supported on Redis version 2.8.22 and later.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Engine: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the cache engine (<code>memcached</code> or <code>redis</code>) used by the source cluster.',
          }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The version of the cache engine version that is used by the source cluster.',
          }),
      )
      .exactOptional(),
    NumCacheNodes: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of cache nodes in the source cluster.</p> <p>For clusters running Redis, this value must be 1. For clusters running Memcached, this value must be between 1 and 40.</p>',
          }),
      )
      .exactOptional(),
    PreferredAvailabilityZone: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Availability Zone in which the source cluster is located.',
          }),
      )
      .exactOptional(),
    PreferredOutpostArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN (Amazon Resource Name) of the preferred outpost.' }),
      )
      .exactOptional(),
    CacheClusterCreateTime: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The date and time when the source cluster was created.' }),
      )
      .exactOptional(),
    PreferredMaintenanceWindow: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the weekly time range during which maintenance on the cluster is performed. It is specified as a range in the format ddd:hh24:mi-ddd:hh24:mi (24H Clock UTC). The minimum maintenance window is a 60 minute period.</p> <p>Valid values for <code>ddd</code> are:</p> <ul> <li> <p> <code>sun</code> </p> </li> <li> <p> <code>mon</code> </p> </li> <li> <p> <code>tue</code> </p> </li> <li> <p> <code>wed</code> </p> </li> <li> <p> <code>thu</code> </p> </li> <li> <p> <code>fri</code> </p> </li> <li> <p> <code>sat</code> </p> </li> </ul> <p>Example: <code>sun:23:00-mon:01:30</code> </p>',
          }),
      )
      .exactOptional(),
    TopicArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) for the topic used by the source cluster for publishing notifications.',
          }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({ description: 'The port number used by each cache nodes in the source cluster.' }),
      )
      .exactOptional(),
    CacheParameterGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The cache parameter group that is associated with the source cluster.',
          }),
      )
      .exactOptional(),
    CacheSubnetGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The name of the cache subnet group associated with the source cluster.',
          }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Virtual Private Cloud identifier (VPC ID) of the cache subnet group for the source cluster.',
          }),
      )
      .exactOptional(),
    AutoMinorVersionUpgrade: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              ' If you are running Redis engine version 6.0 or later, set this parameter to yes if you want to opt-in to the next auto minor version upgrade campaign. This parameter is disabled for previous versions.  ',
          }),
      )
      .exactOptional(),
    SnapshotRetentionLimit: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>For an automatic snapshot, the number of days for which ElastiCache retains the snapshot before deleting it.</p> <p>For manual snapshots, this field reflects the <code>SnapshotRetentionLimit</code> for the source cluster when the snapshot was created. This field is otherwise ignored: Manual snapshots do not expire, and can only be deleted using the <code>DeleteSnapshot</code> operation. </p> <p> <b>Important</b> If the value of SnapshotRetentionLimit is set to zero (0), backups are turned off.</p>',
          }),
      )
      .exactOptional(),
    SnapshotWindow: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The daily time range during which ElastiCache takes daily snapshots of the source cluster.',
          }),
      )
      .exactOptional(),
    NumNodeGroups: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The number of node groups (shards) in this snapshot. When restoring from a snapshot, the number of node groups (shards) in the snapshot and in the restored replication group must be the same.',
          }),
      )
      .exactOptional(),
    AutomaticFailover: z
      .intersection(
        AutomaticFailoverStatusSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the status of automatic failover for the source Redis replication group.',
          }),
      )
      .exactOptional(),
    NodeSnapshots: z
      .intersection(
        NodeSnapshotListSchema,
        z.any().meta({ description: 'A list of the cache nodes in the source cluster.' }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of the KMS key used to encrypt the snapshot.' }),
      )
      .exactOptional(),
    ARN: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN (Amazon Resource Name) of the snapshot.' }),
      )
      .exactOptional(),
    DataTiering: z
      .intersection(
        DataTieringStatusSchema,
        z
          .any()
          .meta({
            description:
              'Enables data tiering. Data tiering is only supported for replication groups using the r6gd node type. This parameter must be set to true when using r6gd nodes. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/data-tiering.html">Data tiering</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a copy of an entire Redis cluster as of the time when the snapshot was taken.',
  })

export type Snapshot = z.infer<typeof SnapshotSchema>

export const CopySnapshotResultSchema = z.object({ Snapshot: SnapshotSchema.exactOptional() })

export type CopySnapshotResult = z.infer<typeof CopySnapshotResultSchema>

export const SnapshotAlreadyExistsFaultSchema = z.any()

export type SnapshotAlreadyExistsFault = z.infer<typeof SnapshotAlreadyExistsFaultSchema>

export const SnapshotQuotaExceededFaultSchema = z.any()

export type SnapshotQuotaExceededFault = z.infer<typeof SnapshotQuotaExceededFaultSchema>

export const InvalidSnapshotStateFaultSchema = z.any()

export type InvalidSnapshotStateFault = z.infer<typeof InvalidSnapshotStateFaultSchema>

export const CacheNodeIdsListSchema = z.array(z.intersection(StringSchema, z.any()))

export type CacheNodeIdsList = z.infer<typeof CacheNodeIdsListSchema>

export const PendingModifiedValuesSchema = z
  .object({
    NumCacheNodes: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The new number of cache nodes for the cluster.</p> <p>For clusters running Redis, this value must be 1. For clusters running Memcached, this value must be between 1 and 40.</p>',
          }),
      )
      .exactOptional(),
    CacheNodeIdsToRemove: z
      .intersection(
        CacheNodeIdsListSchema,
        z
          .any()
          .meta({
            description:
              'A list of cache node IDs that are being removed (or will be removed) from the cluster. A node ID is a 4-digit numeric identifier (0001, 0002, etc.).',
          }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The new cache engine version that the cluster runs.' }),
      )
      .exactOptional(),
    CacheNodeType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The cache node type that this cluster or replication group is scaled to.',
          }),
      )
      .exactOptional(),
    AuthTokenStatus: z
      .intersection(
        AuthTokenUpdateStatusSchema,
        z.any().meta({ description: 'The auth token status' }),
      )
      .exactOptional(),
    LogDeliveryConfigurations: z
      .intersection(
        PendingLogDeliveryConfigurationListSchema,
        z.any().meta({ description: 'The log delivery configurations being modified ' }),
      )
      .exactOptional(),
    TransitEncryptionEnabled: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({ description: 'A flag that enables in-transit encryption when set to true.' }),
      )
      .exactOptional(),
    TransitEncryptionMode: z
      .intersection(
        TransitEncryptionModeSchema,
        z
          .any()
          .meta({
            description:
              'A setting that allows you to migrate your clients to use in-transit encryption, with no downtime.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A group of settings that are applied to the cluster in the future, or that are currently being applied.',
  })

export type PendingModifiedValues = z.infer<typeof PendingModifiedValuesSchema>

export const NotificationConfigurationSchema = z
  .object({
    TopicArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) that identifies the topic.' }),
      )
      .exactOptional(),
    TopicStatus: z
      .intersection(StringSchema, z.any().meta({ description: 'The current state of the topic.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a notification topic and its status. Notification topics are used for publishing ElastiCache events to subscribers using Amazon Simple Notification Service (SNS).',
  })

export type NotificationConfiguration = z.infer<typeof NotificationConfigurationSchema>

export const CacheSecurityGroupMembershipSchema = z
  .object({
    CacheSecurityGroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the cache security group.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The membership status in the cache security group. The status changes when a cache security group is modified, or when the cache security groups assigned to a cluster are modified.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: "Represents a cluster's status within a particular cache security group." })

export type CacheSecurityGroupMembership = z.infer<typeof CacheSecurityGroupMembershipSchema>

export const CacheSecurityGroupMembershipListSchema = z.array(
  z.intersection(CacheSecurityGroupMembershipSchema, z.any()),
)

export type CacheSecurityGroupMembershipList = z.infer<
  typeof CacheSecurityGroupMembershipListSchema
>

export const CacheParameterGroupStatusSchema = z
  .object({
    CacheParameterGroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the cache parameter group.' }),
      )
      .exactOptional(),
    ParameterApplyStatus: z
      .intersection(StringSchema, z.any().meta({ description: 'The status of parameter updates.' }))
      .exactOptional(),
    CacheNodeIdsToReboot: z
      .intersection(
        CacheNodeIdsListSchema,
        z
          .any()
          .meta({
            description:
              'A list of the cache node IDs which need to be rebooted for parameter changes to be applied. A node ID is a numeric identifier (0001, 0002, etc.).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Status of the cache parameter group.' })

export type CacheParameterGroupStatus = z.infer<typeof CacheParameterGroupStatusSchema>

export const CacheNodeSchema = z
  .object({
    CacheNodeId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The cache node identifier. A node ID is a numeric identifier (0001, 0002, etc.). The combination of cluster ID and node ID uniquely identifies every cache node used in a customer's Amazon account.",
          }),
      )
      .exactOptional(),
    CacheNodeStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The current state of this cache node, one of the following values: <code>available</code>, <code>creating</code>, <code>rebooting</code>, or <code>deleting</code>.',
          }),
      )
      .exactOptional(),
    CacheNodeCreateTime: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The date and time when the cache node was created.' }),
      )
      .exactOptional(),
    Endpoint: z
      .intersection(
        EndpointSchema,
        z.any().meta({ description: 'The hostname for connecting to this cache node.' }),
      )
      .exactOptional(),
    ParameterGroupStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The status of the parameter group applied to this cache node.' }),
      )
      .exactOptional(),
    SourceCacheNodeId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the primary node to which this read replica node is synchronized. If this field is empty, this node is not associated with a primary cluster.',
          }),
      )
      .exactOptional(),
    CustomerAvailabilityZone: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The Availability Zone where this node was created and now resides.',
          }),
      )
      .exactOptional(),
    CustomerOutpostArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The customer outpost ARN of the cache node.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Represents an individual cache node within a cluster. Each cache node runs its own instance of the cluster\'s protocol-compliant caching software - either Memcached or Redis.</p> <p>The following node types are supported by ElastiCache. Generally speaking, the current generation types provide more memory and computational power at lower cost when compared to their equivalent previous generation counterparts.</p> <ul> <li> <p>General purpose:</p> <ul> <li> <p>Current generation: </p> <p> <b>M6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward): <code>cache.m6g.large</code>, <code>cache.m6g.xlarge</code>, <code>cache.m6g.2xlarge</code>, <code>cache.m6g.4xlarge</code>, <code>cache.m6g.8xlarge</code>, <code>cache.m6g.12xlarge</code>, <code>cache.m6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>M5 node types:</b> <code>cache.m5.large</code>, <code>cache.m5.xlarge</code>, <code>cache.m5.2xlarge</code>, <code>cache.m5.4xlarge</code>, <code>cache.m5.12xlarge</code>, <code>cache.m5.24xlarge</code> </p> <p> <b>M4 node types:</b> <code>cache.m4.large</code>, <code>cache.m4.xlarge</code>, <code>cache.m4.2xlarge</code>, <code>cache.m4.4xlarge</code>, <code>cache.m4.10xlarge</code> </p> <p> <b>T4g node types</b> (available only for Redis engine version 5.0.6 onward and Memcached engine version 1.5.16 onward): <code>cache.t4g.micro</code>, <code>cache.t4g.small</code>, <code>cache.t4g.medium</code> </p> <p> <b>T3 node types:</b> <code>cache.t3.micro</code>, <code>cache.t3.small</code>, <code>cache.t3.medium</code> </p> <p> <b>T2 node types:</b> <code>cache.t2.micro</code>, <code>cache.t2.small</code>, <code>cache.t2.medium</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>T1 node types:</b> <code>cache.t1.micro</code> </p> <p> <b>M1 node types:</b> <code>cache.m1.small</code>, <code>cache.m1.medium</code>, <code>cache.m1.large</code>, <code>cache.m1.xlarge</code> </p> <p> <b>M3 node types:</b> <code>cache.m3.medium</code>, <code>cache.m3.large</code>, <code>cache.m3.xlarge</code>, <code>cache.m3.2xlarge</code> </p> </li> </ul> </li> <li> <p>Compute optimized:</p> <ul> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>C1 node types:</b> <code>cache.c1.xlarge</code> </p> </li> </ul> </li> <li> <p>Memory optimized:</p> <ul> <li> <p>Current generation: </p> <p> <b>R6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward).</p> <p> <code>cache.r6g.large</code>, <code>cache.r6g.xlarge</code>, <code>cache.r6g.2xlarge</code>, <code>cache.r6g.4xlarge</code>, <code>cache.r6g.8xlarge</code>, <code>cache.r6g.12xlarge</code>, <code>cache.r6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>R5 node types:</b> <code>cache.r5.large</code>, <code>cache.r5.xlarge</code>, <code>cache.r5.2xlarge</code>, <code>cache.r5.4xlarge</code>, <code>cache.r5.12xlarge</code>, <code>cache.r5.24xlarge</code> </p> <p> <b>R4 node types:</b> <code>cache.r4.large</code>, <code>cache.r4.xlarge</code>, <code>cache.r4.2xlarge</code>, <code>cache.r4.4xlarge</code>, <code>cache.r4.8xlarge</code>, <code>cache.r4.16xlarge</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>M2 node types:</b> <code>cache.m2.xlarge</code>, <code>cache.m2.2xlarge</code>, <code>cache.m2.4xlarge</code> </p> <p> <b>R3 node types:</b> <code>cache.r3.large</code>, <code>cache.r3.xlarge</code>, <code>cache.r3.2xlarge</code>, <code>cache.r3.4xlarge</code>, <code>cache.r3.8xlarge</code> </p> </li> </ul> </li> </ul> <p> <b>Additional node type info</b> </p> <ul> <li> <p>All current generation instance types are created in Amazon VPC by default.</p> </li> <li> <p>Redis append-only files (AOF) are not supported for T1 or T2 instances.</p> </li> <li> <p>Redis Multi-AZ with automatic failover is not supported on T1 instances.</p> </li> <li> <p>Redis configuration variables <code>appendonly</code> and <code>appendfsync</code> are not supported on Redis version 2.8.22 and later.</p> </li> </ul>',
  })

export type CacheNode = z.infer<typeof CacheNodeSchema>

export const CacheNodeListSchema = z.array(z.intersection(CacheNodeSchema, z.any()))

export type CacheNodeList = z.infer<typeof CacheNodeListSchema>

export const SecurityGroupMembershipSchema = z
  .object({
    SecurityGroupId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier of the cache security group.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The status of the cache security group membership. The status changes whenever a cache security group is modified, or when the cache security groups assigned to a cluster are modified.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a single cache security group and its status.' })

export type SecurityGroupMembership = z.infer<typeof SecurityGroupMembershipSchema>

export const SecurityGroupMembershipListSchema = z.array(SecurityGroupMembershipSchema)

export type SecurityGroupMembershipList = z.infer<typeof SecurityGroupMembershipListSchema>

export const CacheClusterSchema = z
  .object({
    CacheClusterId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The user-supplied identifier of the cluster. This identifier is a unique key that identifies a cluster.',
          }),
      )
      .exactOptional(),
    ConfigurationEndpoint: z
      .intersection(
        EndpointSchema,
        z
          .any()
          .meta({
            description:
              '<p>Represents a Memcached cluster endpoint which can be used by an application to connect to any node in the cluster. The configuration endpoint will always have <code>.cfg</code> in it.</p> <p>Example: <code>mem-3.9dvc4r<u>.cfg</u>.usw2.cache.amazonaws.com:11211</code> </p>',
          }),
      )
      .exactOptional(),
    ClientDownloadLandingPage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The URL of the web page where you can download the latest ElastiCache client library.',
          }),
      )
      .exactOptional(),
    CacheNodeType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the compute and memory capacity node type for the cluster.</p> <p>The following node types are supported by ElastiCache. Generally speaking, the current generation types provide more memory and computational power at lower cost when compared to their equivalent previous generation counterparts.</p> <ul> <li> <p>General purpose:</p> <ul> <li> <p>Current generation: </p> <p> <b>M6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward): <code>cache.m6g.large</code>, <code>cache.m6g.xlarge</code>, <code>cache.m6g.2xlarge</code>, <code>cache.m6g.4xlarge</code>, <code>cache.m6g.8xlarge</code>, <code>cache.m6g.12xlarge</code>, <code>cache.m6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>M5 node types:</b> <code>cache.m5.large</code>, <code>cache.m5.xlarge</code>, <code>cache.m5.2xlarge</code>, <code>cache.m5.4xlarge</code>, <code>cache.m5.12xlarge</code>, <code>cache.m5.24xlarge</code> </p> <p> <b>M4 node types:</b> <code>cache.m4.large</code>, <code>cache.m4.xlarge</code>, <code>cache.m4.2xlarge</code>, <code>cache.m4.4xlarge</code>, <code>cache.m4.10xlarge</code> </p> <p> <b>T4g node types</b> (available only for Redis engine version 5.0.6 onward and Memcached engine version 1.5.16 onward): <code>cache.t4g.micro</code>, <code>cache.t4g.small</code>, <code>cache.t4g.medium</code> </p> <p> <b>T3 node types:</b> <code>cache.t3.micro</code>, <code>cache.t3.small</code>, <code>cache.t3.medium</code> </p> <p> <b>T2 node types:</b> <code>cache.t2.micro</code>, <code>cache.t2.small</code>, <code>cache.t2.medium</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>T1 node types:</b> <code>cache.t1.micro</code> </p> <p> <b>M1 node types:</b> <code>cache.m1.small</code>, <code>cache.m1.medium</code>, <code>cache.m1.large</code>, <code>cache.m1.xlarge</code> </p> <p> <b>M3 node types:</b> <code>cache.m3.medium</code>, <code>cache.m3.large</code>, <code>cache.m3.xlarge</code>, <code>cache.m3.2xlarge</code> </p> </li> </ul> </li> <li> <p>Compute optimized:</p> <ul> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>C1 node types:</b> <code>cache.c1.xlarge</code> </p> </li> </ul> </li> <li> <p>Memory optimized:</p> <ul> <li> <p>Current generation: </p> <p> <b>R6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward).</p> <p> <code>cache.r6g.large</code>, <code>cache.r6g.xlarge</code>, <code>cache.r6g.2xlarge</code>, <code>cache.r6g.4xlarge</code>, <code>cache.r6g.8xlarge</code>, <code>cache.r6g.12xlarge</code>, <code>cache.r6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>R5 node types:</b> <code>cache.r5.large</code>, <code>cache.r5.xlarge</code>, <code>cache.r5.2xlarge</code>, <code>cache.r5.4xlarge</code>, <code>cache.r5.12xlarge</code>, <code>cache.r5.24xlarge</code> </p> <p> <b>R4 node types:</b> <code>cache.r4.large</code>, <code>cache.r4.xlarge</code>, <code>cache.r4.2xlarge</code>, <code>cache.r4.4xlarge</code>, <code>cache.r4.8xlarge</code>, <code>cache.r4.16xlarge</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>M2 node types:</b> <code>cache.m2.xlarge</code>, <code>cache.m2.2xlarge</code>, <code>cache.m2.4xlarge</code> </p> <p> <b>R3 node types:</b> <code>cache.r3.large</code>, <code>cache.r3.xlarge</code>, <code>cache.r3.2xlarge</code>, <code>cache.r3.4xlarge</code>, <code>cache.r3.8xlarge</code> </p> </li> </ul> </li> </ul> <p> <b>Additional node type info</b> </p> <ul> <li> <p>All current generation instance types are created in Amazon VPC by default.</p> </li> <li> <p>Redis append-only files (AOF) are not supported for T1 or T2 instances.</p> </li> <li> <p>Redis Multi-AZ with automatic failover is not supported on T1 instances.</p> </li> <li> <p>Redis configuration variables <code>appendonly</code> and <code>appendfsync</code> are not supported on Redis version 2.8.22 and later.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Engine: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the cache engine (<code>memcached</code> or <code>redis</code>) to be used for this cluster.',
          }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The version of the cache engine that is used in this cluster.' }),
      )
      .exactOptional(),
    CacheClusterStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The current state of this cluster, one of the following values: <code>available</code>, <code>creating</code>, <code>deleted</code>, <code>deleting</code>, <code>incompatible-network</code>, <code>modifying</code>, <code>rebooting cluster nodes</code>, <code>restore-failed</code>, or <code>snapshotting</code>.',
          }),
      )
      .exactOptional(),
    NumCacheNodes: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of cache nodes in the cluster.</p> <p>For clusters running Redis, this value must be 1. For clusters running Memcached, this value must be between 1 and 40.</p>',
          }),
      )
      .exactOptional(),
    PreferredAvailabilityZone: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Availability Zone in which the cluster is located or "Multiple" if the cache nodes are located in different Availability Zones.',
          }),
      )
      .exactOptional(),
    PreferredOutpostArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The outpost ARN in which the cache cluster is created.' }),
      )
      .exactOptional(),
    CacheClusterCreateTime: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The date and time when the cluster was created.' }),
      )
      .exactOptional(),
    PreferredMaintenanceWindow: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the weekly time range during which maintenance on the cluster is performed. It is specified as a range in the format ddd:hh24:mi-ddd:hh24:mi (24H Clock UTC). The minimum maintenance window is a 60 minute period.</p> <p>Valid values for <code>ddd</code> are:</p> <ul> <li> <p> <code>sun</code> </p> </li> <li> <p> <code>mon</code> </p> </li> <li> <p> <code>tue</code> </p> </li> <li> <p> <code>wed</code> </p> </li> <li> <p> <code>thu</code> </p> </li> <li> <p> <code>fri</code> </p> </li> <li> <p> <code>sat</code> </p> </li> </ul> <p>Example: <code>sun:23:00-mon:01:30</code> </p>',
          }),
      )
      .exactOptional(),
    PendingModifiedValues: PendingModifiedValuesSchema.exactOptional(),
    NotificationConfiguration: z
      .intersection(
        NotificationConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Describes a notification topic and its status. Notification topics are used for publishing ElastiCache events to subscribers using Amazon Simple Notification Service (SNS). ',
          }),
      )
      .exactOptional(),
    CacheSecurityGroups: z
      .intersection(
        CacheSecurityGroupMembershipListSchema,
        z
          .any()
          .meta({
            description:
              'A list of cache security group elements, composed of name and status sub-elements.',
          }),
      )
      .exactOptional(),
    CacheParameterGroup: z
      .intersection(
        CacheParameterGroupStatusSchema,
        z.any().meta({ description: 'Status of the cache parameter group.' }),
      )
      .exactOptional(),
    CacheSubnetGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The name of the cache subnet group associated with the cluster.' }),
      )
      .exactOptional(),
    CacheNodes: z
      .intersection(
        CacheNodeListSchema,
        z.any().meta({ description: 'A list of cache nodes that are members of the cluster.' }),
      )
      .exactOptional(),
    AutoMinorVersionUpgrade: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              ' If you are running Redis engine version 6.0 or later, set this parameter to yes if you want to opt-in to the next auto minor version upgrade campaign. This parameter is disabled for previous versions.  ',
          }),
      )
      .exactOptional(),
    SecurityGroups: z
      .intersection(
        SecurityGroupMembershipListSchema,
        z.any().meta({ description: 'A list of VPC Security Groups associated with the cluster.' }),
      )
      .exactOptional(),
    ReplicationGroupId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The replication group to which this cluster belongs. If this field is empty, the cluster is not associated with any replication group.',
          }),
      )
      .exactOptional(),
    SnapshotRetentionLimit: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of days for which ElastiCache retains automatic cluster snapshots before deleting them. For example, if you set <code>SnapshotRetentionLimit</code> to 5, a snapshot that was taken today is retained for 5 days before being deleted.</p> <important> <p> If the value of SnapshotRetentionLimit is set to zero (0), backups are turned off.</p> </important>',
          }),
      )
      .exactOptional(),
    SnapshotWindow: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The daily time range (in UTC) during which ElastiCache begins taking a daily snapshot of your cluster.</p> <p>Example: <code>05:00-09:00</code> </p>',
          }),
      )
      .exactOptional(),
    AuthTokenEnabled: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>A flag that enables using an <code>AuthToken</code> (password) when issuing Redis commands.</p> <p>Default: <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    AuthTokenLastModifiedDate: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The date the auth token was last modified' }),
      )
      .exactOptional(),
    TransitEncryptionEnabled: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>A flag that enables in-transit encryption when set to <code>true</code>.</p> <p> <b>Required:</b> Only available when creating a replication group in an Amazon VPC using redis version <code>3.2.6</code>, <code>4.x</code> or later.</p> <p>Default: <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    AtRestEncryptionEnabled: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>A flag that enables encryption at-rest when set to <code>true</code>.</p> <p>You cannot modify the value of <code>AtRestEncryptionEnabled</code> after the cluster is created. To enable at-rest encryption on a cluster you must set <code>AtRestEncryptionEnabled</code> to <code>true</code> when you create a cluster.</p> <p> <b>Required:</b> Only available when creating a replication group in an Amazon VPC using redis version <code>3.2.6</code>, <code>4.x</code> or later.</p> <p>Default: <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    ARN: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN (Amazon Resource Name) of the cache cluster.' }),
      )
      .exactOptional(),
    ReplicationGroupLogDeliveryEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A boolean value indicating whether log delivery is enabled for the replication group.',
          }),
      )
      .exactOptional(),
    LogDeliveryConfigurations: z
      .intersection(
        LogDeliveryConfigurationListSchema,
        z.any().meta({ description: 'Returns the destination, format and type of the logs.' }),
      )
      .exactOptional(),
    NetworkType: z
      .intersection(
        NetworkTypeSchema,
        z
          .any()
          .meta({
            description:
              'Must be either <code>ipv4</code> | <code>ipv6</code> | <code>dual_stack</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
          }),
      )
      .exactOptional(),
    IpDiscovery: z
      .intersection(
        IpDiscoverySchema,
        z
          .any()
          .meta({
            description:
              'The network type associated with the cluster, either <code>ipv4</code> | <code>ipv6</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
          }),
      )
      .exactOptional(),
    TransitEncryptionMode: z
      .intersection(
        TransitEncryptionModeSchema,
        z
          .any()
          .meta({
            description:
              'A setting that allows you to migrate your clients to use in-transit encryption, with no downtime.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains all of the attributes of a specific cluster.' })

export type CacheCluster = z.infer<typeof CacheClusterSchema>

export const CreateCacheClusterResultSchema = z.object({
  CacheCluster: CacheClusterSchema.exactOptional(),
})

export type CreateCacheClusterResult = z.infer<typeof CreateCacheClusterResultSchema>

export const LogDeliveryConfigurationRequestSchema = z
  .object({
    LogType: z
      .intersection(
        LogTypeSchema,
        z
          .any()
          .meta({
            description:
              'Refers to <a href="https://redis.io/commands/slowlog">slow-log</a> or engine-log..',
          }),
      )
      .exactOptional(),
    DestinationType: z
      .intersection(
        DestinationTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specify either <code>cloudwatch-logs</code> or <code>kinesis-firehose</code> as the destination type.',
          }),
      )
      .exactOptional(),
    DestinationDetails: z
      .intersection(
        DestinationDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Configuration details of either a CloudWatch Logs destination or Kinesis Data Firehose destination.',
          }),
      )
      .exactOptional(),
    LogFormat: z
      .intersection(LogFormatSchema, z.any().meta({ description: 'Specifies either JSON or TEXT' }))
      .exactOptional(),
    Enabled: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({ description: 'Specify if log delivery is enabled. Default <code>true</code>.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the destination, format and type of the logs. ' })

export type LogDeliveryConfigurationRequest = z.infer<typeof LogDeliveryConfigurationRequestSchema>

export const CacheClusterAlreadyExistsFaultSchema = z.any()

export type CacheClusterAlreadyExistsFault = z.infer<typeof CacheClusterAlreadyExistsFaultSchema>

export const InsufficientCacheClusterCapacityFaultSchema = z.any()

export type InsufficientCacheClusterCapacityFault = z.infer<
  typeof InsufficientCacheClusterCapacityFaultSchema
>

export const ClusterQuotaForCustomerExceededFaultSchema = z.any()

export type ClusterQuotaForCustomerExceededFault = z.infer<
  typeof ClusterQuotaForCustomerExceededFaultSchema
>

export const NodeQuotaForClusterExceededFaultSchema = z.any()

export type NodeQuotaForClusterExceededFault = z.infer<
  typeof NodeQuotaForClusterExceededFaultSchema
>

export const NodeQuotaForCustomerExceededFaultSchema = z.any()

export type NodeQuotaForCustomerExceededFault = z.infer<
  typeof NodeQuotaForCustomerExceededFaultSchema
>

export const InvalidVPCNetworkStateFaultSchema = z.any()

export type InvalidVPCNetworkStateFault = z.infer<typeof InvalidVPCNetworkStateFaultSchema>

export const CacheParameterGroupSchema = z
  .object({
    CacheParameterGroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the cache parameter group.' }),
      )
      .exactOptional(),
    CacheParameterGroupFamily: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the cache parameter group family that this cache parameter group is compatible with.</p> <p>Valid values are: <code>memcached1.4</code> | <code>memcached1.5</code> | <code>memcached1.6</code> | <code>redis2.6</code> | <code>redis2.8</code> | <code>redis3.2</code> | <code>redis4.0</code> | <code>redis5.0</code> | <code>redis6.x</code> | <code>redis7</code> </p>',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description for this cache parameter group.' }),
      )
      .exactOptional(),
    IsGlobal: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the parameter group is associated with a Global datastore',
          }),
      )
      .exactOptional(),
    ARN: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ARN (Amazon Resource Name) of the cache parameter group.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of a <code>CreateCacheParameterGroup</code> operation.',
  })

export type CacheParameterGroup = z.infer<typeof CacheParameterGroupSchema>

export const CreateCacheParameterGroupResultSchema = z.object({
  CacheParameterGroup: CacheParameterGroupSchema.exactOptional(),
})

export type CreateCacheParameterGroupResult = z.infer<typeof CreateCacheParameterGroupResultSchema>

export const CacheParameterGroupQuotaExceededFaultSchema = z.any()

export type CacheParameterGroupQuotaExceededFault = z.infer<
  typeof CacheParameterGroupQuotaExceededFaultSchema
>

export const CacheParameterGroupAlreadyExistsFaultSchema = z.any()

export type CacheParameterGroupAlreadyExistsFault = z.infer<
  typeof CacheParameterGroupAlreadyExistsFaultSchema
>

export const InvalidCacheParameterGroupStateFaultSchema = z.any()

export type InvalidCacheParameterGroupStateFault = z.infer<
  typeof InvalidCacheParameterGroupStateFaultSchema
>

export const CreateCacheSecurityGroupResultSchema = z.object({
  CacheSecurityGroup: CacheSecurityGroupSchema.exactOptional(),
})

export type CreateCacheSecurityGroupResult = z.infer<typeof CreateCacheSecurityGroupResultSchema>

export const CacheSecurityGroupAlreadyExistsFaultSchema = z.any()

export type CacheSecurityGroupAlreadyExistsFault = z.infer<
  typeof CacheSecurityGroupAlreadyExistsFaultSchema
>

export const CacheSecurityGroupQuotaExceededFaultSchema = z.any()

export type CacheSecurityGroupQuotaExceededFault = z.infer<
  typeof CacheSecurityGroupQuotaExceededFaultSchema
>

export const AvailabilityZoneSchema = z
  .object({
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the Availability Zone.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an Availability Zone in which the cluster is launched.' })

export type AvailabilityZone = z.infer<typeof AvailabilityZoneSchema>

export const SubnetOutpostSchema = z
  .object({
    SubnetOutpostArn: z
      .intersection(StringSchema, z.any().meta({ description: 'The outpost ARN of the subnet.' }))
      .exactOptional(),
  })
  .meta({ description: 'The ID of the outpost subnet.' })

export type SubnetOutpost = z.infer<typeof SubnetOutpostSchema>

export const NetworkTypeListSchema = z.array(NetworkTypeSchema)

export type NetworkTypeList = z.infer<typeof NetworkTypeListSchema>

export const SubnetSchema = z
  .object({
    SubnetIdentifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique identifier for the subnet.' }),
      )
      .exactOptional(),
    SubnetAvailabilityZone: z
      .intersection(
        AvailabilityZoneSchema,
        z.any().meta({ description: 'The Availability Zone associated with the subnet.' }),
      )
      .exactOptional(),
    SubnetOutpost: z
      .intersection(
        SubnetOutpostSchema,
        z.any().meta({ description: 'The outpost ARN of the subnet.' }),
      )
      .exactOptional(),
    SupportedNetworkTypes: z
      .intersection(
        NetworkTypeListSchema,
        z
          .any()
          .meta({
            description:
              'Either <code>ipv4</code> | <code>ipv6</code> | <code>dual_stack</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the subnet associated with a cluster. This parameter refers to subnets defined in Amazon Virtual Private Cloud (Amazon VPC) and used with ElastiCache.',
  })

export type Subnet = z.infer<typeof SubnetSchema>

export const SubnetListSchema = z.array(z.intersection(SubnetSchema, z.any()))

export type SubnetList = z.infer<typeof SubnetListSchema>

export const CacheSubnetGroupSchema = z
  .object({
    CacheSubnetGroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the cache subnet group.' }),
      )
      .exactOptional(),
    CacheSubnetGroupDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description of the cache subnet group.' }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Virtual Private Cloud identifier (VPC ID) of the cache subnet group.',
          }),
      )
      .exactOptional(),
    Subnets: z
      .intersection(
        SubnetListSchema,
        z.any().meta({ description: 'A list of subnets associated with the cache subnet group.' }),
      )
      .exactOptional(),
    ARN: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN (Amazon Resource Name) of the cache subnet group.' }),
      )
      .exactOptional(),
    SupportedNetworkTypes: z
      .intersection(
        NetworkTypeListSchema,
        z
          .any()
          .meta({
            description:
              'Either <code>ipv4</code> | <code>ipv6</code> | <code>dual_stack</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Represents the output of one of the following operations:</p> <ul> <li> <p> <code>CreateCacheSubnetGroup</code> </p> </li> <li> <p> <code>ModifyCacheSubnetGroup</code> </p> </li> </ul>',
  })

export type CacheSubnetGroup = z.infer<typeof CacheSubnetGroupSchema>

export const CreateCacheSubnetGroupResultSchema = z.object({
  CacheSubnetGroup: CacheSubnetGroupSchema.exactOptional(),
})

export type CreateCacheSubnetGroupResult = z.infer<typeof CreateCacheSubnetGroupResultSchema>

export const CacheSubnetGroupAlreadyExistsFaultSchema = z.any()

export type CacheSubnetGroupAlreadyExistsFault = z.infer<
  typeof CacheSubnetGroupAlreadyExistsFaultSchema
>

export const CacheSubnetGroupQuotaExceededFaultSchema = z.any()

export type CacheSubnetGroupQuotaExceededFault = z.infer<
  typeof CacheSubnetGroupQuotaExceededFaultSchema
>

export const CacheSubnetQuotaExceededFaultSchema = z.any()

export type CacheSubnetQuotaExceededFault = z.infer<typeof CacheSubnetQuotaExceededFaultSchema>

export const InvalidSubnetSchema = z.any()

export type InvalidSubnet = z.infer<typeof InvalidSubnetSchema>

export const SubnetNotAllowedFaultSchema = z.any()

export type SubnetNotAllowedFault = z.infer<typeof SubnetNotAllowedFaultSchema>

export const GlobalReplicationGroupMemberSchema = z
  .object({
    ReplicationGroupId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The replication group id of the Global datastore member.' }),
      )
      .exactOptional(),
    ReplicationGroupRegion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon region of the Global datastore member.' }),
      )
      .exactOptional(),
    Role: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Indicates the role of the replication group, primary or secondary.',
          }),
      )
      .exactOptional(),
    AutomaticFailover: z
      .intersection(
        AutomaticFailoverStatusSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether automatic failover is enabled for the replication group.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The status of the membership of the replication group.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A member of a Global datastore. It contains the Replication Group Id, the Amazon region and the role of the replication group. ',
  })

export type GlobalReplicationGroupMember = z.infer<typeof GlobalReplicationGroupMemberSchema>

export const GlobalReplicationGroupMemberListSchema = z.array(
  z.intersection(GlobalReplicationGroupMemberSchema, z.any()),
)

export type GlobalReplicationGroupMemberList = z.infer<
  typeof GlobalReplicationGroupMemberListSchema
>

export const GlobalNodeGroupSchema = z
  .object({
    GlobalNodeGroupId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the global node group' }),
      )
      .exactOptional(),
    Slots: z
      .intersection(StringSchema, z.any().meta({ description: 'The keyspace for this node group' }))
      .exactOptional(),
  })
  .meta({
    description: 'Indicates the slot configuration and global identifier for a slice group.',
  })

export type GlobalNodeGroup = z.infer<typeof GlobalNodeGroupSchema>

export const GlobalNodeGroupListSchema = z.array(z.intersection(GlobalNodeGroupSchema, z.any()))

export type GlobalNodeGroupList = z.infer<typeof GlobalNodeGroupListSchema>

export const GlobalReplicationGroupSchema = z
  .object({
    GlobalReplicationGroupId: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the Global datastore' }))
      .exactOptional(),
    GlobalReplicationGroupDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The optional description of the Global datastore' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The status of the Global datastore' }),
      )
      .exactOptional(),
    CacheNodeType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The cache node type of the Global datastore' }),
      )
      .exactOptional(),
    Engine: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Elasticache engine. For Redis only.' }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Elasticache Redis engine version.' }),
      )
      .exactOptional(),
    Members: z
      .intersection(
        GlobalReplicationGroupMemberListSchema,
        z.any().meta({ description: 'The replication groups that comprise the Global datastore.' }),
      )
      .exactOptional(),
    ClusterEnabled: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description: 'A flag that indicates whether the Global datastore is cluster enabled.',
          }),
      )
      .exactOptional(),
    GlobalNodeGroups: z
      .intersection(
        GlobalNodeGroupListSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the slot configuration and global identifier for each slice group.',
          }),
      )
      .exactOptional(),
    AuthTokenEnabled: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>A flag that enables using an <code>AuthToken</code> (password) when issuing Redis commands.</p> <p>Default: <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    TransitEncryptionEnabled: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>A flag that enables in-transit encryption when set to true.</p> <p> <b>Required:</b> Only available when creating a replication group in an Amazon VPC using redis version <code>3.2.6</code>, <code>4.x</code> or later.</p>',
          }),
      )
      .exactOptional(),
    AtRestEncryptionEnabled: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>A flag that enables encryption at rest when set to <code>true</code>.</p> <p>You cannot modify the value of <code>AtRestEncryptionEnabled</code> after the replication group is created. To enable encryption at rest on a replication group you must set <code>AtRestEncryptionEnabled</code> to <code>true</code> when you create the replication group. </p> <p> <b>Required:</b> Only available when creating a replication group in an Amazon VPC using redis version <code>3.2.6</code>, <code>4.x</code> or later.</p>',
          }),
      )
      .exactOptional(),
    ARN: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ARN (Amazon Resource Name) of the global replication group.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Consists of a primary cluster that accepts writes and an associated secondary cluster that resides in a different Amazon region. The secondary cluster accepts only reads. The primary cluster automatically replicates updates to the secondary cluster.</p> <ul> <li> <p>The <b>GlobalReplicationGroupIdSuffix</b> represents the name of the Global datastore, which is what you use to associate a secondary cluster.</p> </li> </ul>',
  })

export type GlobalReplicationGroup = z.infer<typeof GlobalReplicationGroupSchema>

export const CreateGlobalReplicationGroupResultSchema = z.object({
  GlobalReplicationGroup: GlobalReplicationGroupSchema.exactOptional(),
})

export type CreateGlobalReplicationGroupResult = z.infer<
  typeof CreateGlobalReplicationGroupResultSchema
>

export const GlobalReplicationGroupAlreadyExistsFaultSchema = z.any()

export type GlobalReplicationGroupAlreadyExistsFault = z.infer<
  typeof GlobalReplicationGroupAlreadyExistsFaultSchema
>

export const ServiceLinkedRoleNotFoundFaultSchema = z.any()

export type ServiceLinkedRoleNotFoundFault = z.infer<typeof ServiceLinkedRoleNotFoundFaultSchema>

export const CreateReplicationGroupResultSchema = z.object({
  ReplicationGroup: ReplicationGroupSchema.exactOptional(),
})

export type CreateReplicationGroupResult = z.infer<typeof CreateReplicationGroupResultSchema>

export const InvalidCacheClusterStateFaultSchema = z.any()

export type InvalidCacheClusterStateFault = z.infer<typeof InvalidCacheClusterStateFaultSchema>

export const ReplicationGroupAlreadyExistsFaultSchema = z.any()

export type ReplicationGroupAlreadyExistsFault = z.infer<
  typeof ReplicationGroupAlreadyExistsFaultSchema
>

export const InvalidUserGroupStateFaultSchema = z.any()

export type InvalidUserGroupStateFault = z.infer<typeof InvalidUserGroupStateFaultSchema>

export const NodeGroupsPerReplicationGroupQuotaExceededFaultSchema = z.any()

export type NodeGroupsPerReplicationGroupQuotaExceededFault = z.infer<
  typeof NodeGroupsPerReplicationGroupQuotaExceededFaultSchema
>

export const GlobalReplicationGroupNotFoundFaultSchema = z.any()

export type GlobalReplicationGroupNotFoundFault = z.infer<
  typeof GlobalReplicationGroupNotFoundFaultSchema
>

export const InvalidGlobalReplicationGroupStateFaultSchema = z.any()

export type InvalidGlobalReplicationGroupStateFault = z.infer<
  typeof InvalidGlobalReplicationGroupStateFaultSchema
>

export const CreateSnapshotResultSchema = z.object({ Snapshot: SnapshotSchema.exactOptional() })

export type CreateSnapshotResult = z.infer<typeof CreateSnapshotResultSchema>

export const SnapshotFeatureNotSupportedFaultSchema = z.any()

export type SnapshotFeatureNotSupportedFault = z.infer<
  typeof SnapshotFeatureNotSupportedFaultSchema
>

export const EngineTypeSchema = z.string().regex(/[a-zA-Z]*/)

export type EngineType = z.infer<typeof EngineTypeSchema>

export const AuthenticationTypeSchema = z.enum(['password', 'no-password', 'iam'])

export type AuthenticationType = z.infer<typeof AuthenticationTypeSchema>

export const AuthenticationSchema = z
  .object({
    Type: z
      .intersection(
        AuthenticationTypeSchema,
        z
          .any()
          .meta({ description: 'Indicates whether the user requires a password to authenticate.' }),
      )
      .exactOptional(),
    PasswordCount: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description: 'The number of passwords belonging to the user. The maximum is two.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Indicates whether the user requires a password to authenticate.' })

export type Authentication = z.infer<typeof AuthenticationSchema>

export const UserSchema = z.object({
  UserId: z
    .intersection(StringSchema, z.any().meta({ description: 'The ID of the user.' }))
    .exactOptional(),
  UserName: z
    .intersection(StringSchema, z.any().meta({ description: 'The username of the user.' }))
    .exactOptional(),
  Status: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'Indicates the user status. Can be "active", "modifying" or "deleting".',
        }),
    )
    .exactOptional(),
  Engine: z
    .intersection(
      EngineTypeSchema,
      z.any().meta({ description: 'The current supported value is Redis.' }),
    )
    .exactOptional(),
  MinimumEngineVersion: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The minimum engine version required, which is Redis 6.0' }),
    )
    .exactOptional(),
  AccessString: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Access permissions string used for this user.' }),
    )
    .exactOptional(),
  UserGroupIds: z
    .intersection(
      UserGroupIdListSchema,
      z.any().meta({ description: 'Returns a list of the user group IDs the user belongs to.' }),
    )
    .exactOptional(),
  Authentication: z
    .intersection(
      AuthenticationSchema,
      z
        .any()
        .meta({ description: 'Denotes whether the user requires a password to authenticate.' }),
    )
    .exactOptional(),
  ARN: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the user.' }),
    )
    .exactOptional(),
})

export type User = z.infer<typeof UserSchema>

export const InputAuthenticationTypeSchema = z.enum(['password', 'no-password-required', 'iam'])

export type InputAuthenticationType = z.infer<typeof InputAuthenticationTypeSchema>

export const PasswordListInputSchema = z.array(StringSchema).min(1)

export type PasswordListInput = z.infer<typeof PasswordListInputSchema>

export const UserAlreadyExistsFaultSchema = z.any()

export type UserAlreadyExistsFault = z.infer<typeof UserAlreadyExistsFaultSchema>

export const UserQuotaExceededFaultSchema = z.any()

export type UserQuotaExceededFault = z.infer<typeof UserQuotaExceededFaultSchema>

export const DuplicateUserNameFaultSchema = z.any()

export type DuplicateUserNameFault = z.infer<typeof DuplicateUserNameFaultSchema>

export const UserIdSchema = z
  .string()
  .regex(/[a-zA-Z][a-zA-Z0-9\-]*/)
  .min(1)

export type UserId = z.infer<typeof UserIdSchema>

export const UserIdListSchema = z.array(UserIdSchema)

export type UserIdList = z.infer<typeof UserIdListSchema>

export const UserGroupPendingChangesSchema = z
  .object({
    UserIdsToRemove: z
      .intersection(
        UserIdListSchema,
        z.any().meta({ description: 'The list of user IDs to remove.' }),
      )
      .exactOptional(),
    UserIdsToAdd: z
      .intersection(UserIdListSchema, z.any().meta({ description: 'The list of user IDs to add.' }))
      .exactOptional(),
  })
  .meta({ description: 'Returns the updates being applied to the user group.' })

export type UserGroupPendingChanges = z.infer<typeof UserGroupPendingChangesSchema>

export const UGReplicationGroupIdListSchema = z.array(StringSchema)

export type UGReplicationGroupIdList = z.infer<typeof UGReplicationGroupIdListSchema>

export const UserGroupSchema = z.object({
  UserGroupId: z
    .intersection(StringSchema, z.any().meta({ description: 'The ID of the user group.' }))
    .exactOptional(),
  Status: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Indicates user group status. Can be "creating", "active", "modifying", "deleting".',
        }),
    )
    .exactOptional(),
  Engine: z
    .intersection(
      EngineTypeSchema,
      z.any().meta({ description: 'The current supported value is Redis. ' }),
    )
    .exactOptional(),
  UserIds: z
    .intersection(
      UserIdListSchema,
      z.any().meta({ description: 'The list of user IDs that belong to the user group.' }),
    )
    .exactOptional(),
  MinimumEngineVersion: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The minimum engine version required, which is Redis 6.0' }),
    )
    .exactOptional(),
  PendingChanges: z
    .intersection(
      UserGroupPendingChangesSchema,
      z.any().meta({ description: 'A list of updates being applied to the user group.' }),
    )
    .exactOptional(),
  ReplicationGroups: z
    .intersection(
      UGReplicationGroupIdListSchema,
      z.any().meta({ description: 'A list of replication groups that the user group can access.' }),
    )
    .exactOptional(),
  ARN: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the user group.' }),
    )
    .exactOptional(),
})

export type UserGroup = z.infer<typeof UserGroupSchema>

export const UserGroupAlreadyExistsFaultSchema = z.any()

export type UserGroupAlreadyExistsFault = z.infer<typeof UserGroupAlreadyExistsFaultSchema>

export const DefaultUserRequiredSchema = z.any()

export type DefaultUserRequired = z.infer<typeof DefaultUserRequiredSchema>

export const UserGroupQuotaExceededFaultSchema = z.any()

export type UserGroupQuotaExceededFault = z.infer<typeof UserGroupQuotaExceededFaultSchema>

export const DecreaseNodeGroupsInGlobalReplicationGroupResultSchema = z.object({
  GlobalReplicationGroup: GlobalReplicationGroupSchema.exactOptional(),
})

export type DecreaseNodeGroupsInGlobalReplicationGroupResult = z.infer<
  typeof DecreaseNodeGroupsInGlobalReplicationGroupResultSchema
>

export const DecreaseReplicaCountResultSchema = z.object({
  ReplicationGroup: ReplicationGroupSchema.exactOptional(),
})

export type DecreaseReplicaCountResult = z.infer<typeof DecreaseReplicaCountResultSchema>

export const PreferredAvailabilityZoneListSchema = z.array(z.intersection(StringSchema, z.any()))

export type PreferredAvailabilityZoneList = z.infer<typeof PreferredAvailabilityZoneListSchema>

export const PreferredOutpostArnListSchema = z.array(z.intersection(StringSchema, z.any()))

export type PreferredOutpostArnList = z.infer<typeof PreferredOutpostArnListSchema>

export const ConfigureShardSchema = z
  .object({
    NodeGroupId: z.intersection(
      AllowedNodeGroupIdSchema,
      z
        .any()
        .meta({
          description:
            "The 4-digit id for the node group you are configuring. For Redis (cluster mode disabled) replication groups, the node group id is always 0001. To find a Redis (cluster mode enabled)'s node group's (shard's) id, see <a href=\"https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/shard-find-id.html\">Finding a Shard's Id</a>.",
        }),
    ),
    NewReplicaCount: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            '<p>The number of replicas you want in this node group at the end of this operation. The maximum value for <code>NewReplicaCount</code> is 5. The minimum value depends upon the type of Redis replication group you are working with.</p> <p>The minimum number of replicas in a shard or replication group is:</p> <ul> <li> <p>Redis (cluster mode disabled)</p> <ul> <li> <p>If Multi-AZ: 1</p> </li> <li> <p>If Multi-AZ: 0</p> </li> </ul> </li> <li> <p>Redis (cluster mode enabled): 0 (though you will not be able to failover to a replica if your primary node fails)</p> </li> </ul>',
        }),
    ),
    PreferredAvailabilityZones: z
      .intersection(
        PreferredAvailabilityZoneListSchema,
        z
          .any()
          .meta({
            description:
              "A list of <code>PreferredAvailabilityZone</code> strings that specify which availability zones the replication group's nodes are to be in. The nummber of <code>PreferredAvailabilityZone</code> values must equal the value of <code>NewReplicaCount</code> plus 1 to account for the primary node. If this member of <code>ReplicaConfiguration</code> is omitted, ElastiCache for Redis selects the availability zone for each of the replicas.",
          }),
      )
      .exactOptional(),
    PreferredOutpostArns: z
      .intersection(
        PreferredOutpostArnListSchema,
        z.any().meta({ description: 'The outpost ARNs in which the cache cluster is created.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Node group (shard) configuration options when adding or removing replicas. Each node group (shard) configuration has the following members: NodeGroupId, NewReplicaCount, and PreferredAvailabilityZones. ',
  })

export type ConfigureShard = z.infer<typeof ConfigureShardSchema>

export const NoOperationFaultSchema = z.any()

export type NoOperationFault = z.infer<typeof NoOperationFaultSchema>

export const DeleteCacheClusterResultSchema = z.object({
  CacheCluster: CacheClusterSchema.exactOptional(),
})

export type DeleteCacheClusterResult = z.infer<typeof DeleteCacheClusterResultSchema>

export const CacheSubnetGroupInUseSchema = z.any()

export type CacheSubnetGroupInUse = z.infer<typeof CacheSubnetGroupInUseSchema>

export const DeleteGlobalReplicationGroupResultSchema = z.object({
  GlobalReplicationGroup: GlobalReplicationGroupSchema.exactOptional(),
})

export type DeleteGlobalReplicationGroupResult = z.infer<
  typeof DeleteGlobalReplicationGroupResultSchema
>

export const DeleteReplicationGroupResultSchema = z.object({
  ReplicationGroup: ReplicationGroupSchema.exactOptional(),
})

export type DeleteReplicationGroupResult = z.infer<typeof DeleteReplicationGroupResultSchema>

export const DeleteSnapshotResultSchema = z.object({ Snapshot: SnapshotSchema.exactOptional() })

export type DeleteSnapshotResult = z.infer<typeof DeleteSnapshotResultSchema>

export const InvalidUserStateFaultSchema = z.any()

export type InvalidUserStateFault = z.infer<typeof InvalidUserStateFaultSchema>

export const DefaultUserAssociatedToUserGroupFaultSchema = z.any()

export type DefaultUserAssociatedToUserGroupFault = z.infer<
  typeof DefaultUserAssociatedToUserGroupFaultSchema
>

export const CacheClusterListSchema = z.array(z.intersection(CacheClusterSchema, z.any()))

export type CacheClusterList = z.infer<typeof CacheClusterListSchema>

export const CacheClusterMessageSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'Provides an identifier to allow retrieval of paginated results.' }),
      )
      .exactOptional(),
    CacheClusters: z
      .intersection(
        CacheClusterListSchema,
        z
          .any()
          .meta({
            description:
              'A list of clusters. Each item in the list contains detailed information about one cluster.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <code>DescribeCacheClusters</code> operation.' })

export type CacheClusterMessage = z.infer<typeof CacheClusterMessageSchema>

export const CacheEngineVersionSchema = z
  .object({
    Engine: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the cache engine.' }))
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The version number of the cache engine.' }),
      )
      .exactOptional(),
    CacheParameterGroupFamily: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the cache parameter group family associated with this cache engine.</p> <p>Valid values are: <code>memcached1.4</code> | <code>memcached1.5</code> | <code>memcached1.6</code> | <code>redis2.6</code> | <code>redis2.8</code> | <code>redis3.2</code> | <code>redis4.0</code> | <code>redis5.0</code> | <code>redis6.x</code> | <code>redis7</code> </p>',
          }),
      )
      .exactOptional(),
    CacheEngineDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description of the cache engine.' }),
      )
      .exactOptional(),
    CacheEngineVersionDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description of the cache engine version.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides all of the details about a particular cache engine version.' })

export type CacheEngineVersion = z.infer<typeof CacheEngineVersionSchema>

export const CacheEngineVersionListSchema = z.array(
  z.intersection(CacheEngineVersionSchema, z.any()),
)

export type CacheEngineVersionList = z.infer<typeof CacheEngineVersionListSchema>

export const CacheEngineVersionMessageSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'Provides an identifier to allow retrieval of paginated results.' }),
      )
      .exactOptional(),
    CacheEngineVersions: z
      .intersection(
        CacheEngineVersionListSchema,
        z
          .any()
          .meta({
            description:
              'A list of cache engine version details. Each element in the list contains detailed information about one cache engine version.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <a>DescribeCacheEngineVersions</a> operation.' })

export type CacheEngineVersionMessage = z.infer<typeof CacheEngineVersionMessageSchema>

export const CacheParameterGroupListSchema = z.array(
  z.intersection(CacheParameterGroupSchema, z.any()),
)

export type CacheParameterGroupList = z.infer<typeof CacheParameterGroupListSchema>

export const CacheParameterGroupsMessageSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'Provides an identifier to allow retrieval of paginated results.' }),
      )
      .exactOptional(),
    CacheParameterGroups: z
      .intersection(
        CacheParameterGroupListSchema,
        z
          .any()
          .meta({
            description:
              'A list of cache parameter groups. Each element in the list contains detailed information about one cache parameter group.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of a <code>DescribeCacheParameterGroups</code> operation.',
  })

export type CacheParameterGroupsMessage = z.infer<typeof CacheParameterGroupsMessageSchema>

export const ChangeTypeSchema = z.enum(['immediate', 'requires-reboot'])

export type ChangeType = z.infer<typeof ChangeTypeSchema>

export const ParameterSchema = z
  .object({
    ParameterName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the parameter.' }))
      .exactOptional(),
    ParameterValue: z
      .intersection(StringSchema, z.any().meta({ description: 'The value of the parameter.' }))
      .exactOptional(),
    Description: z
      .intersection(StringSchema, z.any().meta({ description: 'A description of the parameter.' }))
      .exactOptional(),
    Source: z
      .intersection(StringSchema, z.any().meta({ description: 'The source of the parameter.' }))
      .exactOptional(),
    DataType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The valid data type for the parameter.' }),
      )
      .exactOptional(),
    AllowedValues: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The valid range of values for the parameter.' }),
      )
      .exactOptional(),
    IsModifiable: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed.',
          }),
      )
      .exactOptional(),
    MinimumEngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The earliest cache engine version to which the parameter can apply.',
          }),
      )
      .exactOptional(),
    ChangeType: z
      .intersection(
        ChangeTypeSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether a change to the parameter is applied immediately or requires a reboot for the change to be applied. You can force a reboot or wait until the next maintenance window\'s reboot. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.Rebooting.html">Rebooting a Cluster</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes an individual setting that controls some aspect of ElastiCache behavior.',
  })

export type Parameter = z.infer<typeof ParameterSchema>

export const ParametersListSchema = z.array(z.intersection(ParameterSchema, z.any()))

export type ParametersList = z.infer<typeof ParametersListSchema>

export const CacheNodeTypeSpecificValueSchema = z
  .object({
    CacheNodeType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The cache node type for which this value applies.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The value for the cache node type.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A value that applies only to a certain cache node type.' })

export type CacheNodeTypeSpecificValue = z.infer<typeof CacheNodeTypeSpecificValueSchema>

export const CacheNodeTypeSpecificValueListSchema = z.array(
  z.intersection(CacheNodeTypeSpecificValueSchema, z.any()),
)

export type CacheNodeTypeSpecificValueList = z.infer<typeof CacheNodeTypeSpecificValueListSchema>

export const CacheNodeTypeSpecificParameterSchema = z
  .object({
    ParameterName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the parameter.' }))
      .exactOptional(),
    Description: z
      .intersection(StringSchema, z.any().meta({ description: 'A description of the parameter.' }))
      .exactOptional(),
    Source: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The source of the parameter value.' }),
      )
      .exactOptional(),
    DataType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The valid data type for the parameter.' }),
      )
      .exactOptional(),
    AllowedValues: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The valid range of values for the parameter.' }),
      )
      .exactOptional(),
    IsModifiable: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed.',
          }),
      )
      .exactOptional(),
    MinimumEngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The earliest cache engine version to which the parameter can apply.',
          }),
      )
      .exactOptional(),
    CacheNodeTypeSpecificValues: z
      .intersection(
        CacheNodeTypeSpecificValueListSchema,
        z
          .any()
          .meta({
            description:
              'A list of cache node types and their corresponding values for this parameter.',
          }),
      )
      .exactOptional(),
    ChangeType: z
      .intersection(
        ChangeTypeSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether a change to the parameter is applied immediately or requires a reboot for the change to be applied. You can force a reboot or wait until the next maintenance window\'s reboot. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.Rebooting.html">Rebooting a Cluster</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A parameter that has a different value for each cache node type it is applied to. For example, in a Redis cluster, a <code>cache.m1.large</code> cache node type would have a larger <code>maxmemory</code> value than a <code>cache.m1.small</code> type.',
  })

export type CacheNodeTypeSpecificParameter = z.infer<typeof CacheNodeTypeSpecificParameterSchema>

export const CacheNodeTypeSpecificParametersListSchema = z.array(
  z.intersection(CacheNodeTypeSpecificParameterSchema, z.any()),
)

export type CacheNodeTypeSpecificParametersList = z.infer<
  typeof CacheNodeTypeSpecificParametersListSchema
>

export const CacheParameterGroupDetailsSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'Provides an identifier to allow retrieval of paginated results.' }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        ParametersListSchema,
        z.any().meta({ description: 'A list of <a>Parameter</a> instances.' }),
      )
      .exactOptional(),
    CacheNodeTypeSpecificParameters: z
      .intersection(
        CacheNodeTypeSpecificParametersListSchema,
        z
          .any()
          .meta({
            description:
              'A list of parameters specific to a particular cache node type. Each element in the list contains detailed information about one parameter.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of a <code>DescribeCacheParameters</code> operation.',
  })

export type CacheParameterGroupDetails = z.infer<typeof CacheParameterGroupDetailsSchema>

export const CacheSecurityGroupsSchema = z.array(z.intersection(CacheSecurityGroupSchema, z.any()))

export type CacheSecurityGroups = z.infer<typeof CacheSecurityGroupsSchema>

export const CacheSecurityGroupMessageSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'Provides an identifier to allow retrieval of paginated results.' }),
      )
      .exactOptional(),
    CacheSecurityGroups: z
      .intersection(
        CacheSecurityGroupsSchema,
        z
          .any()
          .meta({
            description:
              'A list of cache security groups. Each element in the list contains detailed information about one group.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of a <code>DescribeCacheSecurityGroups</code> operation.',
  })

export type CacheSecurityGroupMessage = z.infer<typeof CacheSecurityGroupMessageSchema>

export const CacheSubnetGroupsSchema = z.array(z.intersection(CacheSubnetGroupSchema, z.any()))

export type CacheSubnetGroups = z.infer<typeof CacheSubnetGroupsSchema>

export const CacheSubnetGroupMessageSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'Provides an identifier to allow retrieval of paginated results.' }),
      )
      .exactOptional(),
    CacheSubnetGroups: z
      .intersection(
        CacheSubnetGroupsSchema,
        z
          .any()
          .meta({
            description:
              'A list of cache subnet groups. Each element in the list contains detailed information about one group.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of a <code>DescribeCacheSubnetGroups</code> operation.',
  })

export type CacheSubnetGroupMessage = z.infer<typeof CacheSubnetGroupMessageSchema>

export const EngineDefaultsSchema = z
  .object({
    CacheParameterGroupFamily: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the name of the cache parameter group family to which the engine default parameters apply.</p> <p>Valid values are: <code>memcached1.4</code> | <code>memcached1.5</code> | <code>memcached1.6</code> | <code>redis2.6</code> | <code>redis2.8</code> | <code>redis3.2</code> | <code>redis4.0</code> | <code>redis5.0</code> | <code>redis6.0</code> | <code>redis6.x</code> | <code>redis7</code> </p>',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'Provides an identifier to allow retrieval of paginated results.' }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        ParametersListSchema,
        z.any().meta({ description: 'Contains a list of engine default parameters.' }),
      )
      .exactOptional(),
    CacheNodeTypeSpecificParameters: z
      .intersection(
        CacheNodeTypeSpecificParametersListSchema,
        z
          .any()
          .meta({
            description:
              'A list of parameters specific to a particular cache node type. Each element in the list contains detailed information about one parameter.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the output of a <code>DescribeEngineDefaultParameters</code> operation.',
  })

export type EngineDefaults = z.infer<typeof EngineDefaultsSchema>

export const DescribeEngineDefaultParametersResultSchema = z.object({
  EngineDefaults: EngineDefaultsSchema.exactOptional(),
})

export type DescribeEngineDefaultParametersResult = z.infer<
  typeof DescribeEngineDefaultParametersResultSchema
>

export const SourceTypeSchema = z.enum([
  'cache-cluster',
  'cache-parameter-group',
  'cache-security-group',
  'cache-subnet-group',
  'replication-group',
  'user',
  'user-group',
])

export type SourceType = z.infer<typeof SourceTypeSchema>

export const EventSchema = z
  .object({
    SourceIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the source of the event. For example, if the event occurred at the cluster level, the identifier would be the name of the cluster.',
          }),
      )
      .exactOptional(),
    SourceType: z
      .intersection(
        SourceTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the origin of this event - a cluster, a parameter group, a security group, etc.',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(StringSchema, z.any().meta({ description: 'The text of the event.' }))
      .exactOptional(),
    Date: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The date and time when the event occurred.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a single occurrence of something interesting within the system. Some examples of events are creating a cluster, adding or removing a cache node, or rebooting a node.',
  })

export type Event = z.infer<typeof EventSchema>

export const EventListSchema = z.array(z.intersection(EventSchema, z.any()))

export type EventList = z.infer<typeof EventListSchema>

export const EventsMessageSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'Provides an identifier to allow retrieval of paginated results.' }),
      )
      .exactOptional(),
    Events: z
      .intersection(
        EventListSchema,
        z
          .any()
          .meta({
            description:
              'A list of events. Each element in the list contains detailed information about one event.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <code>DescribeEvents</code> operation.' })

export type EventsMessage = z.infer<typeof EventsMessageSchema>

export const GlobalReplicationGroupListSchema = z.array(
  z.intersection(GlobalReplicationGroupSchema, z.any()),
)

export type GlobalReplicationGroupList = z.infer<typeof GlobalReplicationGroupListSchema>

export const DescribeGlobalReplicationGroupsResultSchema = z.object({
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by MaxRecords. &gt;',
        }),
    )
    .exactOptional(),
  GlobalReplicationGroups: z
    .intersection(
      GlobalReplicationGroupListSchema,
      z
        .any()
        .meta({
          description:
            'Indicates the slot configuration and global identifier for each slice group.',
        }),
    )
    .exactOptional(),
})

export type DescribeGlobalReplicationGroupsResult = z.infer<
  typeof DescribeGlobalReplicationGroupsResultSchema
>

export const ReplicationGroupListSchema = z.array(z.intersection(ReplicationGroupSchema, z.any()))

export type ReplicationGroupList = z.infer<typeof ReplicationGroupListSchema>

export const ReplicationGroupMessageSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'Provides an identifier to allow retrieval of paginated results.' }),
      )
      .exactOptional(),
    ReplicationGroups: z
      .intersection(
        ReplicationGroupListSchema,
        z
          .any()
          .meta({
            description:
              'A list of replication groups. Each item in the list contains detailed information about one replication group.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of a <code>DescribeReplicationGroups</code> operation.',
  })

export type ReplicationGroupMessage = z.infer<typeof ReplicationGroupMessageSchema>

export const RecurringChargeSchema = z
  .object({
    RecurringChargeAmount: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The monetary amount of the recurring charge.' }),
      )
      .exactOptional(),
    RecurringChargeFrequency: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The frequency of the recurring charge.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the specific price and frequency of a recurring charges for a reserved cache node, or for a reserved cache node offering.',
  })

export type RecurringCharge = z.infer<typeof RecurringChargeSchema>

export const RecurringChargeListSchema = z.array(z.intersection(RecurringChargeSchema, z.any()))

export type RecurringChargeList = z.infer<typeof RecurringChargeListSchema>

export const ReservedCacheNodeSchema = z
  .object({
    ReservedCacheNodeId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique identifier for the reservation.' }),
      )
      .exactOptional(),
    ReservedCacheNodesOfferingId: z
      .intersection(StringSchema, z.any().meta({ description: 'The offering identifier.' }))
      .exactOptional(),
    CacheNodeType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The cache node type for the reserved cache nodes.</p> <p>The following node types are supported by ElastiCache. Generally speaking, the current generation types provide more memory and computational power at lower cost when compared to their equivalent previous generation counterparts.</p> <ul> <li> <p>General purpose:</p> <ul> <li> <p>Current generation: </p> <p> <b>M6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward): <code>cache.m6g.large</code>, <code>cache.m6g.xlarge</code>, <code>cache.m6g.2xlarge</code>, <code>cache.m6g.4xlarge</code>, <code>cache.m6g.8xlarge</code>, <code>cache.m6g.12xlarge</code>, <code>cache.m6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>M5 node types:</b> <code>cache.m5.large</code>, <code>cache.m5.xlarge</code>, <code>cache.m5.2xlarge</code>, <code>cache.m5.4xlarge</code>, <code>cache.m5.12xlarge</code>, <code>cache.m5.24xlarge</code> </p> <p> <b>M4 node types:</b> <code>cache.m4.large</code>, <code>cache.m4.xlarge</code>, <code>cache.m4.2xlarge</code>, <code>cache.m4.4xlarge</code>, <code>cache.m4.10xlarge</code> </p> <p> <b>T4g node types</b> (available only for Redis engine version 5.0.6 onward and Memcached engine version 1.5.16 onward): <code>cache.t4g.micro</code>, <code>cache.t4g.small</code>, <code>cache.t4g.medium</code> </p> <p> <b>T3 node types:</b> <code>cache.t3.micro</code>, <code>cache.t3.small</code>, <code>cache.t3.medium</code> </p> <p> <b>T2 node types:</b> <code>cache.t2.micro</code>, <code>cache.t2.small</code>, <code>cache.t2.medium</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>T1 node types:</b> <code>cache.t1.micro</code> </p> <p> <b>M1 node types:</b> <code>cache.m1.small</code>, <code>cache.m1.medium</code>, <code>cache.m1.large</code>, <code>cache.m1.xlarge</code> </p> <p> <b>M3 node types:</b> <code>cache.m3.medium</code>, <code>cache.m3.large</code>, <code>cache.m3.xlarge</code>, <code>cache.m3.2xlarge</code> </p> </li> </ul> </li> <li> <p>Compute optimized:</p> <ul> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>C1 node types:</b> <code>cache.c1.xlarge</code> </p> </li> </ul> </li> <li> <p>Memory optimized:</p> <ul> <li> <p>Current generation: </p> <p> <b>R6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward).</p> <p> <code>cache.r6g.large</code>, <code>cache.r6g.xlarge</code>, <code>cache.r6g.2xlarge</code>, <code>cache.r6g.4xlarge</code>, <code>cache.r6g.8xlarge</code>, <code>cache.r6g.12xlarge</code>, <code>cache.r6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>R5 node types:</b> <code>cache.r5.large</code>, <code>cache.r5.xlarge</code>, <code>cache.r5.2xlarge</code>, <code>cache.r5.4xlarge</code>, <code>cache.r5.12xlarge</code>, <code>cache.r5.24xlarge</code> </p> <p> <b>R4 node types:</b> <code>cache.r4.large</code>, <code>cache.r4.xlarge</code>, <code>cache.r4.2xlarge</code>, <code>cache.r4.4xlarge</code>, <code>cache.r4.8xlarge</code>, <code>cache.r4.16xlarge</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>M2 node types:</b> <code>cache.m2.xlarge</code>, <code>cache.m2.2xlarge</code>, <code>cache.m2.4xlarge</code> </p> <p> <b>R3 node types:</b> <code>cache.r3.large</code>, <code>cache.r3.xlarge</code>, <code>cache.r3.2xlarge</code>, <code>cache.r3.4xlarge</code>, <code>cache.r3.8xlarge</code> </p> </li> </ul> </li> </ul> <p> <b>Additional node type info</b> </p> <ul> <li> <p>All current generation instance types are created in Amazon VPC by default.</p> </li> <li> <p>Redis append-only files (AOF) are not supported for T1 or T2 instances.</p> </li> <li> <p>Redis Multi-AZ with automatic failover is not supported on T1 instances.</p> </li> <li> <p>Redis configuration variables <code>appendonly</code> and <code>appendfsync</code> are not supported on Redis version 2.8.22 and later.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The time the reservation started.' }),
      )
      .exactOptional(),
    Duration: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The duration of the reservation in seconds.' }),
      )
      .exactOptional(),
    FixedPrice: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The fixed price charged for this reserved cache node.' }),
      )
      .exactOptional(),
    UsagePrice: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The hourly price charged for this reserved cache node.' }),
      )
      .exactOptional(),
    CacheNodeCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of cache nodes that have been reserved.' }),
      )
      .exactOptional(),
    ProductDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description of the reserved cache node.' }),
      )
      .exactOptional(),
    OfferingType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The offering type of this reserved cache node.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The state of the reserved cache node.' }),
      )
      .exactOptional(),
    RecurringCharges: z
      .intersection(
        RecurringChargeListSchema,
        z
          .any()
          .meta({ description: 'The recurring price charged to run this reserved cache node.' }),
      )
      .exactOptional(),
    ReservationARN: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the reserved cache node.</p> <p>Example: <code>arn:aws:elasticache:us-east-1:123456789012:reserved-instance:ri-2017-03-27-08-33-25-582</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the output of a <code>PurchaseReservedCacheNodesOffering</code> operation.',
  })

export type ReservedCacheNode = z.infer<typeof ReservedCacheNodeSchema>

export const ReservedCacheNodeListSchema = z.array(z.intersection(ReservedCacheNodeSchema, z.any()))

export type ReservedCacheNodeList = z.infer<typeof ReservedCacheNodeListSchema>

export const ReservedCacheNodeMessageSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'Provides an identifier to allow retrieval of paginated results.' }),
      )
      .exactOptional(),
    ReservedCacheNodes: z
      .intersection(
        ReservedCacheNodeListSchema,
        z
          .any()
          .meta({
            description:
              'A list of reserved cache nodes. Each element in the list contains detailed information about one node.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of a <code>DescribeReservedCacheNodes</code> operation.',
  })

export type ReservedCacheNodeMessage = z.infer<typeof ReservedCacheNodeMessageSchema>

export const ReservedCacheNodesOfferingSchema = z
  .object({
    ReservedCacheNodesOfferingId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A unique identifier for the reserved cache node offering.' }),
      )
      .exactOptional(),
    CacheNodeType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The cache node type for the reserved cache node.</p> <p>The following node types are supported by ElastiCache. Generally speaking, the current generation types provide more memory and computational power at lower cost when compared to their equivalent previous generation counterparts.</p> <ul> <li> <p>General purpose:</p> <ul> <li> <p>Current generation: </p> <p> <b>M6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward): <code>cache.m6g.large</code>, <code>cache.m6g.xlarge</code>, <code>cache.m6g.2xlarge</code>, <code>cache.m6g.4xlarge</code>, <code>cache.m6g.8xlarge</code>, <code>cache.m6g.12xlarge</code>, <code>cache.m6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>M5 node types:</b> <code>cache.m5.large</code>, <code>cache.m5.xlarge</code>, <code>cache.m5.2xlarge</code>, <code>cache.m5.4xlarge</code>, <code>cache.m5.12xlarge</code>, <code>cache.m5.24xlarge</code> </p> <p> <b>M4 node types:</b> <code>cache.m4.large</code>, <code>cache.m4.xlarge</code>, <code>cache.m4.2xlarge</code>, <code>cache.m4.4xlarge</code>, <code>cache.m4.10xlarge</code> </p> <p> <b>T4g node types</b> (available only for Redis engine version 5.0.6 onward and Memcached engine version 1.5.16 onward): <code>cache.t4g.micro</code>, <code>cache.t4g.small</code>, <code>cache.t4g.medium</code> </p> <p> <b>T3 node types:</b> <code>cache.t3.micro</code>, <code>cache.t3.small</code>, <code>cache.t3.medium</code> </p> <p> <b>T2 node types:</b> <code>cache.t2.micro</code>, <code>cache.t2.small</code>, <code>cache.t2.medium</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>T1 node types:</b> <code>cache.t1.micro</code> </p> <p> <b>M1 node types:</b> <code>cache.m1.small</code>, <code>cache.m1.medium</code>, <code>cache.m1.large</code>, <code>cache.m1.xlarge</code> </p> <p> <b>M3 node types:</b> <code>cache.m3.medium</code>, <code>cache.m3.large</code>, <code>cache.m3.xlarge</code>, <code>cache.m3.2xlarge</code> </p> </li> </ul> </li> <li> <p>Compute optimized:</p> <ul> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>C1 node types:</b> <code>cache.c1.xlarge</code> </p> </li> </ul> </li> <li> <p>Memory optimized:</p> <ul> <li> <p>Current generation: </p> <p> <b>R6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward).</p> <p> <code>cache.r6g.large</code>, <code>cache.r6g.xlarge</code>, <code>cache.r6g.2xlarge</code>, <code>cache.r6g.4xlarge</code>, <code>cache.r6g.8xlarge</code>, <code>cache.r6g.12xlarge</code>, <code>cache.r6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>R5 node types:</b> <code>cache.r5.large</code>, <code>cache.r5.xlarge</code>, <code>cache.r5.2xlarge</code>, <code>cache.r5.4xlarge</code>, <code>cache.r5.12xlarge</code>, <code>cache.r5.24xlarge</code> </p> <p> <b>R4 node types:</b> <code>cache.r4.large</code>, <code>cache.r4.xlarge</code>, <code>cache.r4.2xlarge</code>, <code>cache.r4.4xlarge</code>, <code>cache.r4.8xlarge</code>, <code>cache.r4.16xlarge</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>M2 node types:</b> <code>cache.m2.xlarge</code>, <code>cache.m2.2xlarge</code>, <code>cache.m2.4xlarge</code> </p> <p> <b>R3 node types:</b> <code>cache.r3.large</code>, <code>cache.r3.xlarge</code>, <code>cache.r3.2xlarge</code>, <code>cache.r3.4xlarge</code>, <code>cache.r3.8xlarge</code> </p> </li> </ul> </li> </ul> <p> <b>Additional node type info</b> </p> <ul> <li> <p>All current generation instance types are created in Amazon VPC by default.</p> </li> <li> <p>Redis append-only files (AOF) are not supported for T1 or T2 instances.</p> </li> <li> <p>Redis Multi-AZ with automatic failover is not supported on T1 instances.</p> </li> <li> <p>Redis configuration variables <code>appendonly</code> and <code>appendfsync</code> are not supported on Redis version 2.8.22 and later.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Duration: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The duration of the offering. in seconds.' }),
      )
      .exactOptional(),
    FixedPrice: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The fixed price charged for this offering.' }),
      )
      .exactOptional(),
    UsagePrice: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The hourly price charged for this offering.' }),
      )
      .exactOptional(),
    ProductDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The cache engine used by the offering.' }),
      )
      .exactOptional(),
    OfferingType: z
      .intersection(StringSchema, z.any().meta({ description: 'The offering type.' }))
      .exactOptional(),
    RecurringCharges: z
      .intersection(
        RecurringChargeListSchema,
        z
          .any()
          .meta({ description: 'The recurring price charged to run this reserved cache node.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes all of the attributes of a reserved cache node offering.' })

export type ReservedCacheNodesOffering = z.infer<typeof ReservedCacheNodesOfferingSchema>

export const ReservedCacheNodesOfferingListSchema = z.array(
  z.intersection(ReservedCacheNodesOfferingSchema, z.any()),
)

export type ReservedCacheNodesOfferingList = z.infer<typeof ReservedCacheNodesOfferingListSchema>

export const ReservedCacheNodesOfferingMessageSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'Provides an identifier to allow retrieval of paginated results.' }),
      )
      .exactOptional(),
    ReservedCacheNodesOfferings: z
      .intersection(
        ReservedCacheNodesOfferingListSchema,
        z
          .any()
          .meta({
            description:
              'A list of reserved cache node offerings. Each element in the list contains detailed information about one offering.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the output of a <code>DescribeReservedCacheNodesOfferings</code> operation.',
  })

export type ReservedCacheNodesOfferingMessage = z.infer<
  typeof ReservedCacheNodesOfferingMessageSchema
>

export const ReservedCacheNodesOfferingNotFoundFaultSchema = z.any()

export type ReservedCacheNodesOfferingNotFoundFault = z.infer<
  typeof ReservedCacheNodesOfferingNotFoundFaultSchema
>

export const ServiceUpdateSeveritySchema = z.enum(['critical', 'important', 'medium', 'low'])

export type ServiceUpdateSeverity = z.infer<typeof ServiceUpdateSeveritySchema>

export const ServiceUpdateStatusSchema = z.enum(['available', 'cancelled', 'expired'])

export type ServiceUpdateStatus = z.infer<typeof ServiceUpdateStatusSchema>

export const ServiceUpdateTypeSchema = z.literal('security-update')

export type ServiceUpdateType = z.infer<typeof ServiceUpdateTypeSchema>

export const ServiceUpdateSchema = z
  .object({
    ServiceUpdateName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique ID of the service update' }),
      )
      .exactOptional(),
    ServiceUpdateReleaseDate: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The date when the service update is initially available' }),
      )
      .exactOptional(),
    ServiceUpdateEndDate: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({ description: 'The date after which the service update is no longer available' }),
      )
      .exactOptional(),
    ServiceUpdateSeverity: z
      .intersection(
        ServiceUpdateSeveritySchema,
        z.any().meta({ description: 'The severity of the service update' }),
      )
      .exactOptional(),
    ServiceUpdateRecommendedApplyByDate: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'The recommendend date to apply the service update in order to ensure compliance. For information on compliance, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/elasticache-compliance.html#elasticache-compliance-self-service">Self-Service Security Updates for Compliance</a>.',
          }),
      )
      .exactOptional(),
    ServiceUpdateStatus: z
      .intersection(
        ServiceUpdateStatusSchema,
        z.any().meta({ description: 'The status of the service update' }),
      )
      .exactOptional(),
    ServiceUpdateDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Provides details of the service update' }),
      )
      .exactOptional(),
    ServiceUpdateType: z
      .intersection(
        ServiceUpdateTypeSchema,
        z.any().meta({ description: 'Reflects the nature of the service update' }),
      )
      .exactOptional(),
    Engine: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Elasticache engine to which the update applies. Either Redis or Memcached',
          }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Elasticache engine version to which the update applies. Either Redis or Memcached engine version',
          }),
      )
      .exactOptional(),
    AutoUpdateAfterRecommendedApplyByDate: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the service update will be automatically applied once the recommended apply-by date has expired. ',
          }),
      )
      .exactOptional(),
    EstimatedUpdateTime: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The estimated length of time the service update will take' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An update that you can apply to your Redis clusters.' })

export type ServiceUpdate = z.infer<typeof ServiceUpdateSchema>

export const ServiceUpdateListSchema = z.array(z.intersection(ServiceUpdateSchema, z.any()))

export type ServiceUpdateList = z.infer<typeof ServiceUpdateListSchema>

export const ServiceUpdatesMessageSchema = z.object({
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
    )
    .exactOptional(),
  ServiceUpdates: z
    .intersection(
      ServiceUpdateListSchema,
      z.any().meta({ description: 'A list of service updates' }),
    )
    .exactOptional(),
})

export type ServiceUpdatesMessage = z.infer<typeof ServiceUpdatesMessageSchema>

export const SnapshotListSchema = z.array(z.intersection(SnapshotSchema, z.any()))

export type SnapshotList = z.infer<typeof SnapshotListSchema>

export const DescribeSnapshotsListMessageSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
    Snapshots: z
      .intersection(
        SnapshotListSchema,
        z
          .any()
          .meta({
            description:
              'A list of snapshots. Each item in the list contains detailed information about one snapshot.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <code>DescribeSnapshots</code> operation.' })

export type DescribeSnapshotsListMessage = z.infer<typeof DescribeSnapshotsListMessageSchema>

export const SlaMetSchema = z.enum(['yes', 'no', 'n/a'])

export type SlaMet = z.infer<typeof SlaMetSchema>

export const NodeUpdateStatusSchema = z.enum([
  'not-applied',
  'waiting-to-start',
  'in-progress',
  'stopping',
  'stopped',
  'complete',
])

export type NodeUpdateStatus = z.infer<typeof NodeUpdateStatusSchema>

export const NodeUpdateInitiatedBySchema = z.enum(['system', 'customer'])

export type NodeUpdateInitiatedBy = z.infer<typeof NodeUpdateInitiatedBySchema>

export const NodeGroupMemberUpdateStatusSchema = z
  .object({
    CacheClusterId: z
      .intersection(StringSchema, z.any().meta({ description: 'The cache cluster ID' }))
      .exactOptional(),
    CacheNodeId: z
      .intersection(StringSchema, z.any().meta({ description: 'The node ID of the cache cluster' }))
      .exactOptional(),
    NodeUpdateStatus: z
      .intersection(
        NodeUpdateStatusSchema,
        z.any().meta({ description: 'The update status of the node' }),
      )
      .exactOptional(),
    NodeDeletionDate: z
      .intersection(TStampSchema, z.any().meta({ description: 'The deletion date of the node' }))
      .exactOptional(),
    NodeUpdateStartDate: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The start date of the update for a node' }),
      )
      .exactOptional(),
    NodeUpdateEndDate: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The end date of the update for a node' }),
      )
      .exactOptional(),
    NodeUpdateInitiatedBy: z
      .intersection(
        NodeUpdateInitiatedBySchema,
        z
          .any()
          .meta({
            description:
              'Reflects whether the update was initiated by the customer or automatically applied',
          }),
      )
      .exactOptional(),
    NodeUpdateInitiatedDate: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The date when the update is triggered' }),
      )
      .exactOptional(),
    NodeUpdateStatusModifiedDate: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The date when the NodeUpdateStatus was last modified' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The status of the service update on the node group member ' })

export type NodeGroupMemberUpdateStatus = z.infer<typeof NodeGroupMemberUpdateStatusSchema>

export const NodeGroupMemberUpdateStatusListSchema = z.array(
  z.intersection(NodeGroupMemberUpdateStatusSchema, z.any()),
)

export type NodeGroupMemberUpdateStatusList = z.infer<typeof NodeGroupMemberUpdateStatusListSchema>

export const NodeGroupUpdateStatusSchema = z
  .object({
    NodeGroupId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the node group' }))
      .exactOptional(),
    NodeGroupMemberUpdateStatus: z
      .intersection(
        NodeGroupMemberUpdateStatusListSchema,
        z.any().meta({ description: 'The status of the service update on the node group member' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The status of the service update on the node group ' })

export type NodeGroupUpdateStatus = z.infer<typeof NodeGroupUpdateStatusSchema>

export const NodeGroupUpdateStatusListSchema = z.array(
  z.intersection(NodeGroupUpdateStatusSchema, z.any()),
)

export type NodeGroupUpdateStatusList = z.infer<typeof NodeGroupUpdateStatusListSchema>

export const CacheNodeUpdateStatusSchema = z
  .object({
    CacheNodeId: z
      .intersection(StringSchema, z.any().meta({ description: 'The node ID of the cache cluster' }))
      .exactOptional(),
    NodeUpdateStatus: z
      .intersection(
        NodeUpdateStatusSchema,
        z.any().meta({ description: 'The update status of the node' }),
      )
      .exactOptional(),
    NodeDeletionDate: z
      .intersection(TStampSchema, z.any().meta({ description: 'The deletion date of the node' }))
      .exactOptional(),
    NodeUpdateStartDate: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The start date of the update for a node' }),
      )
      .exactOptional(),
    NodeUpdateEndDate: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The end date of the update for a node' }),
      )
      .exactOptional(),
    NodeUpdateInitiatedBy: z
      .intersection(
        NodeUpdateInitiatedBySchema,
        z
          .any()
          .meta({
            description:
              'Reflects whether the update was initiated by the customer or automatically applied',
          }),
      )
      .exactOptional(),
    NodeUpdateInitiatedDate: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The date when the update is triggered' }),
      )
      .exactOptional(),
    NodeUpdateStatusModifiedDate: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The date when the NodeUpdateStatus was last modified&gt;' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The status of the service update on the cache node' })

export type CacheNodeUpdateStatus = z.infer<typeof CacheNodeUpdateStatusSchema>

export const CacheNodeUpdateStatusListSchema = z.array(
  z.intersection(CacheNodeUpdateStatusSchema, z.any()),
)

export type CacheNodeUpdateStatusList = z.infer<typeof CacheNodeUpdateStatusListSchema>

export const UpdateActionSchema = z
  .object({
    ReplicationGroupId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the replication group' }))
      .exactOptional(),
    CacheClusterId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the cache cluster' }))
      .exactOptional(),
    ServiceUpdateName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique ID of the service update' }),
      )
      .exactOptional(),
    ServiceUpdateReleaseDate: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The date the update is first available' }),
      )
      .exactOptional(),
    ServiceUpdateSeverity: z
      .intersection(
        ServiceUpdateSeveritySchema,
        z.any().meta({ description: 'The severity of the service update' }),
      )
      .exactOptional(),
    ServiceUpdateStatus: z
      .intersection(
        ServiceUpdateStatusSchema,
        z.any().meta({ description: 'The status of the service update' }),
      )
      .exactOptional(),
    ServiceUpdateRecommendedApplyByDate: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'The recommended date to apply the service update to ensure compliance. For information on compliance, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/elasticache-compliance.html#elasticache-compliance-self-service">Self-Service Security Updates for Compliance</a>.',
          }),
      )
      .exactOptional(),
    ServiceUpdateType: z
      .intersection(
        ServiceUpdateTypeSchema,
        z.any().meta({ description: 'Reflects the nature of the service update ' }),
      )
      .exactOptional(),
    UpdateActionAvailableDate: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description: 'The date that the service update is available to a replication group',
          }),
      )
      .exactOptional(),
    UpdateActionStatus: z
      .intersection(
        UpdateActionStatusSchema,
        z.any().meta({ description: 'The status of the update action' }),
      )
      .exactOptional(),
    NodesUpdated: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The progress of the service update on the replication group' }),
      )
      .exactOptional(),
    UpdateActionStatusModifiedDate: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The date when the UpdateActionStatus was last modified' }),
      )
      .exactOptional(),
    SlaMet: z
      .intersection(
        SlaMetSchema,
        z
          .any()
          .meta({
            description:
              'If yes, all nodes in the replication group have been updated by the recommended apply-by date. If no, at least one node in the replication group have not been updated by the recommended apply-by date. If N/A, the replication group was created after the recommended apply-by date.',
          }),
      )
      .exactOptional(),
    NodeGroupUpdateStatus: z
      .intersection(
        NodeGroupUpdateStatusListSchema,
        z.any().meta({ description: 'The status of the service update on the node group' }),
      )
      .exactOptional(),
    CacheNodeUpdateStatus: z
      .intersection(
        CacheNodeUpdateStatusListSchema,
        z.any().meta({ description: 'The status of the service update on the cache node' }),
      )
      .exactOptional(),
    EstimatedUpdateTime: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The estimated length of time for the update to complete' }),
      )
      .exactOptional(),
    Engine: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Elasticache engine to which the update applies. Either Redis or Memcached',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The status of the service update for a specific replication group' })

export type UpdateAction = z.infer<typeof UpdateActionSchema>

export const UpdateActionListSchema = z.array(z.intersection(UpdateActionSchema, z.any()))

export type UpdateActionList = z.infer<typeof UpdateActionListSchema>

export const UpdateActionsMessageSchema = z.object({
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
    )
    .exactOptional(),
  UpdateActions: z
    .intersection(
      UpdateActionListSchema,
      z.any().meta({ description: 'Returns a list of update actions' }),
    )
    .exactOptional(),
})

export type UpdateActionsMessage = z.infer<typeof UpdateActionsMessageSchema>

export const UserGroupListSchema = z.array(UserGroupSchema)

export type UserGroupList = z.infer<typeof UserGroupListSchema>

export const DescribeUserGroupsResultSchema = z.object({
  UserGroups: z
    .intersection(
      UserGroupListSchema,
      z.any().meta({ description: 'Returns a list of user groups.' }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by MaxRecords. &gt;',
        }),
    )
    .exactOptional(),
})

export type DescribeUserGroupsResult = z.infer<typeof DescribeUserGroupsResultSchema>

export const UserListSchema = z.array(UserSchema)

export type UserList = z.infer<typeof UserListSchema>

export const DescribeUsersResultSchema = z.object({
  Users: z
    .intersection(UserListSchema, z.any().meta({ description: 'A list of users.' }))
    .exactOptional(),
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by MaxRecords. &gt;',
        }),
    )
    .exactOptional(),
})

export type DescribeUsersResult = z.infer<typeof DescribeUsersResultSchema>

export const FilterNameSchema = z.string().regex(/.*\S.*/)

export type FilterName = z.infer<typeof FilterNameSchema>

export const FilterValueSchema = z.string().regex(/.*\S.*/)

export type FilterValue = z.infer<typeof FilterValueSchema>

export const FilterValueListSchema = z.array(FilterValueSchema).min(1)

export type FilterValueList = z.infer<typeof FilterValueListSchema>

export const FilterSchema = z
  .object({
    Name: z.intersection(
      FilterNameSchema,
      z.any().meta({ description: 'The property being filtered. For example, UserId.' }),
    ),
    Values: z.intersection(
      FilterValueListSchema,
      z.any().meta({ description: 'The property values to filter on. For example, "user-123".' }),
    ),
  })
  .meta({
    description: 'Used to streamline results of a search based on the property being filtered.',
  })

export type Filter = z.infer<typeof FilterSchema>

export const DisassociateGlobalReplicationGroupResultSchema = z.object({
  GlobalReplicationGroup: GlobalReplicationGroupSchema.exactOptional(),
})

export type DisassociateGlobalReplicationGroupResult = z.infer<
  typeof DisassociateGlobalReplicationGroupResultSchema
>

export const FailoverGlobalReplicationGroupResultSchema = z.object({
  GlobalReplicationGroup: GlobalReplicationGroupSchema.exactOptional(),
})

export type FailoverGlobalReplicationGroupResult = z.infer<
  typeof FailoverGlobalReplicationGroupResultSchema
>

export const IncreaseNodeGroupsInGlobalReplicationGroupResultSchema = z.object({
  GlobalReplicationGroup: GlobalReplicationGroupSchema.exactOptional(),
})

export type IncreaseNodeGroupsInGlobalReplicationGroupResult = z.infer<
  typeof IncreaseNodeGroupsInGlobalReplicationGroupResultSchema
>

export const ReshardingConfigurationSchema = z
  .object({
    NodeGroupId: z
      .intersection(
        AllowedNodeGroupIdSchema,
        z
          .any()
          .meta({
            description:
              'Either the ElastiCache for Redis supplied 4-digit id or a user supplied id for the node group these configuration values apply to.',
          }),
      )
      .exactOptional(),
    PreferredAvailabilityZones: z
      .intersection(
        AvailabilityZonesListSchema,
        z
          .any()
          .meta({
            description: 'A list of preferred availability zones for the nodes in this cluster.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A list of <code>PreferredAvailabilityZones</code> objects that specifies the configuration of a node group in the resharded cluster.',
  })

export type ReshardingConfiguration = z.infer<typeof ReshardingConfigurationSchema>

export const ReshardingConfigurationListSchema = z.array(
  z.intersection(ReshardingConfigurationSchema, z.any()),
)

export type ReshardingConfigurationList = z.infer<typeof ReshardingConfigurationListSchema>

export const RegionalConfigurationSchema = z
  .object({
    ReplicationGroupId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the secondary cluster' }),
    ),
    ReplicationGroupRegion: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon region where the cluster is stored' }),
    ),
    ReshardingConfiguration: z.intersection(
      ReshardingConfigurationListSchema,
      z
        .any()
        .meta({
          description:
            'A list of <code>PreferredAvailabilityZones</code> objects that specifies the configuration of a node group in the resharded cluster. ',
        }),
    ),
  })
  .meta({ description: 'A list of the replication groups ' })

export type RegionalConfiguration = z.infer<typeof RegionalConfigurationSchema>

export const IncreaseReplicaCountResultSchema = z.object({
  ReplicationGroup: ReplicationGroupSchema.exactOptional(),
})

export type IncreaseReplicaCountResult = z.infer<typeof IncreaseReplicaCountResultSchema>

export const InvalidKMSKeyFaultSchema = z.any()

export type InvalidKMSKeyFault = z.infer<typeof InvalidKMSKeyFaultSchema>

export const NodeTypeListSchema = z.array(StringSchema)

export type NodeTypeList = z.infer<typeof NodeTypeListSchema>

export const AllowedNodeTypeModificationsMessageSchema = z
  .object({
    ScaleUpModifications: z
      .intersection(
        NodeTypeListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A string list, each element of which specifies a cache node type which you can use to scale your cluster or replication group.</p> <p>When scaling up a Redis cluster or replication group using <code>ModifyCacheCluster</code> or <code>ModifyReplicationGroup</code>, use a value from this list for the <code>CacheNodeType</code> parameter.</p>',
          }),
      )
      .exactOptional(),
    ScaleDownModifications: z
      .intersection(
        NodeTypeListSchema,
        z
          .any()
          .meta({
            description:
              'A string list, each element of which specifies a cache node type which you can use to scale your cluster or replication group. When scaling down a Redis cluster or replication group using ModifyCacheCluster or ModifyReplicationGroup, use a value from this list for the CacheNodeType parameter. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the allowed node types you can use to modify your cluster or replication group.',
  })

export type AllowedNodeTypeModificationsMessage = z.infer<
  typeof AllowedNodeTypeModificationsMessageSchema
>

export const ModifyCacheClusterResultSchema = z.object({
  CacheCluster: CacheClusterSchema.exactOptional(),
})

export type ModifyCacheClusterResult = z.infer<typeof ModifyCacheClusterResultSchema>

export const CacheParameterGroupNameMessageSchema = z
  .object({
    CacheParameterGroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the cache parameter group.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Represents the output of one of the following operations:</p> <ul> <li> <p> <code>ModifyCacheParameterGroup</code> </p> </li> <li> <p> <code>ResetCacheParameterGroup</code> </p> </li> </ul>',
  })

export type CacheParameterGroupNameMessage = z.infer<typeof CacheParameterGroupNameMessageSchema>

export const ParameterNameValueSchema = z
  .object({
    ParameterName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the parameter.' }))
      .exactOptional(),
    ParameterValue: z
      .intersection(StringSchema, z.any().meta({ description: 'The value of the parameter.' }))
      .exactOptional(),
  })
  .meta({
    description: 'Describes a name-value pair that is used to update the value of a parameter.',
  })

export type ParameterNameValue = z.infer<typeof ParameterNameValueSchema>

export const ModifyCacheSubnetGroupResultSchema = z.object({
  CacheSubnetGroup: CacheSubnetGroupSchema.exactOptional(),
})

export type ModifyCacheSubnetGroupResult = z.infer<typeof ModifyCacheSubnetGroupResultSchema>

export const SubnetInUseSchema = z.any()

export type SubnetInUse = z.infer<typeof SubnetInUseSchema>

export const ModifyGlobalReplicationGroupResultSchema = z.object({
  GlobalReplicationGroup: GlobalReplicationGroupSchema.exactOptional(),
})

export type ModifyGlobalReplicationGroupResult = z.infer<
  typeof ModifyGlobalReplicationGroupResultSchema
>

export const ModifyReplicationGroupResultSchema = z.object({
  ReplicationGroup: ReplicationGroupSchema.exactOptional(),
})

export type ModifyReplicationGroupResult = z.infer<typeof ModifyReplicationGroupResultSchema>

export const ModifyReplicationGroupShardConfigurationResultSchema = z.object({
  ReplicationGroup: ReplicationGroupSchema.exactOptional(),
})

export type ModifyReplicationGroupShardConfigurationResult = z.infer<
  typeof ModifyReplicationGroupShardConfigurationResultSchema
>

export const PurchaseReservedCacheNodesOfferingResultSchema = z.object({
  ReservedCacheNode: ReservedCacheNodeSchema.exactOptional(),
})

export type PurchaseReservedCacheNodesOfferingResult = z.infer<
  typeof PurchaseReservedCacheNodesOfferingResultSchema
>

export const ReservedCacheNodeAlreadyExistsFaultSchema = z.any()

export type ReservedCacheNodeAlreadyExistsFault = z.infer<
  typeof ReservedCacheNodeAlreadyExistsFaultSchema
>

export const ReservedCacheNodeQuotaExceededFaultSchema = z.any()

export type ReservedCacheNodeQuotaExceededFault = z.infer<
  typeof ReservedCacheNodeQuotaExceededFaultSchema
>

export const RebalanceSlotsInGlobalReplicationGroupResultSchema = z.object({
  GlobalReplicationGroup: GlobalReplicationGroupSchema.exactOptional(),
})

export type RebalanceSlotsInGlobalReplicationGroupResult = z.infer<
  typeof RebalanceSlotsInGlobalReplicationGroupResultSchema
>

export const RebootCacheClusterResultSchema = z.object({
  CacheCluster: CacheClusterSchema.exactOptional(),
})

export type RebootCacheClusterResult = z.infer<typeof RebootCacheClusterResultSchema>

export const TagNotFoundFaultSchema = z.any()

export type TagNotFoundFault = z.infer<typeof TagNotFoundFaultSchema>

export const RevokeCacheSecurityGroupIngressResultSchema = z.object({
  CacheSecurityGroup: CacheSecurityGroupSchema.exactOptional(),
})

export type RevokeCacheSecurityGroupIngressResult = z.infer<
  typeof RevokeCacheSecurityGroupIngressResultSchema
>

export const AuthorizationNotFoundFaultSchema = z.any()

export type AuthorizationNotFoundFault = z.infer<typeof AuthorizationNotFoundFaultSchema>

export const StartMigrationResponseSchema = z.object({
  ReplicationGroup: ReplicationGroupSchema.exactOptional(),
})

export type StartMigrationResponse = z.infer<typeof StartMigrationResponseSchema>

export const CustomerNodeEndpointSchema = z
  .object({
    Address: z
      .intersection(StringSchema, z.any().meta({ description: 'The address of the node endpoint' }))
      .exactOptional(),
    Port: z
      .intersection(
        IntegerOptionalSchema,
        z.any().meta({ description: 'The port of the node endpoint' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The endpoint from which data should be migrated.' })

export type CustomerNodeEndpoint = z.infer<typeof CustomerNodeEndpointSchema>

export const ReplicationGroupAlreadyUnderMigrationFaultSchema = z.any()

export type ReplicationGroupAlreadyUnderMigrationFault = z.infer<
  typeof ReplicationGroupAlreadyUnderMigrationFaultSchema
>

export const TestFailoverResultSchema = z.object({
  ReplicationGroup: ReplicationGroupSchema.exactOptional(),
})

export type TestFailoverResult = z.infer<typeof TestFailoverResultSchema>

export const APICallRateForCustomerExceededFaultSchema = z.any()

export type APICallRateForCustomerExceededFault = z.infer<
  typeof APICallRateForCustomerExceededFaultSchema
>

export const NodeGroupNotFoundFaultSchema = z.any()

export type NodeGroupNotFoundFault = z.infer<typeof NodeGroupNotFoundFaultSchema>

export const TestFailoverNotAvailableFaultSchema = z.any()

export type TestFailoverNotAvailableFault = z.infer<typeof TestFailoverNotAvailableFaultSchema>

export const AZModeSchema = z.enum(['single-az', 'cross-az'])

export type AZMode = z.infer<typeof AZModeSchema>

export const AccessStringSchema = z.string().regex(/.*\S.*/)

export type AccessString = z.infer<typeof AccessStringSchema>

export const AddTagsToResourceMessageSchema = z
  .object({
    ResourceName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the resource to which the tags are to be added, for example <code>arn:aws:elasticache:us-west-2:0123456789:cluster:myCluster</code> or <code>arn:aws:elasticache:us-west-2:0123456789:snapshot:mySnapshot</code>. ElastiCache resources are <i>cluster</i> and <i>snapshot</i>.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Service Namespaces</a>.</p>',
        }),
    ),
    Tags: z.intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'A list of tags to be added to this resource. A tag is a key-value pair. A tag key must be accompanied by a tag value, although null is accepted.',
        }),
    ),
  })
  .meta({ description: 'Represents the input of an AddTagsToResource operation.' })

export type AddTagsToResourceMessage = z.infer<typeof AddTagsToResourceMessageSchema>

export const AuthTokenUpdateStrategyTypeSchema = z.enum(['SET', 'ROTATE', 'DELETE'])

export type AuthTokenUpdateStrategyType = z.infer<typeof AuthTokenUpdateStrategyTypeSchema>

export const AuthenticationModeSchema = z
  .object({
    Type: z
      .intersection(
        InputAuthenticationTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the authentication type. Possible options are IAM authentication, password and no password.',
          }),
      )
      .exactOptional(),
    Passwords: z
      .intersection(
        PasswordListInputSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the passwords to use for authentication if <code>Type</code> is set to <code>password</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the authentication mode to use.' })

export type AuthenticationMode = z.infer<typeof AuthenticationModeSchema>

export const AuthorizeCacheSecurityGroupIngressMessageSchema = z
  .object({
    CacheSecurityGroupName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The cache security group that allows network ingress.' }),
    ),
    EC2SecurityGroupName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon EC2 security group to be authorized for ingress to the cache security group.',
        }),
    ),
    EC2SecurityGroupOwnerId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon account number of the Amazon EC2 security group owner. Note that this is not the same thing as an Amazon access key ID - you must provide a valid Amazon account number for this parameter.',
        }),
    ),
  })
  .meta({ description: 'Represents the input of an AuthorizeCacheSecurityGroupIngress operation.' })

export type AuthorizeCacheSecurityGroupIngressMessage = z.infer<
  typeof AuthorizeCacheSecurityGroupIngressMessageSchema
>

export const ReplicationGroupIdListSchema = z.array(StringSchema).max(20)

export type ReplicationGroupIdList = z.infer<typeof ReplicationGroupIdListSchema>

export const CacheClusterIdListSchema = z.array(StringSchema).max(20)

export type CacheClusterIdList = z.infer<typeof CacheClusterIdListSchema>

export const BatchApplyUpdateActionMessageSchema = z.object({
  ReplicationGroupIds: z
    .intersection(
      ReplicationGroupIdListSchema,
      z.any().meta({ description: 'The replication group IDs' }),
    )
    .exactOptional(),
  CacheClusterIds: z
    .intersection(CacheClusterIdListSchema, z.any().meta({ description: 'The cache cluster IDs' }))
    .exactOptional(),
  ServiceUpdateName: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The unique ID of the service update' }),
  ),
})

export type BatchApplyUpdateActionMessage = z.infer<typeof BatchApplyUpdateActionMessageSchema>

export const BatchStopUpdateActionMessageSchema = z.object({
  ReplicationGroupIds: z
    .intersection(
      ReplicationGroupIdListSchema,
      z.any().meta({ description: 'The replication group IDs' }),
    )
    .exactOptional(),
  CacheClusterIds: z
    .intersection(CacheClusterIdListSchema, z.any().meta({ description: 'The cache cluster IDs' }))
    .exactOptional(),
  ServiceUpdateName: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The unique ID of the service update' }),
  ),
})

export type BatchStopUpdateActionMessage = z.infer<typeof BatchStopUpdateActionMessageSchema>

export const CacheSecurityGroupNameListSchema = z.array(z.intersection(StringSchema, z.any()))

export type CacheSecurityGroupNameList = z.infer<typeof CacheSecurityGroupNameListSchema>

export const CompleteMigrationMessageSchema = z.object({
  ReplicationGroupId: z.intersection(
    StringSchema,
    z
      .any()
      .meta({ description: 'The ID of the replication group to which data is being migrated.' }),
  ),
  Force: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Forces the migration to stop without ensuring that data is in sync. It is recommended to use this option only to abort the migration and not recommended when application wants to continue migration to ElastiCache.',
        }),
    )
    .exactOptional(),
})

export type CompleteMigrationMessage = z.infer<typeof CompleteMigrationMessageSchema>

export const CopySnapshotMessageSchema = z
  .object({
    SourceSnapshotName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of an existing snapshot from which to make a copy.' }),
    ),
    TargetSnapshotName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A name for the snapshot copy. ElastiCache does not permit overwriting a snapshot, therefore this name must be unique within its context - ElastiCache or an Amazon S3 bucket if exporting.',
        }),
    ),
    TargetBucket: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon S3 bucket to which the snapshot is exported. This parameter is used only when exporting a snapshot for external access.</p> <p>When using this parameter to export a snapshot, be sure Amazon ElastiCache has the needed permissions to this S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/backups-exporting.html#backups-exporting-grant-access">Step 2: Grant ElastiCache Access to Your Amazon S3 Bucket</a> in the <i>Amazon ElastiCache User Guide</i>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/backups-exporting.html">Exporting a Snapshot</a> in the <i>Amazon ElastiCache User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of the KMS key used to encrypt the target snapshot.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'A list of tags to be added to this resource. A tag is a key-value pair. A tag key must be accompanied by a tag value, although null is accepted.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>CopySnapshotMessage</code> operation.' })

export type CopySnapshotMessage = z.infer<typeof CopySnapshotMessageSchema>

export const SecurityGroupIdsListSchema = z.array(z.intersection(StringSchema, z.any()))

export type SecurityGroupIdsList = z.infer<typeof SecurityGroupIdsListSchema>

export const SnapshotArnsListSchema = z.array(z.intersection(StringSchema, z.any()))

export type SnapshotArnsList = z.infer<typeof SnapshotArnsListSchema>

export const OutpostModeSchema = z.enum(['single-outpost', 'cross-outpost'])

export type OutpostMode = z.infer<typeof OutpostModeSchema>

export const LogDeliveryConfigurationRequestListSchema = z.array(
  z.intersection(LogDeliveryConfigurationRequestSchema, z.any()),
)

export type LogDeliveryConfigurationRequestList = z.infer<
  typeof LogDeliveryConfigurationRequestListSchema
>

export const CreateCacheClusterMessageSchema = z
  .object({
    CacheClusterId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The node group (shard) identifier. This parameter is stored as a lowercase string.</p> <p> <b>Constraints:</b> </p> <ul> <li> <p>A name must contain from 1 to 50 alphanumeric characters or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>A name cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
        }),
    ),
    ReplicationGroupId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ID of the replication group to which this cluster should belong. If this parameter is specified, the cluster is added to the specified replication group as a read replica; otherwise, the cluster is a standalone primary that is not part of any replication group.</p> <p>If the specified replication group is Multi-AZ enabled and the Availability Zone is not specified, the cluster is created in Availability Zones that provide the best spread of read replicas across Availability Zones.</p> <note> <p>This parameter is only valid if the <code>Engine</code> parameter is <code>redis</code>.</p> </note>',
          }),
      )
      .exactOptional(),
    AZMode: z
      .intersection(
        AZModeSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies whether the nodes in this Memcached cluster are created in a single Availability Zone or created across multiple Availability Zones in the cluster's region.</p> <p>This parameter is only supported for Memcached clusters.</p> <p>If the <code>AZMode</code> and <code>PreferredAvailabilityZones</code> are not specified, ElastiCache assumes <code>single-az</code> mode.</p>",
          }),
      )
      .exactOptional(),
    PreferredAvailabilityZone: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The EC2 Availability Zone in which the cluster is created.</p> <p>All nodes belonging to this cluster are placed in the preferred Availability Zone. If you want to create your nodes across multiple Availability Zones, use <code>PreferredAvailabilityZones</code>.</p> <p>Default: System chosen Availability Zone.</p>',
          }),
      )
      .exactOptional(),
    PreferredAvailabilityZones: z
      .intersection(
        PreferredAvailabilityZoneListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of the Availability Zones in which cache nodes are created. The order of the zones in the list is not important.</p> <p>This option is only supported on Memcached.</p> <note> <p>If you are creating your cluster in an Amazon VPC (recommended) you can only locate nodes in Availability Zones that are associated with the subnets in the selected subnet group.</p> <p>The number of Availability Zones listed must equal the value of <code>NumCacheNodes</code>.</p> </note> <p>If you want all the nodes in the same Availability Zone, use <code>PreferredAvailabilityZone</code> instead, or repeat the Availability Zone multiple times in the list.</p> <p>Default: System chosen Availability Zones.</p>',
          }),
      )
      .exactOptional(),
    NumCacheNodes: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The initial number of cache nodes that the cluster has.</p> <p>For clusters running Redis, this value must be 1. For clusters running Memcached, this value must be between 1 and 40.</p> <p>If you need more than 40 nodes for your Memcached cluster, please fill out the ElastiCache Limit Increase Request form at <a href="http://aws.amazon.com/contact-us/elasticache-node-limit-request/">http://aws.amazon.com/contact-us/elasticache-node-limit-request/</a>.</p>',
          }),
      )
      .exactOptional(),
    CacheNodeType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The compute and memory capacity of the nodes in the node group (shard).</p> <p>The following node types are supported by ElastiCache. Generally speaking, the current generation types provide more memory and computational power at lower cost when compared to their equivalent previous generation counterparts.</p> <ul> <li> <p>General purpose:</p> <ul> <li> <p>Current generation: </p> <p> <b>M6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward): <code>cache.m6g.large</code>, <code>cache.m6g.xlarge</code>, <code>cache.m6g.2xlarge</code>, <code>cache.m6g.4xlarge</code>, <code>cache.m6g.8xlarge</code>, <code>cache.m6g.12xlarge</code>, <code>cache.m6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>M5 node types:</b> <code>cache.m5.large</code>, <code>cache.m5.xlarge</code>, <code>cache.m5.2xlarge</code>, <code>cache.m5.4xlarge</code>, <code>cache.m5.12xlarge</code>, <code>cache.m5.24xlarge</code> </p> <p> <b>M4 node types:</b> <code>cache.m4.large</code>, <code>cache.m4.xlarge</code>, <code>cache.m4.2xlarge</code>, <code>cache.m4.4xlarge</code>, <code>cache.m4.10xlarge</code> </p> <p> <b>T4g node types</b> (available only for Redis engine version 5.0.6 onward and Memcached engine version 1.5.16 onward): <code>cache.t4g.micro</code>, <code>cache.t4g.small</code>, <code>cache.t4g.medium</code> </p> <p> <b>T3 node types:</b> <code>cache.t3.micro</code>, <code>cache.t3.small</code>, <code>cache.t3.medium</code> </p> <p> <b>T2 node types:</b> <code>cache.t2.micro</code>, <code>cache.t2.small</code>, <code>cache.t2.medium</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>T1 node types:</b> <code>cache.t1.micro</code> </p> <p> <b>M1 node types:</b> <code>cache.m1.small</code>, <code>cache.m1.medium</code>, <code>cache.m1.large</code>, <code>cache.m1.xlarge</code> </p> <p> <b>M3 node types:</b> <code>cache.m3.medium</code>, <code>cache.m3.large</code>, <code>cache.m3.xlarge</code>, <code>cache.m3.2xlarge</code> </p> </li> </ul> </li> <li> <p>Compute optimized:</p> <ul> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>C1 node types:</b> <code>cache.c1.xlarge</code> </p> </li> </ul> </li> <li> <p>Memory optimized:</p> <ul> <li> <p>Current generation: </p> <p> <b>R6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward).</p> <p> <code>cache.r6g.large</code>, <code>cache.r6g.xlarge</code>, <code>cache.r6g.2xlarge</code>, <code>cache.r6g.4xlarge</code>, <code>cache.r6g.8xlarge</code>, <code>cache.r6g.12xlarge</code>, <code>cache.r6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>R5 node types:</b> <code>cache.r5.large</code>, <code>cache.r5.xlarge</code>, <code>cache.r5.2xlarge</code>, <code>cache.r5.4xlarge</code>, <code>cache.r5.12xlarge</code>, <code>cache.r5.24xlarge</code> </p> <p> <b>R4 node types:</b> <code>cache.r4.large</code>, <code>cache.r4.xlarge</code>, <code>cache.r4.2xlarge</code>, <code>cache.r4.4xlarge</code>, <code>cache.r4.8xlarge</code>, <code>cache.r4.16xlarge</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>M2 node types:</b> <code>cache.m2.xlarge</code>, <code>cache.m2.2xlarge</code>, <code>cache.m2.4xlarge</code> </p> <p> <b>R3 node types:</b> <code>cache.r3.large</code>, <code>cache.r3.xlarge</code>, <code>cache.r3.2xlarge</code>, <code>cache.r3.4xlarge</code>, <code>cache.r3.8xlarge</code> </p> </li> </ul> </li> </ul> <p> <b>Additional node type info</b> </p> <ul> <li> <p>All current generation instance types are created in Amazon VPC by default.</p> </li> <li> <p>Redis append-only files (AOF) are not supported for T1 or T2 instances.</p> </li> <li> <p>Redis Multi-AZ with automatic failover is not supported on T1 instances.</p> </li> <li> <p>Redis configuration variables <code>appendonly</code> and <code>appendfsync</code> are not supported on Redis version 2.8.22 and later.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Engine: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the cache engine to be used for this cluster.</p> <p>Valid values for this parameter are: <code>memcached</code> | <code>redis</code> </p>',
          }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The version number of the cache engine to be used for this cluster. To view the supported cache engine versions, use the DescribeCacheEngineVersions operation.</p> <p> <b>Important:</b> You can upgrade to a newer engine version (see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/SelectEngine.html#VersionManagement">Selecting a Cache Engine and Version</a>), but you cannot downgrade to an earlier engine version. If you want to use an earlier engine version, you must delete the existing cluster or replication group and create it anew with the earlier engine version. </p>',
          }),
      )
      .exactOptional(),
    CacheParameterGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The name of the parameter group to associate with this cluster. If this argument is omitted, the default parameter group for the specified engine is used. You cannot use any parameter group which has <code>cluster-enabled='yes'</code> when creating a cluster.",
          }),
      )
      .exactOptional(),
    CacheSubnetGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the subnet group to be used for the cluster.</p> <p>Use this parameter only when you are creating a cluster in an Amazon Virtual Private Cloud (Amazon VPC).</p> <important> <p>If you\'re going to launch your cluster in an Amazon VPC, you need to create a subnet group before you start creating a cluster. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/SubnetGroups.html">Subnets and Subnet Groups</a>.</p> </important>',
          }),
      )
      .exactOptional(),
    CacheSecurityGroupNames: z
      .intersection(
        CacheSecurityGroupNameListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of security group names to associate with this cluster.</p> <p>Use this parameter only when you are creating a cluster outside of an Amazon Virtual Private Cloud (Amazon VPC).</p>',
          }),
      )
      .exactOptional(),
    SecurityGroupIds: z
      .intersection(
        SecurityGroupIdsListSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more VPC security groups associated with the cluster.</p> <p>Use this parameter only when you are creating a cluster in an Amazon Virtual Private Cloud (Amazon VPC).</p>',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'A list of tags to be added to this resource.' }),
      )
      .exactOptional(),
    SnapshotArns: z
      .intersection(
        SnapshotArnsListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A single-element string list containing an Amazon Resource Name (ARN) that uniquely identifies a Redis RDB snapshot file stored in Amazon S3. The snapshot file is used to populate the node group (shard). The Amazon S3 object name in the ARN cannot contain any commas.</p> <note> <p>This parameter is only valid if the <code>Engine</code> parameter is <code>redis</code>.</p> </note> <p>Example of an Amazon S3 ARN: <code>arn:aws:s3:::my_bucket/snapshot1.rdb</code> </p>',
          }),
      )
      .exactOptional(),
    SnapshotName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of a Redis snapshot from which to restore data into the new node group (shard). The snapshot status changes to <code>restoring</code> while the new node group (shard) is being created.</p> <note> <p>This parameter is only valid if the <code>Engine</code> parameter is <code>redis</code>.</p> </note>',
          }),
      )
      .exactOptional(),
    PreferredMaintenanceWindow: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the weekly time range during which maintenance on the cluster is performed. It is specified as a range in the format ddd:hh24:mi-ddd:hh24:mi (24H Clock UTC). The minimum maintenance window is a 60 minute period. ',
          }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description: 'The port number on which each of the cache nodes accepts connections.',
          }),
      )
      .exactOptional(),
    NotificationTopicArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the Amazon Simple Notification Service (SNS) topic to which notifications are sent.</p> <note> <p>The Amazon SNS topic owner must be the same as the cluster owner.</p> </note>',
          }),
      )
      .exactOptional(),
    AutoMinorVersionUpgrade: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              ' If you are running Redis engine version 6.0 or later, set this parameter to yes if you want to opt-in to the next auto minor version upgrade campaign. This parameter is disabled for previous versions.  ',
          }),
      )
      .exactOptional(),
    SnapshotRetentionLimit: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of days for which ElastiCache retains automatic snapshots before deleting them. For example, if you set <code>SnapshotRetentionLimit</code> to 5, a snapshot taken today is retained for 5 days before being deleted.</p> <note> <p>This parameter is only valid if the <code>Engine</code> parameter is <code>redis</code>.</p> </note> <p>Default: 0 (i.e., automatic backups are disabled for this cache cluster).</p>',
          }),
      )
      .exactOptional(),
    SnapshotWindow: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The daily time range (in UTC) during which ElastiCache begins taking a daily snapshot of your node group (shard).</p> <p>Example: <code>05:00-09:00</code> </p> <p>If you do not specify this parameter, ElastiCache automatically chooses an appropriate time range.</p> <note> <p>This parameter is only valid if the <code>Engine</code> parameter is <code>redis</code>.</p> </note>',
          }),
      )
      .exactOptional(),
    AuthToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p> <b>Reserved parameter.</b> The password used to access a password protected server.</p> <p>Password constraints:</p> <ul> <li> <p>Must be only printable ASCII characters.</p> </li> <li> <p>Must be at least 16 characters and no more than 128 characters in length.</p> </li> <li> <p>The only permitted printable special characters are !, &amp;, #, $, ^, &lt;, &gt;, and -. Other printable special characters cannot be used in the AUTH token.</p> </li> </ul> <p>For more information, see <a href="http://redis.io/commands/AUTH">AUTH password</a> at http://redis.io/commands/AUTH.</p>',
          }),
      )
      .exactOptional(),
    OutpostMode: z
      .intersection(
        OutpostModeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the nodes in the cluster are created in a single outpost or across multiple outposts.',
          }),
      )
      .exactOptional(),
    PreferredOutpostArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The outpost ARN in which the cache cluster is created.' }),
      )
      .exactOptional(),
    PreferredOutpostArns: z
      .intersection(
        PreferredOutpostArnListSchema,
        z.any().meta({ description: 'The outpost ARNs in which the cache cluster is created.' }),
      )
      .exactOptional(),
    LogDeliveryConfigurations: z
      .intersection(
        LogDeliveryConfigurationRequestListSchema,
        z.any().meta({ description: 'Specifies the destination, format and type of the logs. ' }),
      )
      .exactOptional(),
    TransitEncryptionEnabled: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({ description: 'A flag that enables in-transit encryption when set to true.' }),
      )
      .exactOptional(),
    NetworkType: z
      .intersection(
        NetworkTypeSchema,
        z
          .any()
          .meta({
            description:
              'Must be either <code>ipv4</code> | <code>ipv6</code> | <code>dual_stack</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>. ',
          }),
      )
      .exactOptional(),
    IpDiscovery: z
      .intersection(
        IpDiscoverySchema,
        z
          .any()
          .meta({
            description:
              'The network type you choose when modifying a cluster, either <code>ipv4</code> | <code>ipv6</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a CreateCacheCluster operation.' })

export type CreateCacheClusterMessage = z.infer<typeof CreateCacheClusterMessageSchema>

export const CreateCacheParameterGroupMessageSchema = z
  .object({
    CacheParameterGroupName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'A user-specified name for the cache parameter group.' }),
    ),
    CacheParameterGroupFamily: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the cache parameter group family that the cache parameter group can be used with.</p> <p>Valid values are: <code>memcached1.4</code> | <code>memcached1.5</code> | <code>memcached1.6</code> | <code>redis2.6</code> | <code>redis2.8</code> | <code>redis3.2</code> | <code>redis4.0</code> | <code>redis5.0</code> | <code>redis6.x</code> | <code>redis7</code> </p>',
        }),
    ),
    Description: z.intersection(
      StringSchema,
      z.any().meta({ description: 'A user-specified description for the cache parameter group.' }),
    ),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'A list of tags to be added to this resource. A tag is a key-value pair. A tag key must be accompanied by a tag value, although null is accepted.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the input of a <code>CreateCacheParameterGroup</code> operation.',
  })

export type CreateCacheParameterGroupMessage = z.infer<
  typeof CreateCacheParameterGroupMessageSchema
>

export const CreateCacheSecurityGroupMessageSchema = z
  .object({
    CacheSecurityGroupName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A name for the cache security group. This value is stored as a lowercase string.</p> <p>Constraints: Must contain no more than 255 alphanumeric characters. Cannot be the word "Default".</p> <p>Example: <code>mysecuritygroup</code> </p>',
        }),
    ),
    Description: z.intersection(
      StringSchema,
      z.any().meta({ description: 'A description for the cache security group.' }),
    ),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'A list of tags to be added to this resource. A tag is a key-value pair. A tag key must be accompanied by a tag value, although null is accepted.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the input of a <code>CreateCacheSecurityGroup</code> operation.',
  })

export type CreateCacheSecurityGroupMessage = z.infer<typeof CreateCacheSecurityGroupMessageSchema>

export const SubnetIdentifierListSchema = z.array(z.intersection(StringSchema, z.any()))

export type SubnetIdentifierList = z.infer<typeof SubnetIdentifierListSchema>

export const CreateCacheSubnetGroupMessageSchema = z
  .object({
    CacheSubnetGroupName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A name for the cache subnet group. This value is stored as a lowercase string.</p> <p>Constraints: Must contain no more than 255 alphanumeric characters or hyphens.</p> <p>Example: <code>mysubnetgroup</code> </p>',
        }),
    ),
    CacheSubnetGroupDescription: z.intersection(
      StringSchema,
      z.any().meta({ description: 'A description for the cache subnet group.' }),
    ),
    SubnetIds: z.intersection(
      SubnetIdentifierListSchema,
      z.any().meta({ description: 'A list of VPC subnet IDs for the cache subnet group.' }),
    ),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'A list of tags to be added to this resource. A tag is a key-value pair. A tag key must be accompanied by a tag value, although null is accepted.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>CreateCacheSubnetGroup</code> operation.' })

export type CreateCacheSubnetGroupMessage = z.infer<typeof CreateCacheSubnetGroupMessageSchema>

export const CreateGlobalReplicationGroupMessageSchema = z.object({
  GlobalReplicationGroupIdSuffix: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The suffix name of a Global datastore. Amazon ElastiCache automatically applies a prefix to the Global datastore ID when it is created. Each Amazon Region has its own prefix. For instance, a Global datastore ID created in the US-West-1 region will begin with "dsdfu" along with the suffix name you provide. The suffix, combined with the auto-generated prefix, guarantees uniqueness of the Global datastore name across multiple regions. </p> <p>For a full list of Amazon Regions and their respective Global datastore iD prefixes, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Redis-Global-Datastores-CLI.html">Using the Amazon CLI with Global datastores </a>.</p>',
      }),
  ),
  GlobalReplicationGroupDescription: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Provides details of the Global datastore' }),
    )
    .exactOptional(),
  PrimaryReplicationGroupId: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The name of the primary cluster that accepts writes and will replicate updates to the secondary cluster.',
      }),
  ),
})

export type CreateGlobalReplicationGroupMessage = z.infer<
  typeof CreateGlobalReplicationGroupMessageSchema
>

export const NodeGroupConfigurationListSchema = z.array(
  z.intersection(NodeGroupConfigurationSchema, z.any()),
)

export type NodeGroupConfigurationList = z.infer<typeof NodeGroupConfigurationListSchema>

export const UserGroupIdListInputSchema = z.array(UserGroupIdSchema).min(1)

export type UserGroupIdListInput = z.infer<typeof UserGroupIdListInputSchema>

export const CreateReplicationGroupMessageSchema = z
  .object({
    ReplicationGroupId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The replication group identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>A name must contain from 1 to 40 alphanumeric characters or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>A name cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
        }),
    ),
    ReplicationGroupDescription: z.intersection(
      StringSchema,
      z.any().meta({ description: 'A user-created description for the replication group.' }),
    ),
    GlobalReplicationGroupId: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the Global datastore' }))
      .exactOptional(),
    PrimaryClusterId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The identifier of the cluster that serves as the primary for this replication group. This cluster must already exist and have a status of <code>available</code>.</p> <p>This parameter is not required if <code>NumCacheClusters</code>, <code>NumNodeGroups</code>, or <code>ReplicasPerNodeGroup</code> is specified.</p>',
          }),
      )
      .exactOptional(),
    AutomaticFailoverEnabled: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether a read-only replica is automatically promoted to read/write primary if the existing primary fails.</p> <p> <code>AutomaticFailoverEnabled</code> must be enabled for Redis (cluster mode enabled) replication groups.</p> <p>Default: false</p>',
          }),
      )
      .exactOptional(),
    MultiAZEnabled: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'A flag indicating if you have Multi-AZ enabled to enhance fault tolerance. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/AutoFailover.html">Minimizing Downtime: Multi-AZ</a>.',
          }),
      )
      .exactOptional(),
    NumCacheClusters: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of clusters this replication group initially has.</p> <p>This parameter is not used if there is more than one node group (shard). You should use <code>ReplicasPerNodeGroup</code> instead.</p> <p>If <code>AutomaticFailoverEnabled</code> is <code>true</code>, the value of this parameter must be at least 2. If <code>AutomaticFailoverEnabled</code> is <code>false</code> you can omit this parameter (it will default to 1), or you can explicitly set it to a value between 2 and 6.</p> <p>The maximum permitted value for <code>NumCacheClusters</code> is 6 (1 primary plus 5 replicas).</p>',
          }),
      )
      .exactOptional(),
    PreferredCacheClusterAZs: z
      .intersection(
        AvailabilityZonesListSchema,
        z
          .any()
          .meta({
            description:
              "<p>A list of EC2 Availability Zones in which the replication group's clusters are created. The order of the Availability Zones in the list is the order in which clusters are allocated. The primary cluster is created in the first AZ in the list.</p> <p>This parameter is not used if there is more than one node group (shard). You should use <code>NodeGroupConfiguration</code> instead.</p> <note> <p>If you are creating your replication group in an Amazon VPC (recommended), you can only locate clusters in Availability Zones associated with the subnets in the selected subnet group.</p> <p>The number of Availability Zones listed must equal the value of <code>NumCacheClusters</code>.</p> </note> <p>Default: system chosen Availability Zones.</p>",
          }),
      )
      .exactOptional(),
    NumNodeGroups: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>An optional parameter that specifies the number of node groups (shards) for this Redis (cluster mode enabled) replication group. For Redis (cluster mode disabled) either omit this parameter or set it to 1.</p> <p>Default: 1</p>',
          }),
      )
      .exactOptional(),
    ReplicasPerNodeGroup: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'An optional parameter that specifies the number of replica nodes in each node group (shard). Valid values are 0 to 5.',
          }),
      )
      .exactOptional(),
    NodeGroupConfiguration: z
      .intersection(
        NodeGroupConfigurationListSchema,
        z
          .any()
          .meta({
            description:
              "<p>A list of node group (shard) configuration options. Each node group (shard) configuration has the following members: <code>PrimaryAvailabilityZone</code>, <code>ReplicaAvailabilityZones</code>, <code>ReplicaCount</code>, and <code>Slots</code>.</p> <p>If you're creating a Redis (cluster mode disabled) or a Redis (cluster mode enabled) replication group, you can use this parameter to individually configure each node group (shard), or you can omit this parameter. However, it is required when seeding a Redis (cluster mode enabled) cluster from a S3 rdb file. You must configure each node group (shard) using this parameter because you must specify the slots for each node group.</p>",
          }),
      )
      .exactOptional(),
    CacheNodeType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The compute and memory capacity of the nodes in the node group (shard).</p> <p>The following node types are supported by ElastiCache. Generally speaking, the current generation types provide more memory and computational power at lower cost when compared to their equivalent previous generation counterparts.</p> <ul> <li> <p>General purpose:</p> <ul> <li> <p>Current generation: </p> <p> <b>M6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward): <code>cache.m6g.large</code>, <code>cache.m6g.xlarge</code>, <code>cache.m6g.2xlarge</code>, <code>cache.m6g.4xlarge</code>, <code>cache.m6g.8xlarge</code>, <code>cache.m6g.12xlarge</code>, <code>cache.m6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>M5 node types:</b> <code>cache.m5.large</code>, <code>cache.m5.xlarge</code>, <code>cache.m5.2xlarge</code>, <code>cache.m5.4xlarge</code>, <code>cache.m5.12xlarge</code>, <code>cache.m5.24xlarge</code> </p> <p> <b>M4 node types:</b> <code>cache.m4.large</code>, <code>cache.m4.xlarge</code>, <code>cache.m4.2xlarge</code>, <code>cache.m4.4xlarge</code>, <code>cache.m4.10xlarge</code> </p> <p> <b>T4g node types</b> (available only for Redis engine version 5.0.6 onward and Memcached engine version 1.5.16 onward): <code>cache.t4g.micro</code>, <code>cache.t4g.small</code>, <code>cache.t4g.medium</code> </p> <p> <b>T3 node types:</b> <code>cache.t3.micro</code>, <code>cache.t3.small</code>, <code>cache.t3.medium</code> </p> <p> <b>T2 node types:</b> <code>cache.t2.micro</code>, <code>cache.t2.small</code>, <code>cache.t2.medium</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>T1 node types:</b> <code>cache.t1.micro</code> </p> <p> <b>M1 node types:</b> <code>cache.m1.small</code>, <code>cache.m1.medium</code>, <code>cache.m1.large</code>, <code>cache.m1.xlarge</code> </p> <p> <b>M3 node types:</b> <code>cache.m3.medium</code>, <code>cache.m3.large</code>, <code>cache.m3.xlarge</code>, <code>cache.m3.2xlarge</code> </p> </li> </ul> </li> <li> <p>Compute optimized:</p> <ul> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>C1 node types:</b> <code>cache.c1.xlarge</code> </p> </li> </ul> </li> <li> <p>Memory optimized:</p> <ul> <li> <p>Current generation: </p> <p> <b>R6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward).</p> <p> <code>cache.r6g.large</code>, <code>cache.r6g.xlarge</code>, <code>cache.r6g.2xlarge</code>, <code>cache.r6g.4xlarge</code>, <code>cache.r6g.8xlarge</code>, <code>cache.r6g.12xlarge</code>, <code>cache.r6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>R5 node types:</b> <code>cache.r5.large</code>, <code>cache.r5.xlarge</code>, <code>cache.r5.2xlarge</code>, <code>cache.r5.4xlarge</code>, <code>cache.r5.12xlarge</code>, <code>cache.r5.24xlarge</code> </p> <p> <b>R4 node types:</b> <code>cache.r4.large</code>, <code>cache.r4.xlarge</code>, <code>cache.r4.2xlarge</code>, <code>cache.r4.4xlarge</code>, <code>cache.r4.8xlarge</code>, <code>cache.r4.16xlarge</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>M2 node types:</b> <code>cache.m2.xlarge</code>, <code>cache.m2.2xlarge</code>, <code>cache.m2.4xlarge</code> </p> <p> <b>R3 node types:</b> <code>cache.r3.large</code>, <code>cache.r3.xlarge</code>, <code>cache.r3.2xlarge</code>, <code>cache.r3.4xlarge</code>, <code>cache.r3.8xlarge</code> </p> </li> </ul> </li> </ul> <p> <b>Additional node type info</b> </p> <ul> <li> <p>All current generation instance types are created in Amazon VPC by default.</p> </li> <li> <p>Redis append-only files (AOF) are not supported for T1 or T2 instances.</p> </li> <li> <p>Redis Multi-AZ with automatic failover is not supported on T1 instances.</p> </li> <li> <p>Redis configuration variables <code>appendonly</code> and <code>appendfsync</code> are not supported on Redis version 2.8.22 and later.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Engine: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the cache engine to be used for the clusters in this replication group. The value must be set to <code>Redis</code>.',
          }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The version number of the cache engine to be used for the clusters in this replication group. To view the supported cache engine versions, use the <code>DescribeCacheEngineVersions</code> operation.</p> <p> <b>Important:</b> You can upgrade to a newer engine version (see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/SelectEngine.html#VersionManagement">Selecting a Cache Engine and Version</a>) in the <i>ElastiCache User Guide</i>, but you cannot downgrade to an earlier engine version. If you want to use an earlier engine version, you must delete the existing cluster or replication group and create it anew with the earlier engine version. </p>',
          }),
      )
      .exactOptional(),
    CacheParameterGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the parameter group to associate with this replication group. If this argument is omitted, the default cache parameter group for the specified engine is used.</p> <p>If you are running Redis version 3.2.4 or later, only one node group (shard), and want to use a default parameter group, we recommend that you specify the parameter group by name. </p> <ul> <li> <p>To create a Redis (cluster mode disabled) replication group, use <code>CacheParameterGroupName=default.redis3.2</code>.</p> </li> <li> <p>To create a Redis (cluster mode enabled) replication group, use <code>CacheParameterGroupName=default.redis3.2.cluster.on</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    CacheSubnetGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the cache subnet group to be used for the replication group.</p> <important> <p>If you\'re going to launch your cluster in an Amazon VPC, you need to create a subnet group before you start creating a cluster. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/SubnetGroups.html">Subnets and Subnet Groups</a>.</p> </important>',
          }),
      )
      .exactOptional(),
    CacheSecurityGroupNames: z
      .intersection(
        CacheSecurityGroupNameListSchema,
        z
          .any()
          .meta({
            description:
              'A list of cache security group names to associate with this replication group.',
          }),
      )
      .exactOptional(),
    SecurityGroupIds: z
      .intersection(
        SecurityGroupIdsListSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more Amazon VPC security groups associated with this replication group.</p> <p>Use this parameter only when you are creating a replication group in an Amazon Virtual Private Cloud (Amazon VPC).</p>',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'A list of tags to be added to this resource. Tags are comma-separated key,value pairs (e.g. Key=<code>myKey</code>, Value=<code>myKeyValue</code>. You can include multiple tags as shown following: Key=<code>myKey</code>, Value=<code>myKeyValue</code> Key=<code>mySecondKey</code>, Value=<code>mySecondKeyValue</code>. Tags on replication groups will be replicated to all nodes.',
          }),
      )
      .exactOptional(),
    SnapshotArns: z
      .intersection(
        SnapshotArnsListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of Amazon Resource Names (ARN) that uniquely identify the Redis RDB snapshot files stored in Amazon S3. The snapshot files are used to populate the new replication group. The Amazon S3 object name in the ARN cannot contain any commas. The new replication group will have the number of node groups (console: shards) specified by the parameter <i>NumNodeGroups</i> or the number of node groups configured by <i>NodeGroupConfiguration</i> regardless of the number of ARNs specified here.</p> <p>Example of an Amazon S3 ARN: <code>arn:aws:s3:::my_bucket/snapshot1.rdb</code> </p>',
          }),
      )
      .exactOptional(),
    SnapshotName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of a snapshot from which to restore data into the new replication group. The snapshot status changes to <code>restoring</code> while the new replication group is being created.',
          }),
      )
      .exactOptional(),
    PreferredMaintenanceWindow: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the weekly time range during which maintenance on the cluster is performed. It is specified as a range in the format ddd:hh24:mi-ddd:hh24:mi (24H Clock UTC). The minimum maintenance window is a 60 minute period. Valid values for <code>ddd</code> are:</p> <p>Specifies the weekly time range during which maintenance on the cluster is performed. It is specified as a range in the format ddd:hh24:mi-ddd:hh24:mi (24H Clock UTC). The minimum maintenance window is a 60 minute period.</p> <p>Valid values for <code>ddd</code> are:</p> <ul> <li> <p> <code>sun</code> </p> </li> <li> <p> <code>mon</code> </p> </li> <li> <p> <code>tue</code> </p> </li> <li> <p> <code>wed</code> </p> </li> <li> <p> <code>thu</code> </p> </li> <li> <p> <code>fri</code> </p> </li> <li> <p> <code>sat</code> </p> </li> </ul> <p>Example: <code>sun:23:00-mon:01:30</code> </p>',
          }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The port number on which each member of the replication group accepts connections.',
          }),
      )
      .exactOptional(),
    NotificationTopicArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the Amazon Simple Notification Service (SNS) topic to which notifications are sent.</p> <note> <p>The Amazon SNS topic owner must be the same as the cluster owner.</p> </note>',
          }),
      )
      .exactOptional(),
    AutoMinorVersionUpgrade: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              ' If you are running Redis engine version 6.0 or later, set this parameter to yes if you want to opt-in to the next auto minor version upgrade campaign. This parameter is disabled for previous versions.  ',
          }),
      )
      .exactOptional(),
    SnapshotRetentionLimit: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of days for which ElastiCache retains automatic snapshots before deleting them. For example, if you set <code>SnapshotRetentionLimit</code> to 5, a snapshot that was taken today is retained for 5 days before being deleted.</p> <p>Default: 0 (i.e., automatic backups are disabled for this cluster).</p>',
          }),
      )
      .exactOptional(),
    SnapshotWindow: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The daily time range (in UTC) during which ElastiCache begins taking a daily snapshot of your node group (shard).</p> <p>Example: <code>05:00-09:00</code> </p> <p>If you do not specify this parameter, ElastiCache automatically chooses an appropriate time range.</p>',
          }),
      )
      .exactOptional(),
    AuthToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p> <b>Reserved parameter.</b> The password used to access a password protected server.</p> <p> <code>AuthToken</code> can be specified only on replication groups where <code>TransitEncryptionEnabled</code> is <code>true</code>.</p> <important> <p>For HIPAA compliance, you must specify <code>TransitEncryptionEnabled</code> as <code>true</code>, an <code>AuthToken</code>, and a <code>CacheSubnetGroup</code>.</p> </important> <p>Password constraints:</p> <ul> <li> <p>Must be only printable ASCII characters.</p> </li> <li> <p>Must be at least 16 characters and no more than 128 characters in length.</p> </li> <li> <p>The only permitted printable special characters are !, &amp;, #, $, ^, &lt;, &gt;, and -. Other printable special characters cannot be used in the AUTH token.</p> </li> </ul> <p>For more information, see <a href="http://redis.io/commands/AUTH">AUTH password</a> at http://redis.io/commands/AUTH.</p>',
          }),
      )
      .exactOptional(),
    TransitEncryptionEnabled: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>A flag that enables in-transit encryption when set to <code>true</code>.</p> <p>This parameter is valid only if the <code>Engine</code> parameter is <code>redis</code>, the <code>EngineVersion</code> parameter is <code>3.2.6</code>, <code>4.x</code> or later, and the cluster is being created in an Amazon VPC.</p> <p>If you enable in-transit encryption, you must also specify a value for <code>CacheSubnetGroup</code>.</p> <p> <b>Required:</b> Only available when creating a replication group in an Amazon VPC using redis version <code>3.2.6</code>, <code>4.x</code> or later.</p> <p>Default: <code>false</code> </p> <important> <p>For HIPAA compliance, you must specify <code>TransitEncryptionEnabled</code> as <code>true</code>, an <code>AuthToken</code>, and a <code>CacheSubnetGroup</code>.</p> </important>',
          }),
      )
      .exactOptional(),
    AtRestEncryptionEnabled: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>A flag that enables encryption at rest when set to <code>true</code>.</p> <p>You cannot modify the value of <code>AtRestEncryptionEnabled</code> after the replication group is created. To enable encryption at rest on a replication group you must set <code>AtRestEncryptionEnabled</code> to <code>true</code> when you create the replication group. </p> <p> <b>Required:</b> Only available when creating a replication group in an Amazon VPC using redis version <code>3.2.6</code>, <code>4.x</code> or later.</p> <p>Default: <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ID of the KMS key used to encrypt the disk in the cluster.' }),
      )
      .exactOptional(),
    UserGroupIds: z
      .intersection(
        UserGroupIdListInputSchema,
        z.any().meta({ description: 'The user group to associate with the replication group.' }),
      )
      .exactOptional(),
    LogDeliveryConfigurations: z
      .intersection(
        LogDeliveryConfigurationRequestListSchema,
        z.any().meta({ description: 'Specifies the destination, format and type of the logs.' }),
      )
      .exactOptional(),
    DataTieringEnabled: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Enables data tiering. Data tiering is only supported for replication groups using the r6gd node type. This parameter must be set to true when using r6gd nodes. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/data-tiering.html">Data tiering</a>.',
          }),
      )
      .exactOptional(),
    NetworkType: z
      .intersection(
        NetworkTypeSchema,
        z
          .any()
          .meta({
            description:
              'Must be either <code>ipv4</code> | <code>ipv6</code> | <code>dual_stack</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
          }),
      )
      .exactOptional(),
    IpDiscovery: z
      .intersection(
        IpDiscoverySchema,
        z
          .any()
          .meta({
            description:
              'The network type you choose when creating a replication group, either <code>ipv4</code> | <code>ipv6</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
          }),
      )
      .exactOptional(),
    TransitEncryptionMode: z
      .intersection(
        TransitEncryptionModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>A setting that allows you to migrate your clients to use in-transit encryption, with no downtime.</p> <p>When setting <code>TransitEncryptionEnabled</code> to <code>true</code>, you can set your <code>TransitEncryptionMode</code> to <code>preferred</code> in the same request, to allow both encrypted and unencrypted connections at the same time. Once you migrate all your Redis clients to use encrypted connections you can modify the value to <code>required</code> to allow encrypted connections only.</p> <p>Setting <code>TransitEncryptionMode</code> to <code>required</code> is a two-step process that requires you to first set the <code>TransitEncryptionMode</code> to <code>preferred</code>, after that you can set <code>TransitEncryptionMode</code> to <code>required</code>.</p> <p>This process will not trigger the replacement of the replication group.</p>',
          }),
      )
      .exactOptional(),
    ClusterMode: z
      .intersection(
        ClusterModeSchema,
        z
          .any()
          .meta({
            description:
              'Enabled or Disabled. To modify cluster mode from Disabled to Enabled, you must first set the cluster mode to Compatible. Compatible mode allows your Redis clients to connect using both cluster mode enabled and cluster mode disabled. After you migrate all Redis clients to use cluster mode enabled, you can then complete cluster mode configuration and set the cluster mode to Enabled.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>CreateReplicationGroup</code> operation.' })

export type CreateReplicationGroupMessage = z.infer<typeof CreateReplicationGroupMessageSchema>

export const CreateSnapshotMessageSchema = z
  .object({
    ReplicationGroupId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of an existing replication group. The snapshot is created from this replication group.',
          }),
      )
      .exactOptional(),
    CacheClusterId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of an existing cluster. The snapshot is created from this cluster.',
          }),
      )
      .exactOptional(),
    SnapshotName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'A name for the snapshot being created.' }),
    ),
    KmsKeyId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of the KMS key used to encrypt the snapshot.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'A list of tags to be added to this resource. A tag is a key-value pair. A tag key must be accompanied by a tag value, although null is accepted.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>CreateSnapshot</code> operation.' })

export type CreateSnapshotMessage = z.infer<typeof CreateSnapshotMessageSchema>

export const UserIdListInputSchema = z.array(UserIdSchema).min(1)

export type UserIdListInput = z.infer<typeof UserIdListInputSchema>

export const CreateUserGroupMessageSchema = z.object({
  UserGroupId: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The ID of the user group.' }),
  ),
  Engine: z.intersection(
    EngineTypeSchema,
    z.any().meta({ description: 'The current supported value is Redis. ' }),
  ),
  UserIds: z
    .intersection(
      UserIdListInputSchema,
      z.any().meta({ description: 'The list of user IDs that belong to the user group.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'A list of tags to be added to this resource. A tag is a key-value pair. A tag key must be accompanied by a tag value, although null is accepted.',
        }),
    )
    .exactOptional(),
})

export type CreateUserGroupMessage = z.infer<typeof CreateUserGroupMessageSchema>

export const UserNameSchema = z.string().min(1)

export type UserName = z.infer<typeof UserNameSchema>

export const CreateUserMessageSchema = z.object({
  UserId: z.intersection(UserIdSchema, z.any().meta({ description: 'The ID of the user.' })),
  UserName: z.intersection(
    UserNameSchema,
    z.any().meta({ description: 'The username of the user.' }),
  ),
  Engine: z.intersection(
    EngineTypeSchema,
    z.any().meta({ description: 'The current supported value is Redis. ' }),
  ),
  Passwords: z
    .intersection(
      PasswordListInputSchema,
      z
        .any()
        .meta({
          description:
            'Passwords used for this user. You can create up to two passwords for each user.',
        }),
    )
    .exactOptional(),
  AccessString: z.intersection(
    AccessStringSchema,
    z.any().meta({ description: 'Access permissions string used for this user.' }),
  ),
  NoPasswordRequired: z
    .intersection(
      BooleanOptionalSchema,
      z.any().meta({ description: 'Indicates a password is not required for this user.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'A list of tags to be added to this resource. A tag is a key-value pair. A tag key must be accompanied by a tag value, although null is accepted.',
        }),
    )
    .exactOptional(),
  AuthenticationMode: z
    .intersection(
      AuthenticationModeSchema,
      z.any().meta({ description: 'Specifies how to authenticate the user.' }),
    )
    .exactOptional(),
})

export type CreateUserMessage = z.infer<typeof CreateUserMessageSchema>

export const CustomerNodeEndpointListSchema = z.array(CustomerNodeEndpointSchema)

export type CustomerNodeEndpointList = z.infer<typeof CustomerNodeEndpointListSchema>

export const GlobalNodeGroupIdListSchema = z.array(z.intersection(StringSchema, z.any()))

export type GlobalNodeGroupIdList = z.infer<typeof GlobalNodeGroupIdListSchema>

export const DecreaseNodeGroupsInGlobalReplicationGroupMessageSchema = z.object({
  GlobalReplicationGroupId: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the Global datastore' }),
  ),
  NodeGroupCount: z.intersection(
    IntegerSchema,
    z
      .any()
      .meta({
        description:
          'The number of node groups (shards) that results from the modification of the shard configuration',
      }),
  ),
  GlobalNodeGroupsToRemove: z
    .intersection(
      GlobalNodeGroupIdListSchema,
      z
        .any()
        .meta({
          description:
            'If the value of NodeGroupCount is less than the current number of node groups (shards), then either NodeGroupsToRemove or NodeGroupsToRetain is required. GlobalNodeGroupsToRemove is a list of NodeGroupIds to remove from the cluster. ElastiCache for Redis will attempt to remove all node groups listed by GlobalNodeGroupsToRemove from the cluster. ',
        }),
    )
    .exactOptional(),
  GlobalNodeGroupsToRetain: z
    .intersection(
      GlobalNodeGroupIdListSchema,
      z
        .any()
        .meta({
          description:
            'If the value of NodeGroupCount is less than the current number of node groups (shards), then either NodeGroupsToRemove or NodeGroupsToRetain is required. GlobalNodeGroupsToRetain is a list of NodeGroupIds to retain from the cluster. ElastiCache for Redis will attempt to retain all node groups listed by GlobalNodeGroupsToRetain from the cluster. ',
        }),
    )
    .exactOptional(),
  ApplyImmediately: z.intersection(
    BooleanSchema,
    z
      .any()
      .meta({
        description:
          'Indicates that the shard reconfiguration process begins immediately. At present, the only permitted value for this parameter is true. ',
      }),
  ),
})

export type DecreaseNodeGroupsInGlobalReplicationGroupMessage = z.infer<
  typeof DecreaseNodeGroupsInGlobalReplicationGroupMessageSchema
>

export const ReplicaConfigurationListSchema = z.array(z.intersection(ConfigureShardSchema, z.any()))

export type ReplicaConfigurationList = z.infer<typeof ReplicaConfigurationListSchema>

export const RemoveReplicasListSchema = z.array(StringSchema)

export type RemoveReplicasList = z.infer<typeof RemoveReplicasListSchema>

export const DecreaseReplicaCountMessageSchema = z.object({
  ReplicationGroupId: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description: 'The id of the replication group from which you want to remove replica nodes.',
      }),
  ),
  NewReplicaCount: z
    .intersection(
      IntegerOptionalSchema,
      z
        .any()
        .meta({
          description:
            "<p>The number of read replica nodes you want at the completion of this operation. For Redis (cluster mode disabled) replication groups, this is the number of replica nodes in the replication group. For Redis (cluster mode enabled) replication groups, this is the number of replica nodes in each of the replication group's node groups.</p> <p>The minimum number of replicas in a shard or replication group is:</p> <ul> <li> <p>Redis (cluster mode disabled)</p> <ul> <li> <p>If Multi-AZ is enabled: 1</p> </li> <li> <p>If Multi-AZ is not enabled: 0</p> </li> </ul> </li> <li> <p>Redis (cluster mode enabled): 0 (though you will not be able to failover to a replica if your primary node fails)</p> </li> </ul>",
        }),
    )
    .exactOptional(),
  ReplicaConfiguration: z
    .intersection(
      ReplicaConfigurationListSchema,
      z
        .any()
        .meta({
          description:
            'A list of <code>ConfigureShard</code> objects that can be used to configure each shard in a Redis (cluster mode enabled) replication group. The <code>ConfigureShard</code> has three members: <code>NewReplicaCount</code>, <code>NodeGroupId</code>, and <code>PreferredAvailabilityZones</code>.',
        }),
    )
    .exactOptional(),
  ReplicasToRemove: z
    .intersection(
      RemoveReplicasListSchema,
      z
        .any()
        .meta({
          description:
            'A list of the node ids to remove from the replication group or node group (shard).',
        }),
    )
    .exactOptional(),
  ApplyImmediately: z.intersection(
    BooleanSchema,
    z
      .any()
      .meta({
        description:
          'If <code>True</code>, the number of replica nodes is decreased immediately. <code>ApplyImmediately=False</code> is not currently supported.',
      }),
  ),
})

export type DecreaseReplicaCountMessage = z.infer<typeof DecreaseReplicaCountMessageSchema>

export const DeleteCacheClusterMessageSchema = z
  .object({
    CacheClusterId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The cluster identifier for the cluster to be deleted. This parameter is not case sensitive.',
        }),
    ),
    FinalSnapshotIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The user-supplied name of a final cluster snapshot. This is the unique name that identifies the snapshot. ElastiCache creates the snapshot, and then deletes the cluster immediately afterward.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>DeleteCacheCluster</code> operation.' })

export type DeleteCacheClusterMessage = z.infer<typeof DeleteCacheClusterMessageSchema>

export const DeleteCacheParameterGroupMessageSchema = z
  .object({
    CacheParameterGroupName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the cache parameter group to delete.</p> <note> <p>The specified cache security group must not be associated with any clusters.</p> </note>',
        }),
    ),
  })
  .meta({
    description: 'Represents the input of a <code>DeleteCacheParameterGroup</code> operation.',
  })

export type DeleteCacheParameterGroupMessage = z.infer<
  typeof DeleteCacheParameterGroupMessageSchema
>

export const DeleteCacheSecurityGroupMessageSchema = z
  .object({
    CacheSecurityGroupName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the cache security group to delete.</p> <note> <p>You cannot delete the default security group.</p> </note>',
        }),
    ),
  })
  .meta({
    description: 'Represents the input of a <code>DeleteCacheSecurityGroup</code> operation.',
  })

export type DeleteCacheSecurityGroupMessage = z.infer<typeof DeleteCacheSecurityGroupMessageSchema>

export const DeleteCacheSubnetGroupMessageSchema = z
  .object({
    CacheSubnetGroupName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the cache subnet group to delete.</p> <p>Constraints: Must contain no more than 255 alphanumeric characters or hyphens.</p>',
        }),
    ),
  })
  .meta({ description: 'Represents the input of a <code>DeleteCacheSubnetGroup</code> operation.' })

export type DeleteCacheSubnetGroupMessage = z.infer<typeof DeleteCacheSubnetGroupMessageSchema>

export const DeleteGlobalReplicationGroupMessageSchema = z.object({
  GlobalReplicationGroupId: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the Global datastore' }),
  ),
  RetainPrimaryReplicationGroup: z.intersection(
    BooleanSchema,
    z
      .any()
      .meta({
        description:
          'The primary replication group is retained as a standalone replication group. ',
      }),
  ),
})

export type DeleteGlobalReplicationGroupMessage = z.infer<
  typeof DeleteGlobalReplicationGroupMessageSchema
>

export const DeleteReplicationGroupMessageSchema = z
  .object({
    ReplicationGroupId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the cluster to be deleted. This parameter is not case sensitive.',
        }),
    ),
    RetainPrimaryCluster: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'If set to <code>true</code>, all of the read replicas are deleted, but the primary node is retained.',
          }),
      )
      .exactOptional(),
    FinalSnapshotIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of a final node group (shard) snapshot. ElastiCache creates the snapshot from the primary node in the cluster, rather than one of the replicas; this is to ensure that it captures the freshest data. After the final snapshot is taken, the replication group is immediately deleted.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>DeleteReplicationGroup</code> operation.' })

export type DeleteReplicationGroupMessage = z.infer<typeof DeleteReplicationGroupMessageSchema>

export const DeleteSnapshotMessageSchema = z
  .object({
    SnapshotName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the snapshot to be deleted.' }),
    ),
  })
  .meta({ description: 'Represents the input of a <code>DeleteSnapshot</code> operation.' })

export type DeleteSnapshotMessage = z.infer<typeof DeleteSnapshotMessageSchema>

export const DeleteUserGroupMessageSchema = z.object({
  UserGroupId: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The ID of the user group.' }),
  ),
})

export type DeleteUserGroupMessage = z.infer<typeof DeleteUserGroupMessageSchema>

export const DeleteUserMessageSchema = z.object({
  UserId: z.intersection(UserIdSchema, z.any().meta({ description: 'The ID of the user.' })),
})

export type DeleteUserMessage = z.infer<typeof DeleteUserMessageSchema>

export const DescribeCacheClustersMessageSchema = z
  .object({
    CacheClusterId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The user-supplied cluster identifier. If this parameter is specified, only information about that specific cluster is returned. This parameter isn't case sensitive.",
          }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
    ShowCacheNodeInfo: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'An optional flag that can be included in the <code>DescribeCacheCluster</code> request to retrieve information about the individual cache nodes.',
          }),
      )
      .exactOptional(),
    ShowCacheClustersNotInReplicationGroups: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'An optional flag that can be included in the <code>DescribeCacheCluster</code> request to show only nodes (API/CLI: clusters) that are not members of a replication group. In practice, this mean Memcached and single node Redis clusters.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>DescribeCacheClusters</code> operation.' })

export type DescribeCacheClustersMessage = z.infer<typeof DescribeCacheClustersMessageSchema>

export const DescribeCacheEngineVersionsMessageSchema = z
  .object({
    Engine: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The cache engine to return. Valid values: <code>memcached</code> | <code>redis</code> ',
          }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The cache engine version to return.</p> <p>Example: <code>1.4.14</code> </p>',
          }),
      )
      .exactOptional(),
    CacheParameterGroupFamily: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of a specific cache parameter group family to return details for.</p> <p>Valid values are: <code>memcached1.4</code> | <code>memcached1.5</code> | <code>memcached1.6</code> | <code>redis2.6</code> | <code>redis2.8</code> | <code>redis3.2</code> | <code>redis4.0</code> | <code>redis5.0</code> | <code>redis6.x</code> | <code>redis6.2</code> | <code>redis7</code> </p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 alphanumeric characters</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
    DefaultOnly: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'If <code>true</code>, specifies that only the default version of the specified engine or engine and major version combination is to be returned.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the input of a <code>DescribeCacheEngineVersions</code> operation.',
  })

export type DescribeCacheEngineVersionsMessage = z.infer<
  typeof DescribeCacheEngineVersionsMessageSchema
>

export const DescribeCacheParameterGroupsMessageSchema = z
  .object({
    CacheParameterGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The name of a specific cache parameter group to return details for.',
          }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the input of a <code>DescribeCacheParameterGroups</code> operation.',
  })

export type DescribeCacheParameterGroupsMessage = z.infer<
  typeof DescribeCacheParameterGroupsMessageSchema
>

export const DescribeCacheParametersMessageSchema = z
  .object({
    CacheParameterGroupName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The name of a specific cache parameter group to return details for.',
        }),
    ),
    Source: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The parameter types to return.</p> <p>Valid values: <code>user</code> | <code>system</code> | <code>engine-default</code> </p>',
          }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the input of a <code>DescribeCacheParameters</code> operation.',
  })

export type DescribeCacheParametersMessage = z.infer<typeof DescribeCacheParametersMessageSchema>

export const DescribeCacheSecurityGroupsMessageSchema = z
  .object({
    CacheSecurityGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The name of the cache security group to return details for.' }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the input of a <code>DescribeCacheSecurityGroups</code> operation.',
  })

export type DescribeCacheSecurityGroupsMessage = z.infer<
  typeof DescribeCacheSecurityGroupsMessageSchema
>

export const DescribeCacheSubnetGroupsMessageSchema = z
  .object({
    CacheSubnetGroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the cache subnet group to return details for.' }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the input of a <code>DescribeCacheSubnetGroups</code> operation.',
  })

export type DescribeCacheSubnetGroupsMessage = z.infer<
  typeof DescribeCacheSubnetGroupsMessageSchema
>

export const DescribeEngineDefaultParametersMessageSchema = z
  .object({
    CacheParameterGroupFamily: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the cache parameter group family.</p> <p>Valid values are: <code>memcached1.4</code> | <code>memcached1.5</code> | <code>memcached1.6</code> | <code>redis2.6</code> | <code>redis2.8</code> | <code>redis3.2</code> | <code>redis4.0</code> | <code>redis5.0</code> | <code>redis6.x</code> | <code>redis6.2</code> | <code>redis7</code> </p>',
        }),
    ),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the input of a <code>DescribeEngineDefaultParameters</code> operation.',
  })

export type DescribeEngineDefaultParametersMessage = z.infer<
  typeof DescribeEngineDefaultParametersMessageSchema
>

export const DescribeEventsMessageSchema = z
  .object({
    SourceIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the event source for which events are returned. If not specified, all sources are included in the response.',
          }),
      )
      .exactOptional(),
    SourceType: z
      .intersection(
        SourceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The event source to retrieve events for. If no value is specified, all events are returned.',
          }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              '<p>The beginning of the time interval to retrieve events for, specified in ISO 8601 format.</p> <p> <b>Example:</b> 2017-03-30T07:03:49.555Z</p>',
          }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              '<p>The end of the time interval for which to retrieve events, specified in ISO 8601 format.</p> <p> <b>Example:</b> 2017-03-30T07:03:49.555Z</p>',
          }),
      )
      .exactOptional(),
    Duration: z
      .intersection(
        IntegerOptionalSchema,
        z.any().meta({ description: 'The number of minutes worth of events to retrieve.' }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>DescribeEvents</code> operation.' })

export type DescribeEventsMessage = z.infer<typeof DescribeEventsMessageSchema>

export const DescribeGlobalReplicationGroupsMessageSchema = z.object({
  GlobalReplicationGroupId: z
    .intersection(StringSchema, z.any().meta({ description: 'The name of the Global datastore' }))
    .exactOptional(),
  MaxRecords: z
    .intersection(
      IntegerOptionalSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of records to include in the response. If more records exist than the specified MaxRecords value, a marker is included in the response so that the remaining results can be retrieved. ',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
    )
    .exactOptional(),
  ShowMemberInfo: z
    .intersection(
      BooleanOptionalSchema,
      z
        .any()
        .meta({ description: 'Returns the list of members that comprise the Global datastore.' }),
    )
    .exactOptional(),
})

export type DescribeGlobalReplicationGroupsMessage = z.infer<
  typeof DescribeGlobalReplicationGroupsMessageSchema
>

export const DescribeReplicationGroupsMessageSchema = z
  .object({
    ReplicationGroupId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The identifier for the replication group to be described. This parameter is not case sensitive.</p> <p>If you do not specify this parameter, information about all replication groups is returned.</p>',
          }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the input of a <code>DescribeReplicationGroups</code> operation.',
  })

export type DescribeReplicationGroupsMessage = z.infer<
  typeof DescribeReplicationGroupsMessageSchema
>

export const DescribeReservedCacheNodesMessageSchema = z
  .object({
    ReservedCacheNodeId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The reserved cache node identifier filter value. Use this parameter to show only the reservation that matches the specified reservation ID.',
          }),
      )
      .exactOptional(),
    ReservedCacheNodesOfferingId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The offering identifier filter value. Use this parameter to show only purchased reservations matching the specified offering identifier.',
          }),
      )
      .exactOptional(),
    CacheNodeType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The cache node type filter value. Use this parameter to show only those reservations matching the specified cache node type.</p> <p>The following node types are supported by ElastiCache. Generally speaking, the current generation types provide more memory and computational power at lower cost when compared to their equivalent previous generation counterparts.</p> <ul> <li> <p>General purpose:</p> <ul> <li> <p>Current generation: </p> <p> <b>M6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward): <code>cache.m6g.large</code>, <code>cache.m6g.xlarge</code>, <code>cache.m6g.2xlarge</code>, <code>cache.m6g.4xlarge</code>, <code>cache.m6g.8xlarge</code>, <code>cache.m6g.12xlarge</code>, <code>cache.m6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>M5 node types:</b> <code>cache.m5.large</code>, <code>cache.m5.xlarge</code>, <code>cache.m5.2xlarge</code>, <code>cache.m5.4xlarge</code>, <code>cache.m5.12xlarge</code>, <code>cache.m5.24xlarge</code> </p> <p> <b>M4 node types:</b> <code>cache.m4.large</code>, <code>cache.m4.xlarge</code>, <code>cache.m4.2xlarge</code>, <code>cache.m4.4xlarge</code>, <code>cache.m4.10xlarge</code> </p> <p> <b>T4g node types</b> (available only for Redis engine version 5.0.6 onward and Memcached engine version 1.5.16 onward): <code>cache.t4g.micro</code>, <code>cache.t4g.small</code>, <code>cache.t4g.medium</code> </p> <p> <b>T3 node types:</b> <code>cache.t3.micro</code>, <code>cache.t3.small</code>, <code>cache.t3.medium</code> </p> <p> <b>T2 node types:</b> <code>cache.t2.micro</code>, <code>cache.t2.small</code>, <code>cache.t2.medium</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>T1 node types:</b> <code>cache.t1.micro</code> </p> <p> <b>M1 node types:</b> <code>cache.m1.small</code>, <code>cache.m1.medium</code>, <code>cache.m1.large</code>, <code>cache.m1.xlarge</code> </p> <p> <b>M3 node types:</b> <code>cache.m3.medium</code>, <code>cache.m3.large</code>, <code>cache.m3.xlarge</code>, <code>cache.m3.2xlarge</code> </p> </li> </ul> </li> <li> <p>Compute optimized:</p> <ul> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>C1 node types:</b> <code>cache.c1.xlarge</code> </p> </li> </ul> </li> <li> <p>Memory optimized:</p> <ul> <li> <p>Current generation: </p> <p> <b>R6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward).</p> <p> <code>cache.r6g.large</code>, <code>cache.r6g.xlarge</code>, <code>cache.r6g.2xlarge</code>, <code>cache.r6g.4xlarge</code>, <code>cache.r6g.8xlarge</code>, <code>cache.r6g.12xlarge</code>, <code>cache.r6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>R5 node types:</b> <code>cache.r5.large</code>, <code>cache.r5.xlarge</code>, <code>cache.r5.2xlarge</code>, <code>cache.r5.4xlarge</code>, <code>cache.r5.12xlarge</code>, <code>cache.r5.24xlarge</code> </p> <p> <b>R4 node types:</b> <code>cache.r4.large</code>, <code>cache.r4.xlarge</code>, <code>cache.r4.2xlarge</code>, <code>cache.r4.4xlarge</code>, <code>cache.r4.8xlarge</code>, <code>cache.r4.16xlarge</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>M2 node types:</b> <code>cache.m2.xlarge</code>, <code>cache.m2.2xlarge</code>, <code>cache.m2.4xlarge</code> </p> <p> <b>R3 node types:</b> <code>cache.r3.large</code>, <code>cache.r3.xlarge</code>, <code>cache.r3.2xlarge</code>, <code>cache.r3.4xlarge</code>, <code>cache.r3.8xlarge</code> </p> </li> </ul> </li> </ul> <p> <b>Additional node type info</b> </p> <ul> <li> <p>All current generation instance types are created in Amazon VPC by default.</p> </li> <li> <p>Redis append-only files (AOF) are not supported for T1 or T2 instances.</p> </li> <li> <p>Redis Multi-AZ with automatic failover is not supported on T1 instances.</p> </li> <li> <p>Redis configuration variables <code>appendonly</code> and <code>appendfsync</code> are not supported on Redis version 2.8.22 and later.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Duration: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The duration filter value, specified in years or seconds. Use this parameter to show only reservations for this duration.</p> <p>Valid Values: <code>1 | 3 | 31536000 | 94608000</code> </p>',
          }),
      )
      .exactOptional(),
    ProductDescription: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The product description filter value. Use this parameter to show only those reservations matching the specified product description.',
          }),
      )
      .exactOptional(),
    OfferingType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The offering type filter value. Use this parameter to show only the available offerings matching the specified offering type.</p> <p>Valid values: <code>"Light Utilization"|"Medium Utilization"|"Heavy Utilization"|"All Upfront"|"Partial Upfront"| "No Upfront"</code> </p>',
          }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the input of a <code>DescribeReservedCacheNodes</code> operation.',
  })

export type DescribeReservedCacheNodesMessage = z.infer<
  typeof DescribeReservedCacheNodesMessageSchema
>

export const DescribeReservedCacheNodesOfferingsMessageSchema = z
  .object({
    ReservedCacheNodesOfferingId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The offering identifier filter value. Use this parameter to show only the available offering that matches the specified reservation identifier.</p> <p>Example: <code>438012d3-4052-4cc7-b2e3-8d3372e0e706</code> </p>',
          }),
      )
      .exactOptional(),
    CacheNodeType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The cache node type filter value. Use this parameter to show only the available offerings matching the specified cache node type.</p> <p>The following node types are supported by ElastiCache. Generally speaking, the current generation types provide more memory and computational power at lower cost when compared to their equivalent previous generation counterparts.</p> <ul> <li> <p>General purpose:</p> <ul> <li> <p>Current generation: </p> <p> <b>M6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward): <code>cache.m6g.large</code>, <code>cache.m6g.xlarge</code>, <code>cache.m6g.2xlarge</code>, <code>cache.m6g.4xlarge</code>, <code>cache.m6g.8xlarge</code>, <code>cache.m6g.12xlarge</code>, <code>cache.m6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>M5 node types:</b> <code>cache.m5.large</code>, <code>cache.m5.xlarge</code>, <code>cache.m5.2xlarge</code>, <code>cache.m5.4xlarge</code>, <code>cache.m5.12xlarge</code>, <code>cache.m5.24xlarge</code> </p> <p> <b>M4 node types:</b> <code>cache.m4.large</code>, <code>cache.m4.xlarge</code>, <code>cache.m4.2xlarge</code>, <code>cache.m4.4xlarge</code>, <code>cache.m4.10xlarge</code> </p> <p> <b>T4g node types</b> (available only for Redis engine version 5.0.6 onward and Memcached engine version 1.5.16 onward): <code>cache.t4g.micro</code>, <code>cache.t4g.small</code>, <code>cache.t4g.medium</code> </p> <p> <b>T3 node types:</b> <code>cache.t3.micro</code>, <code>cache.t3.small</code>, <code>cache.t3.medium</code> </p> <p> <b>T2 node types:</b> <code>cache.t2.micro</code>, <code>cache.t2.small</code>, <code>cache.t2.medium</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>T1 node types:</b> <code>cache.t1.micro</code> </p> <p> <b>M1 node types:</b> <code>cache.m1.small</code>, <code>cache.m1.medium</code>, <code>cache.m1.large</code>, <code>cache.m1.xlarge</code> </p> <p> <b>M3 node types:</b> <code>cache.m3.medium</code>, <code>cache.m3.large</code>, <code>cache.m3.xlarge</code>, <code>cache.m3.2xlarge</code> </p> </li> </ul> </li> <li> <p>Compute optimized:</p> <ul> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>C1 node types:</b> <code>cache.c1.xlarge</code> </p> </li> </ul> </li> <li> <p>Memory optimized:</p> <ul> <li> <p>Current generation: </p> <p> <b>R6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward).</p> <p> <code>cache.r6g.large</code>, <code>cache.r6g.xlarge</code>, <code>cache.r6g.2xlarge</code>, <code>cache.r6g.4xlarge</code>, <code>cache.r6g.8xlarge</code>, <code>cache.r6g.12xlarge</code>, <code>cache.r6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>R5 node types:</b> <code>cache.r5.large</code>, <code>cache.r5.xlarge</code>, <code>cache.r5.2xlarge</code>, <code>cache.r5.4xlarge</code>, <code>cache.r5.12xlarge</code>, <code>cache.r5.24xlarge</code> </p> <p> <b>R4 node types:</b> <code>cache.r4.large</code>, <code>cache.r4.xlarge</code>, <code>cache.r4.2xlarge</code>, <code>cache.r4.4xlarge</code>, <code>cache.r4.8xlarge</code>, <code>cache.r4.16xlarge</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>M2 node types:</b> <code>cache.m2.xlarge</code>, <code>cache.m2.2xlarge</code>, <code>cache.m2.4xlarge</code> </p> <p> <b>R3 node types:</b> <code>cache.r3.large</code>, <code>cache.r3.xlarge</code>, <code>cache.r3.2xlarge</code>, <code>cache.r3.4xlarge</code>, <code>cache.r3.8xlarge</code> </p> </li> </ul> </li> </ul> <p> <b>Additional node type info</b> </p> <ul> <li> <p>All current generation instance types are created in Amazon VPC by default.</p> </li> <li> <p>Redis append-only files (AOF) are not supported for T1 or T2 instances.</p> </li> <li> <p>Redis Multi-AZ with automatic failover is not supported on T1 instances.</p> </li> <li> <p>Redis configuration variables <code>appendonly</code> and <code>appendfsync</code> are not supported on Redis version 2.8.22 and later.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Duration: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Duration filter value, specified in years or seconds. Use this parameter to show only reservations for a given duration.</p> <p>Valid Values: <code>1 | 3 | 31536000 | 94608000</code> </p>',
          }),
      )
      .exactOptional(),
    ProductDescription: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The product description filter value. Use this parameter to show only the available offerings matching the specified product description.',
          }),
      )
      .exactOptional(),
    OfferingType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The offering type filter value. Use this parameter to show only the available offerings matching the specified offering type.</p> <p>Valid Values: <code>"Light Utilization"|"Medium Utilization"|"Heavy Utilization" |"All Upfront"|"Partial Upfront"| "No Upfront"</code> </p>',
          }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the input of a <code>DescribeReservedCacheNodesOfferings</code> operation.',
  })

export type DescribeReservedCacheNodesOfferingsMessage = z.infer<
  typeof DescribeReservedCacheNodesOfferingsMessageSchema
>

export const ServiceUpdateStatusListSchema = z.array(ServiceUpdateStatusSchema).max(3)

export type ServiceUpdateStatusList = z.infer<typeof ServiceUpdateStatusListSchema>

export const DescribeServiceUpdatesMessageSchema = z.object({
  ServiceUpdateName: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The unique ID of the service update' }),
    )
    .exactOptional(),
  ServiceUpdateStatus: z
    .intersection(
      ServiceUpdateStatusListSchema,
      z.any().meta({ description: 'The status of the service update' }),
    )
    .exactOptional(),
  MaxRecords: z
    .intersection(
      IntegerOptionalSchema,
      z.any().meta({ description: 'The maximum number of records to include in the response' }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeServiceUpdatesMessage = z.infer<typeof DescribeServiceUpdatesMessageSchema>

export const DescribeSnapshotsMessageSchema = z
  .object({
    ReplicationGroupId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A user-supplied replication group identifier. If this parameter is specified, only snapshots associated with that specific replication group are described.',
          }),
      )
      .exactOptional(),
    CacheClusterId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A user-supplied cluster identifier. If this parameter is specified, only snapshots associated with that specific cluster are described.',
          }),
      )
      .exactOptional(),
    SnapshotName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A user-supplied name of the snapshot. If this parameter is specified, only this snapshot are described.',
          }),
      )
      .exactOptional(),
    SnapshotSource: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If set to <code>system</code>, the output shows snapshots that were automatically created by ElastiCache. If set to <code>user</code> the output shows snapshots that were manually created. If omitted, the output shows both automatically and manually created snapshots.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 50</p> <p>Constraints: minimum 20; maximum 50.</p>',
          }),
      )
      .exactOptional(),
    ShowNodeGroupConfig: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value which if true, the node group (shard) configuration is included in the snapshot description.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the input of a <code>DescribeSnapshotsMessage</code> operation.',
  })

export type DescribeSnapshotsMessage = z.infer<typeof DescribeSnapshotsMessageSchema>

export const TimeRangeFilterSchema = z
  .object({
    StartTime: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The start time of the time range filter' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The end time of the time range filter' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Filters update actions from the service updates that are in available status during the time range.',
  })

export type TimeRangeFilter = z.infer<typeof TimeRangeFilterSchema>

export const UpdateActionStatusListSchema = z.array(UpdateActionStatusSchema).max(9)

export type UpdateActionStatusList = z.infer<typeof UpdateActionStatusListSchema>

export const DescribeUpdateActionsMessageSchema = z.object({
  ServiceUpdateName: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The unique ID of the service update' }),
    )
    .exactOptional(),
  ReplicationGroupIds: z
    .intersection(
      ReplicationGroupIdListSchema,
      z.any().meta({ description: 'The replication group IDs' }),
    )
    .exactOptional(),
  CacheClusterIds: z
    .intersection(CacheClusterIdListSchema, z.any().meta({ description: 'The cache cluster IDs' }))
    .exactOptional(),
  Engine: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Elasticache engine to which the update applies. Either Redis or Memcached ',
        }),
    )
    .exactOptional(),
  ServiceUpdateStatus: z
    .intersection(
      ServiceUpdateStatusListSchema,
      z.any().meta({ description: 'The status of the service update' }),
    )
    .exactOptional(),
  ServiceUpdateTimeRange: z
    .intersection(
      TimeRangeFilterSchema,
      z
        .any()
        .meta({
          description:
            'The range of time specified to search for service updates that are in available status',
        }),
    )
    .exactOptional(),
  UpdateActionStatus: z
    .intersection(
      UpdateActionStatusListSchema,
      z.any().meta({ description: 'The status of the update action.' }),
    )
    .exactOptional(),
  ShowNodeLevelUpdateStatus: z
    .intersection(
      BooleanOptionalSchema,
      z
        .any()
        .meta({
          description: 'Dictates whether to include node level update status in the response ',
        }),
    )
    .exactOptional(),
  MaxRecords: z
    .intersection(
      IntegerOptionalSchema,
      z.any().meta({ description: 'The maximum number of records to include in the response' }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeUpdateActionsMessage = z.infer<typeof DescribeUpdateActionsMessageSchema>

export const DescribeUserGroupsMessageSchema = z.object({
  UserGroupId: z
    .intersection(StringSchema, z.any().meta({ description: 'The ID of the user group.' }))
    .exactOptional(),
  MaxRecords: z
    .intersection(
      IntegerOptionalSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of records to include in the response. If more records exist than the specified MaxRecords value, a marker is included in the response so that the remaining results can be retrieved. ',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by MaxRecords. &gt;',
        }),
    )
    .exactOptional(),
})

export type DescribeUserGroupsMessage = z.infer<typeof DescribeUserGroupsMessageSchema>

export const FilterListSchema = z.array(FilterSchema)

export type FilterList = z.infer<typeof FilterListSchema>

export const DescribeUsersMessageSchema = z.object({
  Engine: z
    .intersection(EngineTypeSchema, z.any().meta({ description: 'The Redis engine. ' }))
    .exactOptional(),
  UserId: z
    .intersection(UserIdSchema, z.any().meta({ description: 'The ID of the user.' }))
    .exactOptional(),
  Filters: z
    .intersection(
      FilterListSchema,
      z.any().meta({ description: 'Filter to determine the list of User IDs to return.' }),
    )
    .exactOptional(),
  MaxRecords: z
    .intersection(
      IntegerOptionalSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of records to include in the response. If more records exist than the specified MaxRecords value, a marker is included in the response so that the remaining results can be retrieved. ',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by MaxRecords. &gt;',
        }),
    )
    .exactOptional(),
})

export type DescribeUsersMessage = z.infer<typeof DescribeUsersMessageSchema>

export const DisassociateGlobalReplicationGroupMessageSchema = z.object({
  GlobalReplicationGroupId: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the Global datastore' }),
  ),
  ReplicationGroupId: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The name of the secondary cluster you wish to remove from the Global datastore',
      }),
  ),
  ReplicationGroupRegion: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon region of secondary cluster you wish to remove from the Global datastore',
      }),
  ),
})

export type DisassociateGlobalReplicationGroupMessage = z.infer<
  typeof DisassociateGlobalReplicationGroupMessageSchema
>

export const FailoverGlobalReplicationGroupMessageSchema = z.object({
  GlobalReplicationGroupId: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the Global datastore' }),
  ),
  PrimaryRegion: z.intersection(
    StringSchema,
    z
      .any()
      .meta({ description: 'The Amazon region of the primary cluster of the Global datastore' }),
  ),
  PrimaryReplicationGroupId: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the primary replication group' }),
  ),
})

export type FailoverGlobalReplicationGroupMessage = z.infer<
  typeof FailoverGlobalReplicationGroupMessageSchema
>

export const RegionalConfigurationListSchema = z.array(
  z.intersection(RegionalConfigurationSchema, z.any()),
)

export type RegionalConfigurationList = z.infer<typeof RegionalConfigurationListSchema>

export const IncreaseNodeGroupsInGlobalReplicationGroupMessageSchema = z.object({
  GlobalReplicationGroupId: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the Global datastore' }),
  ),
  NodeGroupCount: z.intersection(
    IntegerSchema,
    z.any().meta({ description: 'The number of node groups you wish to add' }),
  ),
  RegionalConfigurations: z
    .intersection(
      RegionalConfigurationListSchema,
      z
        .any()
        .meta({
          description:
            'Describes the replication group IDs, the Amazon regions where they are stored and the shard configuration for each that comprise the Global datastore',
        }),
    )
    .exactOptional(),
  ApplyImmediately: z.intersection(
    BooleanSchema,
    z
      .any()
      .meta({
        description:
          'Indicates that the process begins immediately. At present, the only permitted value for this parameter is true.',
      }),
  ),
})

export type IncreaseNodeGroupsInGlobalReplicationGroupMessage = z.infer<
  typeof IncreaseNodeGroupsInGlobalReplicationGroupMessageSchema
>

export const IncreaseReplicaCountMessageSchema = z.object({
  ReplicationGroupId: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description: 'The id of the replication group to which you want to add replica nodes.',
      }),
  ),
  NewReplicaCount: z
    .intersection(
      IntegerOptionalSchema,
      z
        .any()
        .meta({
          description:
            "The number of read replica nodes you want at the completion of this operation. For Redis (cluster mode disabled) replication groups, this is the number of replica nodes in the replication group. For Redis (cluster mode enabled) replication groups, this is the number of replica nodes in each of the replication group's node groups.",
        }),
    )
    .exactOptional(),
  ReplicaConfiguration: z
    .intersection(
      ReplicaConfigurationListSchema,
      z
        .any()
        .meta({
          description:
            'A list of <code>ConfigureShard</code> objects that can be used to configure each shard in a Redis (cluster mode enabled) replication group. The <code>ConfigureShard</code> has three members: <code>NewReplicaCount</code>, <code>NodeGroupId</code>, and <code>PreferredAvailabilityZones</code>.',
        }),
    )
    .exactOptional(),
  ApplyImmediately: z.intersection(
    BooleanSchema,
    z
      .any()
      .meta({
        description:
          'If <code>True</code>, the number of replica nodes is increased immediately. <code>ApplyImmediately=False</code> is not currently supported.',
      }),
  ),
})

export type IncreaseReplicaCountMessage = z.infer<typeof IncreaseReplicaCountMessageSchema>

export const KeyListSchema = z.array(StringSchema)

export type KeyList = z.infer<typeof KeyListSchema>

export const ListAllowedNodeTypeModificationsMessageSchema = z
  .object({
    CacheClusterId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the cluster you want to scale up to a larger node instanced type. ElastiCache uses the cluster id to identify the current node type of this cluster and from that to create a list of node types you can scale up to.</p> <important> <p>You must provide a value for either the <code>CacheClusterId</code> or the <code>ReplicationGroupId</code>.</p> </important>',
          }),
      )
      .exactOptional(),
    ReplicationGroupId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the replication group want to scale up to a larger node type. ElastiCache uses the replication group id to identify the current node type being used by this replication group, and from that to create a list of node types you can scale up to.</p> <important> <p>You must provide a value for either the <code>CacheClusterId</code> or the <code>ReplicationGroupId</code>.</p> </important>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The input parameters for the <code>ListAllowedNodeTypeModifications</code> operation.',
  })

export type ListAllowedNodeTypeModificationsMessage = z.infer<
  typeof ListAllowedNodeTypeModificationsMessageSchema
>

export const ListTagsForResourceMessageSchema = z
  .object({
    ResourceName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the resource for which you want the list of tags, for example <code>arn:aws:elasticache:us-west-2:0123456789:cluster:myCluster</code> or <code>arn:aws:elasticache:us-west-2:0123456789:snapshot:mySnapshot</code>.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.</p>',
        }),
    ),
  })
  .meta({ description: 'The input parameters for the <code>ListTagsForResource</code> operation.' })

export type ListTagsForResourceMessage = z.infer<typeof ListTagsForResourceMessageSchema>

export const ModifyCacheClusterMessageSchema = z
  .object({
    CacheClusterId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The cluster identifier. This value is stored as a lowercase string.',
        }),
    ),
    NumCacheNodes: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>The number of cache nodes that the cluster should have. If the value for <code>NumCacheNodes</code> is greater than the sum of the number of current cache nodes and the number of cache nodes pending creation (which may be zero), more nodes are added. If the value is less than the number of existing cache nodes, nodes are removed. If the value is equal to the number of current cache nodes, any pending add or remove requests are canceled.</p> <p>If you are removing cache nodes, you must use the <code>CacheNodeIdsToRemove</code> parameter to provide the IDs of the specific cache nodes to remove.</p> <p>For clusters running Redis, this value must be 1. For clusters running Memcached, this value must be between 1 and 40.</p> <note> <p>Adding or removing Memcached cache nodes can be applied immediately or as a pending operation (see <code>ApplyImmediately</code>).</p> <p>A pending operation to modify the number of cache nodes in a cluster during its maintenance window, whether by adding or removing nodes in accordance with the scale out architecture, is not queued. The customer's latest request to add or remove nodes to the cluster overrides any previous pending operations to modify the number of cache nodes in the cluster. For example, a request to remove 2 nodes would override a previous pending operation to remove 3 nodes. Similarly, a request to add 2 nodes would override a previous pending operation to remove 3 nodes and vice versa. As Memcached cache nodes may now be provisioned in different Availability Zones with flexible cache node placement, a request to add nodes does not automatically override a previous pending operation to add nodes. The customer can modify the previous pending operation to add more nodes or explicitly cancel the pending request and retry the new request. To cancel pending operations to modify the number of cache nodes in a cluster, use the <code>ModifyCacheCluster</code> request and set <code>NumCacheNodes</code> equal to the number of cache nodes currently in the cluster.</p> </note>",
          }),
      )
      .exactOptional(),
    CacheNodeIdsToRemove: z
      .intersection(
        CacheNodeIdsListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of cache node IDs to be removed. A node ID is a numeric identifier (0001, 0002, etc.). This parameter is only valid when <code>NumCacheNodes</code> is less than the existing number of cache nodes. The number of cache node IDs supplied in this parameter must match the difference between the existing number of cache nodes in the cluster or pending cache nodes, whichever is greater, and the value of <code>NumCacheNodes</code> in the request.</p> <p>For example: If you have 3 active cache nodes, 7 pending cache nodes, and the number of cache nodes in this <code>ModifyCacheCluster</code> call is 5, you must list 2 (7 - 5) cache node IDs to remove.</p>',
          }),
      )
      .exactOptional(),
    AZMode: z
      .intersection(
        AZModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether the new nodes in this Memcached cluster are all created in a single Availability Zone or created across multiple Availability Zones.</p> <p>Valid values: <code>single-az</code> | <code>cross-az</code>.</p> <p>This option is only supported for Memcached clusters.</p> <note> <p>You cannot specify <code>single-az</code> if the Memcached cluster already has cache nodes in different Availability Zones. If <code>cross-az</code> is specified, existing Memcached nodes remain in their current Availability Zone.</p> <p>Only newly created nodes are located in different Availability Zones. </p> </note>',
          }),
      )
      .exactOptional(),
    NewAvailabilityZones: z
      .intersection(
        PreferredAvailabilityZoneListSchema,
        z
          .any()
          .meta({
            description:
              '<note> <p>This option is only supported on Memcached clusters.</p> </note> <p>The list of Availability Zones where the new Memcached cache nodes are created.</p> <p>This parameter is only valid when <code>NumCacheNodes</code> in the request is greater than the sum of the number of active cache nodes and the number of cache nodes pending creation (which may be zero). The number of Availability Zones supplied in this list must match the cache nodes being added in this request.</p> <p>Scenarios:</p> <ul> <li> <p> <b>Scenario 1:</b> You have 3 active nodes and wish to add 2 nodes. Specify <code>NumCacheNodes=5</code> (3 + 2) and optionally specify two Availability Zones for the two new nodes.</p> </li> <li> <p> <b>Scenario 2:</b> You have 3 active nodes and 2 nodes pending creation (from the scenario 1 call) and want to add 1 more node. Specify <code>NumCacheNodes=6</code> ((3 + 2) + 1) and optionally specify an Availability Zone for the new node.</p> </li> <li> <p> <b>Scenario 3:</b> You want to cancel all pending operations. Specify <code>NumCacheNodes=3</code> to cancel all pending operations.</p> </li> </ul> <p>The Availability Zone placement of nodes pending creation cannot be modified. If you wish to cancel any nodes pending creation, add 0 nodes by setting <code>NumCacheNodes</code> to the number of current nodes.</p> <p>If <code>cross-az</code> is specified, existing Memcached nodes remain in their current Availability Zone. Only newly created nodes can be located in different Availability Zones. For guidance on how to move existing Memcached nodes to different Availability Zones, see the <b>Availability Zone Considerations</b> section of <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/mem-ug/CacheNodes.SupportedTypes.html">Cache Node Considerations for Memcached</a>.</p> <p> <b>Impact of new add/remove requests upon pending requests</b> </p> <ul> <li> <p>Scenario-1</p> <ul> <li> <p>Pending Action: Delete</p> </li> <li> <p>New Request: Delete</p> </li> <li> <p>Result: The new delete, pending or immediate, replaces the pending delete.</p> </li> </ul> </li> <li> <p>Scenario-2</p> <ul> <li> <p>Pending Action: Delete</p> </li> <li> <p>New Request: Create</p> </li> <li> <p>Result: The new create, pending or immediate, replaces the pending delete.</p> </li> </ul> </li> <li> <p>Scenario-3</p> <ul> <li> <p>Pending Action: Create</p> </li> <li> <p>New Request: Delete</p> </li> <li> <p>Result: The new delete, pending or immediate, replaces the pending create.</p> </li> </ul> </li> <li> <p>Scenario-4</p> <ul> <li> <p>Pending Action: Create</p> </li> <li> <p>New Request: Create</p> </li> <li> <p>Result: The new create is added to the pending create.</p> <important> <p> <b>Important:</b> If the new create request is <b>Apply Immediately - Yes</b>, all creates are performed immediately. If the new create request is <b>Apply Immediately - No</b>, all creates are pending.</p> </important> </li> </ul> </li> </ul>',
          }),
      )
      .exactOptional(),
    CacheSecurityGroupNames: z
      .intersection(
        CacheSecurityGroupNameListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of cache security group names to authorize on this cluster. This change is asynchronously applied as soon as possible.</p> <p>You can use this parameter only with clusters that are created outside of an Amazon Virtual Private Cloud (Amazon VPC).</p> <p>Constraints: Must contain no more than 255 alphanumeric characters. Must not be "Default".</p>',
          }),
      )
      .exactOptional(),
    SecurityGroupIds: z
      .intersection(
        SecurityGroupIdsListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the VPC Security Groups associated with the cluster.</p> <p>This parameter can be used only with clusters that are created in an Amazon Virtual Private Cloud (Amazon VPC).</p>',
          }),
      )
      .exactOptional(),
    PreferredMaintenanceWindow: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the weekly time range during which maintenance on the cluster is performed. It is specified as a range in the format ddd:hh24:mi-ddd:hh24:mi (24H Clock UTC). The minimum maintenance window is a 60 minute period.</p> <p>Valid values for <code>ddd</code> are:</p> <ul> <li> <p> <code>sun</code> </p> </li> <li> <p> <code>mon</code> </p> </li> <li> <p> <code>tue</code> </p> </li> <li> <p> <code>wed</code> </p> </li> <li> <p> <code>thu</code> </p> </li> <li> <p> <code>fri</code> </p> </li> <li> <p> <code>sat</code> </p> </li> </ul> <p>Example: <code>sun:23:00-mon:01:30</code> </p>',
          }),
      )
      .exactOptional(),
    NotificationTopicArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the Amazon SNS topic to which notifications are sent.</p> <note> <p>The Amazon SNS topic owner must be same as the cluster owner.</p> </note>',
          }),
      )
      .exactOptional(),
    CacheParameterGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the cache parameter group to apply to this cluster. This change is asynchronously applied as soon as possible for parameters when the <code>ApplyImmediately</code> parameter is specified as <code>true</code> for this request.',
          }),
      )
      .exactOptional(),
    NotificationTopicStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the Amazon SNS notification topic. Notifications are sent only if the status is <code>active</code>.</p> <p>Valid values: <code>active</code> | <code>inactive</code> </p>',
          }),
      )
      .exactOptional(),
    ApplyImmediately: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>If <code>true</code>, this parameter causes the modifications in this request and any pending modifications to be applied, asynchronously and as soon as possible, regardless of the <code>PreferredMaintenanceWindow</code> setting for the cluster.</p> <p>If <code>false</code>, changes to the cluster are applied on the next maintenance reboot, or the next failure reboot, whichever occurs first.</p> <important> <p>If you perform a <code>ModifyCacheCluster</code> before a pending modification is applied, the pending modification is replaced by the newer modification.</p> </important> <p>Valid values: <code>true</code> | <code>false</code> </p> <p>Default: <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The upgraded version of the cache engine to be run on the cache nodes.</p> <p> <b>Important:</b> You can upgrade to a newer engine version (see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/SelectEngine.html#VersionManagement">Selecting a Cache Engine and Version</a>), but you cannot downgrade to an earlier engine version. If you want to use an earlier engine version, you must delete the existing cluster and create it anew with the earlier engine version. </p>',
          }),
      )
      .exactOptional(),
    AutoMinorVersionUpgrade: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              ' If you are running Redis engine version 6.0 or later, set this parameter to yes if you want to opt-in to the next auto minor version upgrade campaign. This parameter is disabled for previous versions.  ',
          }),
      )
      .exactOptional(),
    SnapshotRetentionLimit: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of days for which ElastiCache retains automatic cluster snapshots before deleting them. For example, if you set <code>SnapshotRetentionLimit</code> to 5, a snapshot that was taken today is retained for 5 days before being deleted.</p> <note> <p>If the value of <code>SnapshotRetentionLimit</code> is set to zero (0), backups are turned off.</p> </note>',
          }),
      )
      .exactOptional(),
    SnapshotWindow: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The daily time range (in UTC) during which ElastiCache begins taking a daily snapshot of your cluster. ',
          }),
      )
      .exactOptional(),
    CacheNodeType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'A valid cache node type that you want to scale this cluster up to.',
          }),
      )
      .exactOptional(),
    AuthToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>Reserved parameter. The password used to access a password protected server. This parameter must be specified with the <code>auth-token-update</code> parameter. Password constraints:</p> <ul> <li> <p>Must be only printable ASCII characters</p> </li> <li> <p>Must be at least 16 characters and no more than 128 characters in length</p> </li> <li> <p>Cannot contain any of the following characters: '/', '\"', or '@', '%'</p> </li> </ul> <p> For more information, see AUTH password at <a href=\"http://redis.io/commands/AUTH\">AUTH</a>.</p>",
          }),
      )
      .exactOptional(),
    AuthTokenUpdateStrategy: z
      .intersection(
        AuthTokenUpdateStrategyTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the strategy to use to update the AUTH token. This parameter must be specified with the <code>auth-token</code> parameter. Possible values:</p> <ul> <li> <p>Rotate</p> </li> <li> <p>Set</p> </li> </ul> <p> For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/auth.html">Authenticating Users with Redis AUTH</a> </p>',
          }),
      )
      .exactOptional(),
    LogDeliveryConfigurations: z
      .intersection(
        LogDeliveryConfigurationRequestListSchema,
        z.any().meta({ description: 'Specifies the destination, format and type of the logs.' }),
      )
      .exactOptional(),
    IpDiscovery: z
      .intersection(
        IpDiscoverySchema,
        z
          .any()
          .meta({
            description:
              'The network type you choose when modifying a cluster, either <code>ipv4</code> | <code>ipv6</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>ModifyCacheCluster</code> operation.' })

export type ModifyCacheClusterMessage = z.infer<typeof ModifyCacheClusterMessageSchema>

export const ParameterNameValueListSchema = z.array(
  z.intersection(ParameterNameValueSchema, z.any()),
)

export type ParameterNameValueList = z.infer<typeof ParameterNameValueListSchema>

export const ModifyCacheParameterGroupMessageSchema = z
  .object({
    CacheParameterGroupName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the cache parameter group to modify.' }),
    ),
    ParameterNameValues: z.intersection(
      ParameterNameValueListSchema,
      z
        .any()
        .meta({
          description:
            'An array of parameter names and values for the parameter update. You must supply at least one parameter name and value; subsequent arguments are optional. A maximum of 20 parameters may be modified per request.',
        }),
    ),
  })
  .meta({
    description: 'Represents the input of a <code>ModifyCacheParameterGroup</code> operation.',
  })

export type ModifyCacheParameterGroupMessage = z.infer<
  typeof ModifyCacheParameterGroupMessageSchema
>

export const ModifyCacheSubnetGroupMessageSchema = z
  .object({
    CacheSubnetGroupName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name for the cache subnet group. This value is stored as a lowercase string.</p> <p>Constraints: Must contain no more than 255 alphanumeric characters or hyphens.</p> <p>Example: <code>mysubnetgroup</code> </p>',
        }),
    ),
    CacheSubnetGroupDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A description of the cache subnet group.' }),
      )
      .exactOptional(),
    SubnetIds: z
      .intersection(
        SubnetIdentifierListSchema,
        z.any().meta({ description: 'The EC2 subnet IDs for the cache subnet group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>ModifyCacheSubnetGroup</code> operation.' })

export type ModifyCacheSubnetGroupMessage = z.infer<typeof ModifyCacheSubnetGroupMessageSchema>

export const ModifyGlobalReplicationGroupMessageSchema = z.object({
  GlobalReplicationGroupId: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the Global datastore' }),
  ),
  ApplyImmediately: z.intersection(
    BooleanSchema,
    z
      .any()
      .meta({
        description:
          'This parameter causes the modifications in this request and any pending modifications to be applied, asynchronously and as soon as possible. Modifications to Global Replication Groups cannot be requested to be applied in PreferredMaintenceWindow. ',
      }),
  ),
  CacheNodeType: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'A valid cache node type that you want to scale this Global datastore to.',
        }),
    )
    .exactOptional(),
  EngineVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The upgraded version of the cache engine to be run on the clusters in the Global datastore. ',
        }),
    )
    .exactOptional(),
  CacheParameterGroupName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the cache parameter group to use with the Global datastore. It must be compatible with the major engine version used by the Global datastore.',
        }),
    )
    .exactOptional(),
  GlobalReplicationGroupDescription: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A description of the Global datastore' }),
    )
    .exactOptional(),
  AutomaticFailoverEnabled: z
    .intersection(
      BooleanOptionalSchema,
      z
        .any()
        .meta({
          description:
            'Determines whether a read replica is automatically promoted to read/write primary if the existing primary encounters a failure. ',
        }),
    )
    .exactOptional(),
})

export type ModifyGlobalReplicationGroupMessage = z.infer<
  typeof ModifyGlobalReplicationGroupMessageSchema
>

export const ModifyReplicationGroupMessageSchema = z
  .object({
    ReplicationGroupId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The identifier of the replication group to modify.' }),
    ),
    ReplicationGroupDescription: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A description for the replication group. Maximum length is 255 characters.',
          }),
      )
      .exactOptional(),
    PrimaryClusterId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'For replication groups with a single primary, if this parameter is specified, ElastiCache promotes the specified cluster in the specified replication group to the primary role. The nodes of all other clusters in the replication group are read replicas.',
          }),
      )
      .exactOptional(),
    SnapshottingClusterId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The cluster ID that is used as the daily snapshot source for the replication group. This parameter cannot be set for Redis (cluster mode enabled) replication groups.',
          }),
      )
      .exactOptional(),
    AutomaticFailoverEnabled: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Determines whether a read replica is automatically promoted to read/write primary if the existing primary encounters a failure.</p> <p>Valid values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    MultiAZEnabled: z
      .intersection(
        BooleanOptionalSchema,
        z.any().meta({ description: 'A flag to indicate MultiAZ is enabled.' }),
      )
      .exactOptional(),
    NodeGroupId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Deprecated. This parameter is not used.', deprecated: true }),
      )
      .exactOptional(),
    CacheSecurityGroupNames: z
      .intersection(
        CacheSecurityGroupNameListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of cache security group names to authorize for the clusters in this replication group. This change is asynchronously applied as soon as possible.</p> <p>This parameter can be used only with replication group containing clusters running outside of an Amazon Virtual Private Cloud (Amazon VPC).</p> <p>Constraints: Must contain no more than 255 alphanumeric characters. Must not be <code>Default</code>.</p>',
          }),
      )
      .exactOptional(),
    SecurityGroupIds: z
      .intersection(
        SecurityGroupIdsListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the VPC Security Groups associated with the clusters in the replication group.</p> <p>This parameter can be used only with replication group containing clusters running in an Amazon Virtual Private Cloud (Amazon VPC).</p>',
          }),
      )
      .exactOptional(),
    PreferredMaintenanceWindow: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the weekly time range during which maintenance on the cluster is performed. It is specified as a range in the format ddd:hh24:mi-ddd:hh24:mi (24H Clock UTC). The minimum maintenance window is a 60 minute period.</p> <p>Valid values for <code>ddd</code> are:</p> <ul> <li> <p> <code>sun</code> </p> </li> <li> <p> <code>mon</code> </p> </li> <li> <p> <code>tue</code> </p> </li> <li> <p> <code>wed</code> </p> </li> <li> <p> <code>thu</code> </p> </li> <li> <p> <code>fri</code> </p> </li> <li> <p> <code>sat</code> </p> </li> </ul> <p>Example: <code>sun:23:00-mon:01:30</code> </p>',
          }),
      )
      .exactOptional(),
    NotificationTopicArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the Amazon SNS topic to which notifications are sent.</p> <note> <p>The Amazon SNS topic owner must be same as the replication group owner. </p> </note>',
          }),
      )
      .exactOptional(),
    CacheParameterGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the cache parameter group to apply to all of the clusters in this replication group. This change is asynchronously applied as soon as possible for parameters when the <code>ApplyImmediately</code> parameter is specified as <code>true</code> for this request.',
          }),
      )
      .exactOptional(),
    NotificationTopicStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the Amazon SNS notification topic for the replication group. Notifications are sent only if the status is <code>active</code>.</p> <p>Valid values: <code>active</code> | <code>inactive</code> </p>',
          }),
      )
      .exactOptional(),
    ApplyImmediately: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>If <code>true</code>, this parameter causes the modifications in this request and any pending modifications to be applied, asynchronously and as soon as possible, regardless of the <code>PreferredMaintenanceWindow</code> setting for the replication group.</p> <p>If <code>false</code>, changes to the nodes in the replication group are applied on the next maintenance reboot, or the next failure reboot, whichever occurs first.</p> <p>Valid values: <code>true</code> | <code>false</code> </p> <p>Default: <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The upgraded version of the cache engine to be run on the clusters in the replication group.</p> <p> <b>Important:</b> You can upgrade to a newer engine version (see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/SelectEngine.html#VersionManagement">Selecting a Cache Engine and Version</a>), but you cannot downgrade to an earlier engine version. If you want to use an earlier engine version, you must delete the existing replication group and create it anew with the earlier engine version. </p>',
          }),
      )
      .exactOptional(),
    AutoMinorVersionUpgrade: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              ' If you are running Redis engine version 6.0 or later, set this parameter to yes if you want to opt-in to the next auto minor version upgrade campaign. This parameter is disabled for previous versions.  ',
          }),
      )
      .exactOptional(),
    SnapshotRetentionLimit: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of days for which ElastiCache retains automatic node group (shard) snapshots before deleting them. For example, if you set <code>SnapshotRetentionLimit</code> to 5, a snapshot that was taken today is retained for 5 days before being deleted.</p> <p> <b>Important</b> If the value of SnapshotRetentionLimit is set to zero (0), backups are turned off.</p>',
          }),
      )
      .exactOptional(),
    SnapshotWindow: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The daily time range (in UTC) during which ElastiCache begins taking a daily snapshot of the node group (shard) specified by <code>SnapshottingClusterId</code>.</p> <p>Example: <code>05:00-09:00</code> </p> <p>If you do not specify this parameter, ElastiCache automatically chooses an appropriate time range.</p>',
          }),
      )
      .exactOptional(),
    CacheNodeType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A valid cache node type that you want to scale this replication group to.',
          }),
      )
      .exactOptional(),
    AuthToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>Reserved parameter. The password used to access a password protected server. This parameter must be specified with the <code>auth-token-update-strategy </code> parameter. Password constraints:</p> <ul> <li> <p>Must be only printable ASCII characters</p> </li> <li> <p>Must be at least 16 characters and no more than 128 characters in length</p> </li> <li> <p>Cannot contain any of the following characters: '/', '\"', or '@', '%'</p> </li> </ul> <p> For more information, see AUTH password at <a href=\"http://redis.io/commands/AUTH\">AUTH</a>.</p>",
          }),
      )
      .exactOptional(),
    AuthTokenUpdateStrategy: z
      .intersection(
        AuthTokenUpdateStrategyTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the strategy to use to update the AUTH token. This parameter must be specified with the <code>auth-token</code> parameter. Possible values:</p> <ul> <li> <p>Rotate</p> </li> <li> <p>Set</p> </li> </ul> <p> For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/auth.html">Authenticating Users with Redis AUTH</a> </p>',
          }),
      )
      .exactOptional(),
    UserGroupIdsToAdd: z
      .intersection(
        UserGroupIdListSchema,
        z
          .any()
          .meta({
            description: 'The ID of the user group you are associating with the replication group.',
          }),
      )
      .exactOptional(),
    UserGroupIdsToRemove: z
      .intersection(
        UserGroupIdListSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the user group to disassociate from the replication group, meaning the users in the group no longer can access the replication group.',
          }),
      )
      .exactOptional(),
    RemoveUserGroups: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({ description: 'Removes the user group associated with this replication group.' }),
      )
      .exactOptional(),
    LogDeliveryConfigurations: z
      .intersection(
        LogDeliveryConfigurationRequestListSchema,
        z.any().meta({ description: 'Specifies the destination, format and type of the logs.' }),
      )
      .exactOptional(),
    IpDiscovery: z
      .intersection(
        IpDiscoverySchema,
        z
          .any()
          .meta({
            description:
              'The network type you choose when modifying a cluster, either <code>ipv4</code> | <code>ipv6</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
          }),
      )
      .exactOptional(),
    TransitEncryptionEnabled: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'A flag that enables in-transit encryption when set to true. If you are enabling in-transit encryption for an existing cluster, you must also set <code>TransitEncryptionMode</code> to <code>preferred</code>.',
          }),
      )
      .exactOptional(),
    TransitEncryptionMode: z
      .intersection(
        TransitEncryptionModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>A setting that allows you to migrate your clients to use in-transit encryption, with no downtime.</p> <p>You must set <code>TransitEncryptionEnabled</code> to <code>true</code>, for your existing cluster, and set <code>TransitEncryptionMode</code> to <code>preferred</code> in the same request to allow both encrypted and unencrypted connections at the same time. Once you migrate all your Redis clients to use encrypted connections you can set the value to <code>required</code> to allow encrypted connections only.</p> <p>Setting <code>TransitEncryptionMode</code> to <code>required</code> is a two-step process that requires you to first set the <code>TransitEncryptionMode</code> to <code>preferred</code>, after that you can set <code>TransitEncryptionMode</code> to <code>required</code>. </p>',
          }),
      )
      .exactOptional(),
    ClusterMode: z
      .intersection(
        ClusterModeSchema,
        z
          .any()
          .meta({
            description:
              'Enabled or Disabled. To modify cluster mode from Disabled to Enabled, you must first set the cluster mode to Compatible. Compatible mode allows your Redis clients to connect using both cluster mode enabled and cluster mode disabled. After you migrate all Redis clients to use cluster mode enabled, you can then complete cluster mode configuration and set the cluster mode to Enabled.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the input of a <code>ModifyReplicationGroups</code> operation.',
  })

export type ModifyReplicationGroupMessage = z.infer<typeof ModifyReplicationGroupMessageSchema>

export const NodeGroupsToRemoveListSchema = z.array(
  z.intersection(AllowedNodeGroupIdSchema, z.any()),
)

export type NodeGroupsToRemoveList = z.infer<typeof NodeGroupsToRemoveListSchema>

export const NodeGroupsToRetainListSchema = z.array(
  z.intersection(AllowedNodeGroupIdSchema, z.any()),
)

export type NodeGroupsToRetainList = z.infer<typeof NodeGroupsToRetainListSchema>

export const ModifyReplicationGroupShardConfigurationMessageSchema = z
  .object({
    ReplicationGroupId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the Redis (cluster mode enabled) cluster (replication group) on which the shards are to be configured.',
        }),
    ),
    NodeGroupCount: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of node groups (shards) that results from the modification of the shard configuration.',
        }),
    ),
    ApplyImmediately: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates that the shard reconfiguration process begins immediately. At present, the only permitted value for this parameter is <code>true</code>.</p> <p>Value: true</p>',
        }),
    ),
    ReshardingConfiguration: z
      .intersection(
        ReshardingConfigurationListSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies the preferred availability zones for each node group in the cluster. If the value of <code>NodeGroupCount</code> is greater than the current number of node groups (shards), you can use this parameter to specify the preferred availability zones of the cluster's shards. If you omit this parameter ElastiCache selects availability zones for you.</p> <p>You can specify this parameter only if the value of <code>NodeGroupCount</code> is greater than the current number of node groups (shards).</p>",
          }),
      )
      .exactOptional(),
    NodeGroupsToRemove: z
      .intersection(
        NodeGroupsToRemoveListSchema,
        z
          .any()
          .meta({
            description:
              '<p>If the value of <code>NodeGroupCount</code> is less than the current number of node groups (shards), then either <code>NodeGroupsToRemove</code> or <code>NodeGroupsToRetain</code> is required. <code>NodeGroupsToRemove</code> is a list of <code>NodeGroupId</code>s to remove from the cluster.</p> <p>ElastiCache for Redis will attempt to remove all node groups listed by <code>NodeGroupsToRemove</code> from the cluster.</p>',
          }),
      )
      .exactOptional(),
    NodeGroupsToRetain: z
      .intersection(
        NodeGroupsToRetainListSchema,
        z
          .any()
          .meta({
            description:
              '<p>If the value of <code>NodeGroupCount</code> is less than the current number of node groups (shards), then either <code>NodeGroupsToRemove</code> or <code>NodeGroupsToRetain</code> is required. <code>NodeGroupsToRetain</code> is a list of <code>NodeGroupId</code>s to retain in the cluster.</p> <p>ElastiCache for Redis will attempt to remove all node groups except those listed by <code>NodeGroupsToRetain</code> from the cluster.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the input for a <code>ModifyReplicationGroupShardConfiguration</code> operation.',
  })

export type ModifyReplicationGroupShardConfigurationMessage = z.infer<
  typeof ModifyReplicationGroupShardConfigurationMessageSchema
>

export const ModifyUserGroupMessageSchema = z.object({
  UserGroupId: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The ID of the user group.' }),
  ),
  UserIdsToAdd: z
    .intersection(
      UserIdListInputSchema,
      z.any().meta({ description: 'The list of user IDs to add to the user group.' }),
    )
    .exactOptional(),
  UserIdsToRemove: z
    .intersection(
      UserIdListInputSchema,
      z.any().meta({ description: 'The list of user IDs to remove from the user group.' }),
    )
    .exactOptional(),
})

export type ModifyUserGroupMessage = z.infer<typeof ModifyUserGroupMessageSchema>

export const ModifyUserMessageSchema = z.object({
  UserId: z.intersection(UserIdSchema, z.any().meta({ description: 'The ID of the user.' })),
  AccessString: z
    .intersection(
      AccessStringSchema,
      z.any().meta({ description: 'Access permissions string used for this user.' }),
    )
    .exactOptional(),
  AppendAccessString: z
    .intersection(
      AccessStringSchema,
      z.any().meta({ description: 'Adds additional user permissions to the access string.' }),
    )
    .exactOptional(),
  Passwords: z
    .intersection(
      PasswordListInputSchema,
      z
        .any()
        .meta({ description: 'The passwords belonging to the user. You are allowed up to two.' }),
    )
    .exactOptional(),
  NoPasswordRequired: z
    .intersection(
      BooleanOptionalSchema,
      z.any().meta({ description: 'Indicates no password is required for the user.' }),
    )
    .exactOptional(),
  AuthenticationMode: z
    .intersection(
      AuthenticationModeSchema,
      z.any().meta({ description: 'Specifies how to authenticate the user.' }),
    )
    .exactOptional(),
})

export type ModifyUserMessage = z.infer<typeof ModifyUserMessageSchema>

export const PurchaseReservedCacheNodesOfferingMessageSchema = z
  .object({
    ReservedCacheNodesOfferingId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ID of the reserved cache node offering to purchase.</p> <p>Example: <code>438012d3-4052-4cc7-b2e3-8d3372e0e706</code> </p>',
        }),
    ),
    ReservedCacheNodeId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>A customer-specified identifier to track this reservation.</p> <note> <p>The Reserved Cache Node ID is an unique customer-specified identifier to track this reservation. If this parameter is not specified, ElastiCache automatically generates an identifier for the reservation.</p> </note> <p>Example: myreservationID</p>',
          }),
      )
      .exactOptional(),
    CacheNodeCount: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of cache node instances to reserve.</p> <p>Default: <code>1</code> </p>',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'A list of tags to be added to this resource. A tag is a key-value pair. A tag key must be accompanied by a tag value, although null is accepted.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the input of a <code>PurchaseReservedCacheNodesOffering</code> operation.',
  })

export type PurchaseReservedCacheNodesOfferingMessage = z.infer<
  typeof PurchaseReservedCacheNodesOfferingMessageSchema
>

export const RebalanceSlotsInGlobalReplicationGroupMessageSchema = z.object({
  GlobalReplicationGroupId: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the Global datastore' }),
  ),
  ApplyImmediately: z.intersection(
    BooleanSchema,
    z.any().meta({ description: 'If <code>True</code>, redistribution is applied immediately.' }),
  ),
})

export type RebalanceSlotsInGlobalReplicationGroupMessage = z.infer<
  typeof RebalanceSlotsInGlobalReplicationGroupMessageSchema
>

export const RebootCacheClusterMessageSchema = z
  .object({
    CacheClusterId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The cluster identifier. This parameter is stored as a lowercase string.',
        }),
    ),
    CacheNodeIdsToReboot: z.intersection(
      CacheNodeIdsListSchema,
      z
        .any()
        .meta({
          description:
            'A list of cache node IDs to reboot. A node ID is a numeric identifier (0001, 0002, etc.). To reboot an entire cluster, specify all of the cache node IDs.',
        }),
    ),
  })
  .meta({ description: 'Represents the input of a <code>RebootCacheCluster</code> operation.' })

export type RebootCacheClusterMessage = z.infer<typeof RebootCacheClusterMessageSchema>

export const RemoveTagsFromResourceMessageSchema = z
  .object({
    ResourceName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the resource from which you want the tags removed, for example <code>arn:aws:elasticache:us-west-2:0123456789:cluster:myCluster</code> or <code>arn:aws:elasticache:us-west-2:0123456789:snapshot:mySnapshot</code>.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Service Namespaces</a>.</p>',
        }),
    ),
    TagKeys: z.intersection(
      KeyListSchema,
      z
        .any()
        .meta({
          description:
            'A list of <code>TagKeys</code> identifying the tags you want removed from the named resource.',
        }),
    ),
  })
  .meta({ description: 'Represents the input of a <code>RemoveTagsFromResource</code> operation.' })

export type RemoveTagsFromResourceMessage = z.infer<typeof RemoveTagsFromResourceMessageSchema>

export const ResetCacheParameterGroupMessageSchema = z
  .object({
    CacheParameterGroupName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the cache parameter group to reset.' }),
    ),
    ResetAllParameters: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>If <code>true</code>, all parameters in the cache parameter group are reset to their default values. If <code>false</code>, only the parameters listed by <code>ParameterNameValues</code> are reset to their default values.</p> <p>Valid values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    ParameterNameValues: z
      .intersection(
        ParameterNameValueListSchema,
        z
          .any()
          .meta({
            description:
              'An array of parameter names to reset to their default values. If <code>ResetAllParameters</code> is <code>true</code>, do not use <code>ParameterNameValues</code>. If <code>ResetAllParameters</code> is <code>false</code>, you must specify the name of at least one parameter to reset.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the input of a <code>ResetCacheParameterGroup</code> operation.',
  })

export type ResetCacheParameterGroupMessage = z.infer<typeof ResetCacheParameterGroupMessageSchema>

export const RevokeCacheSecurityGroupIngressMessageSchema = z
  .object({
    CacheSecurityGroupName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the cache security group to revoke ingress from.' }),
    ),
    EC2SecurityGroupName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The name of the Amazon EC2 security group to revoke access from.' }),
    ),
    EC2SecurityGroupOwnerId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon account number of the Amazon EC2 security group owner. Note that this is not the same thing as an Amazon access key ID - you must provide a valid Amazon account number for this parameter.',
        }),
    ),
  })
  .meta({
    description:
      'Represents the input of a <code>RevokeCacheSecurityGroupIngress</code> operation.',
  })

export type RevokeCacheSecurityGroupIngressMessage = z.infer<
  typeof RevokeCacheSecurityGroupIngressMessageSchema
>

export const StartMigrationMessageSchema = z.object({
  ReplicationGroupId: z.intersection(
    StringSchema,
    z
      .any()
      .meta({ description: 'The ID of the replication group to which data should be migrated.' }),
  ),
  CustomerNodeEndpointList: z.intersection(
    CustomerNodeEndpointListSchema,
    z
      .any()
      .meta({
        description:
          'List of endpoints from which data should be migrated. For Redis (cluster mode disabled), list should have only one element.',
      }),
  ),
})

export type StartMigrationMessage = z.infer<typeof StartMigrationMessageSchema>

export const TestFailoverMessageSchema = z.object({
  ReplicationGroupId: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The name of the replication group (console: cluster) whose automatic failover is being tested by this operation.',
      }),
  ),
  NodeGroupId: z.intersection(
    AllowedNodeGroupIdSchema,
    z
      .any()
      .meta({
        description:
          'The name of the node group (called shard in the console) in this replication group on which automatic failover is to be tested. You may test automatic failover on up to 5 node groups in any rolling 24-hour period.',
      }),
  ),
})

export type TestFailoverMessage = z.infer<typeof TestFailoverMessageSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getActionAddTagsToResourceHandler = defineHandler({
  query: z.object({
    ResourceName: z.string(),
    Tags: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.intersection(TagSchema, z.any())),
    ),
    Action: z.literal('AddTagsToResource'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionAddTagsToResourceHandler = defineHandler({
  query: z.object({ Action: z.literal('AddTagsToResource'), Version: z.literal('2015-02-02') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionAuthorizeCacheSecurityGroupIngressHandler = defineHandler({
  query: z.object({
    CacheSecurityGroupName: z.string(),
    EC2SecurityGroupName: z.string(),
    EC2SecurityGroupOwnerId: z.string(),
    Action: z.literal('AuthorizeCacheSecurityGroupIngress'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionAuthorizeCacheSecurityGroupIngressHandler = defineHandler({
  query: z.object({
    Action: z.literal('AuthorizeCacheSecurityGroupIngress'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionBatchApplyUpdateActionHandler = defineHandler({
  query: z.object({
    ReplicationGroupIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema).max(20),
      )
      .exactOptional(),
    CacheClusterIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema).max(20),
      )
      .exactOptional(),
    ServiceUpdateName: z.string(),
    Action: z.literal('BatchApplyUpdateAction'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionBatchApplyUpdateActionHandler = defineHandler({
  query: z.object({
    Action: z.literal('BatchApplyUpdateAction'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionBatchStopUpdateActionHandler = defineHandler({
  query: z.object({
    ReplicationGroupIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema).max(20),
      )
      .exactOptional(),
    CacheClusterIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema).max(20),
      )
      .exactOptional(),
    ServiceUpdateName: z.string(),
    Action: z.literal('BatchStopUpdateAction'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionBatchStopUpdateActionHandler = defineHandler({
  query: z.object({ Action: z.literal('BatchStopUpdateAction'), Version: z.literal('2015-02-02') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCompleteMigrationHandler = defineHandler({
  query: z.object({
    ReplicationGroupId: z.string(),
    Force: z.stringbool().exactOptional(),
    Action: z.literal('CompleteMigration'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCompleteMigrationHandler = defineHandler({
  query: z.object({ Action: z.literal('CompleteMigration'), Version: z.literal('2015-02-02') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCopySnapshotHandler = defineHandler({
  query: z.object({
    SourceSnapshotName: z.string(),
    TargetSnapshotName: z.string(),
    TargetBucket: z.string().exactOptional(),
    KmsKeyId: z.string().exactOptional(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(TagSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('CopySnapshot'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCopySnapshotHandler = defineHandler({
  query: z.object({ Action: z.literal('CopySnapshot'), Version: z.literal('2015-02-02') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateCacheClusterHandler = defineHandler({
  query: z.object({
    CacheClusterId: z.string(),
    ReplicationGroupId: z.string().exactOptional(),
    AZMode: z.enum(['single-az', 'cross-az']).exactOptional(),
    PreferredAvailabilityZone: z.string().exactOptional(),
    PreferredAvailabilityZones: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    NumCacheNodes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    CacheNodeType: z.string().exactOptional(),
    Engine: z.string().exactOptional(),
    EngineVersion: z.string().exactOptional(),
    CacheParameterGroupName: z.string().exactOptional(),
    CacheSubnetGroupName: z.string().exactOptional(),
    CacheSecurityGroupNames: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    SecurityGroupIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(TagSchema, z.any())),
      )
      .exactOptional(),
    SnapshotArns: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    SnapshotName: z.string().exactOptional(),
    PreferredMaintenanceWindow: z.string().exactOptional(),
    Port: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    NotificationTopicArn: z.string().exactOptional(),
    AutoMinorVersionUpgrade: z.stringbool().exactOptional(),
    SnapshotRetentionLimit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    SnapshotWindow: z.string().exactOptional(),
    AuthToken: z.string().exactOptional(),
    OutpostMode: z.enum(['single-outpost', 'cross-outpost']).exactOptional(),
    PreferredOutpostArn: z.string().exactOptional(),
    PreferredOutpostArns: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    LogDeliveryConfigurations: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.intersection(
            z
              .object({
                LogType: z
                  .intersection(
                    LogTypeSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'Refers to <a href="https://redis.io/commands/slowlog">slow-log</a> or engine-log..',
                      }),
                  )
                  .exactOptional(),
                DestinationType: z
                  .intersection(
                    DestinationTypeSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'Specify either <code>cloudwatch-logs</code> or <code>kinesis-firehose</code> as the destination type.',
                      }),
                  )
                  .exactOptional(),
                DestinationDetails: z
                  .intersection(
                    DestinationDetailsSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'Configuration details of either a CloudWatch Logs destination or Kinesis Data Firehose destination.',
                      }),
                  )
                  .exactOptional(),
                LogFormat: z
                  .intersection(
                    LogFormatSchema,
                    z.any().meta({ description: 'Specifies either JSON or TEXT' }),
                  )
                  .exactOptional(),
                Enabled: z
                  .intersection(
                    z.stringbool(),
                    z
                      .any()
                      .meta({
                        description:
                          'Specify if log delivery is enabled. Default <code>true</code>.',
                      }),
                  )
                  .exactOptional(),
              })
              .meta({ description: 'Specifies the destination, format and type of the logs. ' }),
            z.any(),
          ),
        ),
      )
      .exactOptional(),
    TransitEncryptionEnabled: z.stringbool().exactOptional(),
    NetworkType: z.enum(['ipv4', 'ipv6', 'dual_stack']).exactOptional(),
    IpDiscovery: z.enum(['ipv4', 'ipv6']).exactOptional(),
    Action: z.literal('CreateCacheCluster'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCreateCacheClusterHandler = defineHandler({
  query: z.object({ Action: z.literal('CreateCacheCluster'), Version: z.literal('2015-02-02') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateCacheParameterGroupHandler = defineHandler({
  query: z.object({
    CacheParameterGroupName: z.string(),
    CacheParameterGroupFamily: z.string(),
    Description: z.string(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(TagSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('CreateCacheParameterGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCreateCacheParameterGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('CreateCacheParameterGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateCacheSecurityGroupHandler = defineHandler({
  query: z.object({
    CacheSecurityGroupName: z.string(),
    Description: z.string(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(TagSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('CreateCacheSecurityGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCreateCacheSecurityGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('CreateCacheSecurityGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateCacheSubnetGroupHandler = defineHandler({
  query: z.object({
    CacheSubnetGroupName: z.string(),
    CacheSubnetGroupDescription: z.string(),
    SubnetIds: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.intersection(StringSchema, z.any())),
    ),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(TagSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('CreateCacheSubnetGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCreateCacheSubnetGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('CreateCacheSubnetGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateGlobalReplicationGroupHandler = defineHandler({
  query: z.object({
    GlobalReplicationGroupIdSuffix: z.string(),
    GlobalReplicationGroupDescription: z.string().exactOptional(),
    PrimaryReplicationGroupId: z.string(),
    Action: z.literal('CreateGlobalReplicationGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCreateGlobalReplicationGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('CreateGlobalReplicationGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateReplicationGroupHandler = defineHandler({
  query: z.object({
    ReplicationGroupId: z.string(),
    ReplicationGroupDescription: z.string(),
    GlobalReplicationGroupId: z.string().exactOptional(),
    PrimaryClusterId: z.string().exactOptional(),
    AutomaticFailoverEnabled: z.stringbool().exactOptional(),
    MultiAZEnabled: z.stringbool().exactOptional(),
    NumCacheClusters: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    PreferredCacheClusterAZs: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    NumNodeGroups: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    ReplicasPerNodeGroup: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    NodeGroupConfiguration: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.intersection(
            z
              .object({
                NodeGroupId: z
                  .intersection(
                    AllowedNodeGroupIdSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'Either the ElastiCache for Redis supplied 4-digit id or a user supplied id for the node group these configuration values apply to.',
                      }),
                  )
                  .exactOptional(),
                Slots: z
                  .intersection(
                    StringSchema,
                    z
                      .any()
                      .meta({
                        description:
                          '<p>A string that specifies the keyspace for a particular node group. Keyspaces range from 0 to 16,383. The string is in the format <code>startkey-endkey</code>.</p> <p>Example: <code>"0-3999"</code> </p>',
                      }),
                  )
                  .exactOptional(),
                ReplicaCount: z
                  .intersection(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    ),
                    z
                      .any()
                      .meta({
                        description: 'The number of read replica nodes in this node group (shard).',
                      }),
                  )
                  .exactOptional(),
                PrimaryAvailabilityZone: z
                  .intersection(
                    StringSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'The Availability Zone where the primary node of this node group (shard) is launched.',
                      }),
                  )
                  .exactOptional(),
                ReplicaAvailabilityZones: z
                  .intersection(
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.intersection(StringSchema, z.any())),
                    ),
                    z
                      .any()
                      .meta({
                        description:
                          'A list of Availability Zones to be used for the read replicas. The number of Availability Zones in this list must match the value of <code>ReplicaCount</code> or <code>ReplicasPerNodeGroup</code> if not specified.',
                      }),
                  )
                  .exactOptional(),
                PrimaryOutpostArn: z
                  .intersection(
                    StringSchema,
                    z.any().meta({ description: 'The outpost ARN of the primary node.' }),
                  )
                  .exactOptional(),
                ReplicaOutpostArns: z
                  .intersection(
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.intersection(StringSchema, z.any())),
                    ),
                    z.any().meta({ description: 'The outpost ARN of the node replicas.' }),
                  )
                  .exactOptional(),
              })
              .meta({
                description:
                  'Node group (shard) configuration options. Each node group (shard) configuration has the following: <code>Slots</code>, <code>PrimaryAvailabilityZone</code>, <code>ReplicaAvailabilityZones</code>, <code>ReplicaCount</code>.',
              }),
            z.any(),
          ),
        ),
      )
      .exactOptional(),
    CacheNodeType: z.string().exactOptional(),
    Engine: z.string().exactOptional(),
    EngineVersion: z.string().exactOptional(),
    CacheParameterGroupName: z.string().exactOptional(),
    CacheSubnetGroupName: z.string().exactOptional(),
    CacheSecurityGroupNames: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    SecurityGroupIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(TagSchema, z.any())),
      )
      .exactOptional(),
    SnapshotArns: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    SnapshotName: z.string().exactOptional(),
    PreferredMaintenanceWindow: z.string().exactOptional(),
    Port: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    NotificationTopicArn: z.string().exactOptional(),
    AutoMinorVersionUpgrade: z.stringbool().exactOptional(),
    SnapshotRetentionLimit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    SnapshotWindow: z.string().exactOptional(),
    AuthToken: z.string().exactOptional(),
    TransitEncryptionEnabled: z.stringbool().exactOptional(),
    AtRestEncryptionEnabled: z.stringbool().exactOptional(),
    KmsKeyId: z.string().exactOptional(),
    UserGroupIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(UserGroupIdSchema).min(1),
      )
      .exactOptional(),
    LogDeliveryConfigurations: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.intersection(
            z
              .object({
                LogType: z
                  .intersection(
                    LogTypeSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'Refers to <a href="https://redis.io/commands/slowlog">slow-log</a> or engine-log..',
                      }),
                  )
                  .exactOptional(),
                DestinationType: z
                  .intersection(
                    DestinationTypeSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'Specify either <code>cloudwatch-logs</code> or <code>kinesis-firehose</code> as the destination type.',
                      }),
                  )
                  .exactOptional(),
                DestinationDetails: z
                  .intersection(
                    DestinationDetailsSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'Configuration details of either a CloudWatch Logs destination or Kinesis Data Firehose destination.',
                      }),
                  )
                  .exactOptional(),
                LogFormat: z
                  .intersection(
                    LogFormatSchema,
                    z.any().meta({ description: 'Specifies either JSON or TEXT' }),
                  )
                  .exactOptional(),
                Enabled: z
                  .intersection(
                    z.stringbool(),
                    z
                      .any()
                      .meta({
                        description:
                          'Specify if log delivery is enabled. Default <code>true</code>.',
                      }),
                  )
                  .exactOptional(),
              })
              .meta({ description: 'Specifies the destination, format and type of the logs. ' }),
            z.any(),
          ),
        ),
      )
      .exactOptional(),
    DataTieringEnabled: z.stringbool().exactOptional(),
    NetworkType: z.enum(['ipv4', 'ipv6', 'dual_stack']).exactOptional(),
    IpDiscovery: z.enum(['ipv4', 'ipv6']).exactOptional(),
    TransitEncryptionMode: z.enum(['preferred', 'required']).exactOptional(),
    ClusterMode: z.enum(['enabled', 'disabled', 'compatible']).exactOptional(),
    Action: z.literal('CreateReplicationGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCreateReplicationGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('CreateReplicationGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateSnapshotHandler = defineHandler({
  query: z.object({
    ReplicationGroupId: z.string().exactOptional(),
    CacheClusterId: z.string().exactOptional(),
    SnapshotName: z.string(),
    KmsKeyId: z.string().exactOptional(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(TagSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('CreateSnapshot'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCreateSnapshotHandler = defineHandler({
  query: z.object({ Action: z.literal('CreateSnapshot'), Version: z.literal('2015-02-02') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateUserHandler = defineHandler({
  query: z.object({
    UserId: z
      .string()
      .regex(/[a-zA-Z][a-zA-Z0-9\-]*/)
      .min(1),
    UserName: z.string().min(1),
    Engine: z.string().regex(/[a-zA-Z]*/),
    Passwords: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema).min(1),
      )
      .exactOptional(),
    AccessString: z.string().regex(/.*\S.*/),
    NoPasswordRequired: z.stringbool().exactOptional(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(TagSchema, z.any())),
      )
      .exactOptional(),
    AuthenticationMode: z
      .object({
        Type: z
          .intersection(
            InputAuthenticationTypeSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies the authentication type. Possible options are IAM authentication, password and no password.',
              }),
          )
          .exactOptional(),
        Passwords: z
          .intersection(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(StringSchema).min(1),
            ),
            z
              .any()
              .meta({
                description:
                  'Specifies the passwords to use for authentication if <code>Type</code> is set to <code>password</code>.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Specifies the authentication mode to use.' })
      .exactOptional(),
    Action: z.literal('CreateUser'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCreateUserHandler = defineHandler({
  query: z.object({ Action: z.literal('CreateUser'), Version: z.literal('2015-02-02') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateUserGroupHandler = defineHandler({
  query: z.object({
    UserGroupId: z.string(),
    Engine: z.string().regex(/[a-zA-Z]*/),
    UserIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(UserIdSchema).min(1),
      )
      .exactOptional(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(TagSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('CreateUserGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCreateUserGroupHandler = defineHandler({
  query: z.object({ Action: z.literal('CreateUserGroup'), Version: z.literal('2015-02-02') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDecreaseNodeGroupsInGlobalReplicationGroupHandler = defineHandler({
  query: z.object({
    GlobalReplicationGroupId: z.string(),
    NodeGroupCount: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    GlobalNodeGroupsToRemove: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    GlobalNodeGroupsToRetain: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    ApplyImmediately: z.stringbool(),
    Action: z.literal('DecreaseNodeGroupsInGlobalReplicationGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDecreaseNodeGroupsInGlobalReplicationGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('DecreaseNodeGroupsInGlobalReplicationGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDecreaseReplicaCountHandler = defineHandler({
  query: z.object({
    ReplicationGroupId: z.string(),
    NewReplicaCount: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    ReplicaConfiguration: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.intersection(
            z
              .object({
                NodeGroupId: z.intersection(
                  AllowedNodeGroupIdSchema,
                  z
                    .any()
                    .meta({
                      description:
                        "The 4-digit id for the node group you are configuring. For Redis (cluster mode disabled) replication groups, the node group id is always 0001. To find a Redis (cluster mode enabled)'s node group's (shard's) id, see <a href=\"https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/shard-find-id.html\">Finding a Shard's Id</a>.",
                    }),
                ),
                NewReplicaCount: z.intersection(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  ),
                  z
                    .any()
                    .meta({
                      description:
                        '<p>The number of replicas you want in this node group at the end of this operation. The maximum value for <code>NewReplicaCount</code> is 5. The minimum value depends upon the type of Redis replication group you are working with.</p> <p>The minimum number of replicas in a shard or replication group is:</p> <ul> <li> <p>Redis (cluster mode disabled)</p> <ul> <li> <p>If Multi-AZ: 1</p> </li> <li> <p>If Multi-AZ: 0</p> </li> </ul> </li> <li> <p>Redis (cluster mode enabled): 0 (though you will not be able to failover to a replica if your primary node fails)</p> </li> </ul>',
                    }),
                ),
                PreferredAvailabilityZones: z
                  .intersection(
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.intersection(StringSchema, z.any())),
                    ),
                    z
                      .any()
                      .meta({
                        description:
                          "A list of <code>PreferredAvailabilityZone</code> strings that specify which availability zones the replication group's nodes are to be in. The nummber of <code>PreferredAvailabilityZone</code> values must equal the value of <code>NewReplicaCount</code> plus 1 to account for the primary node. If this member of <code>ReplicaConfiguration</code> is omitted, ElastiCache for Redis selects the availability zone for each of the replicas.",
                      }),
                  )
                  .exactOptional(),
                PreferredOutpostArns: z
                  .intersection(
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.intersection(StringSchema, z.any())),
                    ),
                    z
                      .any()
                      .meta({
                        description: 'The outpost ARNs in which the cache cluster is created.',
                      }),
                  )
                  .exactOptional(),
              })
              .meta({
                description:
                  'Node group (shard) configuration options when adding or removing replicas. Each node group (shard) configuration has the following members: NodeGroupId, NewReplicaCount, and PreferredAvailabilityZones. ',
              }),
            z.any(),
          ),
        ),
      )
      .exactOptional(),
    ReplicasToRemove: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema),
      )
      .exactOptional(),
    ApplyImmediately: z.stringbool(),
    Action: z.literal('DecreaseReplicaCount'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDecreaseReplicaCountHandler = defineHandler({
  query: z.object({ Action: z.literal('DecreaseReplicaCount'), Version: z.literal('2015-02-02') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteCacheClusterHandler = defineHandler({
  query: z.object({
    CacheClusterId: z.string(),
    FinalSnapshotIdentifier: z.string().exactOptional(),
    Action: z.literal('DeleteCacheCluster'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteCacheClusterHandler = defineHandler({
  query: z.object({ Action: z.literal('DeleteCacheCluster'), Version: z.literal('2015-02-02') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteCacheParameterGroupHandler = defineHandler({
  query: z.object({
    CacheParameterGroupName: z.string(),
    Action: z.literal('DeleteCacheParameterGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteCacheParameterGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('DeleteCacheParameterGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteCacheSecurityGroupHandler = defineHandler({
  query: z.object({
    CacheSecurityGroupName: z.string(),
    Action: z.literal('DeleteCacheSecurityGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteCacheSecurityGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('DeleteCacheSecurityGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteCacheSubnetGroupHandler = defineHandler({
  query: z.object({
    CacheSubnetGroupName: z.string(),
    Action: z.literal('DeleteCacheSubnetGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteCacheSubnetGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('DeleteCacheSubnetGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteGlobalReplicationGroupHandler = defineHandler({
  query: z.object({
    GlobalReplicationGroupId: z.string(),
    RetainPrimaryReplicationGroup: z.stringbool(),
    Action: z.literal('DeleteGlobalReplicationGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteGlobalReplicationGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('DeleteGlobalReplicationGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteReplicationGroupHandler = defineHandler({
  query: z.object({
    ReplicationGroupId: z.string(),
    RetainPrimaryCluster: z.stringbool().exactOptional(),
    FinalSnapshotIdentifier: z.string().exactOptional(),
    Action: z.literal('DeleteReplicationGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteReplicationGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('DeleteReplicationGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteSnapshotHandler = defineHandler({
  query: z.object({
    SnapshotName: z.string(),
    Action: z.literal('DeleteSnapshot'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteSnapshotHandler = defineHandler({
  query: z.object({ Action: z.literal('DeleteSnapshot'), Version: z.literal('2015-02-02') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteUserHandler = defineHandler({
  query: z.object({
    UserId: z
      .string()
      .regex(/[a-zA-Z][a-zA-Z0-9\-]*/)
      .min(1),
    Action: z.literal('DeleteUser'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteUserHandler = defineHandler({
  query: z.object({ Action: z.literal('DeleteUser'), Version: z.literal('2015-02-02') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteUserGroupHandler = defineHandler({
  query: z.object({
    UserGroupId: z.string(),
    Action: z.literal('DeleteUserGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteUserGroupHandler = defineHandler({
  query: z.object({ Action: z.literal('DeleteUserGroup'), Version: z.literal('2015-02-02') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeCacheClustersHandler = defineHandler({
  query: z.object({
    CacheClusterId: z.string().exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().exactOptional(),
    ShowCacheNodeInfo: z.stringbool().exactOptional(),
    ShowCacheClustersNotInReplicationGroups: z.stringbool().exactOptional(),
    Action: z.literal('DescribeCacheClusters'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeCacheClustersHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeCacheClusters'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeCacheEngineVersionsHandler = defineHandler({
  query: z.object({
    Engine: z.string().exactOptional(),
    EngineVersion: z.string().exactOptional(),
    CacheParameterGroupFamily: z.string().exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().exactOptional(),
    DefaultOnly: z.stringbool().exactOptional(),
    Action: z.literal('DescribeCacheEngineVersions'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeCacheEngineVersionsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeCacheEngineVersions'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeCacheParameterGroupsHandler = defineHandler({
  query: z.object({
    CacheParameterGroupName: z.string().exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeCacheParameterGroups'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeCacheParameterGroupsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeCacheParameterGroups'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeCacheParametersHandler = defineHandler({
  query: z.object({
    CacheParameterGroupName: z.string(),
    Source: z.string().exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeCacheParameters'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeCacheParametersHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeCacheParameters'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeCacheSecurityGroupsHandler = defineHandler({
  query: z.object({
    CacheSecurityGroupName: z.string().exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeCacheSecurityGroups'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeCacheSecurityGroupsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeCacheSecurityGroups'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeCacheSubnetGroupsHandler = defineHandler({
  query: z.object({
    CacheSubnetGroupName: z.string().exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeCacheSubnetGroups'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeCacheSubnetGroupsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeCacheSubnetGroups'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeEngineDefaultParametersHandler = defineHandler({
  query: z.object({
    CacheParameterGroupFamily: z.string(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeEngineDefaultParameters'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeEngineDefaultParametersHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeEngineDefaultParameters'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeEventsHandler = defineHandler({
  query: z.object({
    SourceIdentifier: z.string().exactOptional(),
    SourceType: z
      .enum([
        'cache-cluster',
        'cache-parameter-group',
        'cache-security-group',
        'cache-subnet-group',
        'replication-group',
        'user',
        'user-group',
      ])
      .exactOptional(),
    StartTime: z.iso.datetime({ offset: true }).exactOptional(),
    EndTime: z.iso.datetime({ offset: true }).exactOptional(),
    Duration: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeEvents'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeEventsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeEvents'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeGlobalReplicationGroupsHandler = defineHandler({
  query: z.object({
    GlobalReplicationGroupId: z.string().exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().exactOptional(),
    ShowMemberInfo: z.stringbool().exactOptional(),
    Action: z.literal('DescribeGlobalReplicationGroups'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeGlobalReplicationGroupsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeGlobalReplicationGroups'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeReplicationGroupsHandler = defineHandler({
  query: z.object({
    ReplicationGroupId: z.string().exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeReplicationGroups'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeReplicationGroupsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeReplicationGroups'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeReservedCacheNodesHandler = defineHandler({
  query: z.object({
    ReservedCacheNodeId: z.string().exactOptional(),
    ReservedCacheNodesOfferingId: z.string().exactOptional(),
    CacheNodeType: z.string().exactOptional(),
    Duration: z.string().exactOptional(),
    ProductDescription: z.string().exactOptional(),
    OfferingType: z.string().exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeReservedCacheNodes'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeReservedCacheNodesHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeReservedCacheNodes'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeReservedCacheNodesOfferingsHandler = defineHandler({
  query: z.object({
    ReservedCacheNodesOfferingId: z.string().exactOptional(),
    CacheNodeType: z.string().exactOptional(),
    Duration: z.string().exactOptional(),
    ProductDescription: z.string().exactOptional(),
    OfferingType: z.string().exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeReservedCacheNodesOfferings'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeReservedCacheNodesOfferingsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeReservedCacheNodesOfferings'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeServiceUpdatesHandler = defineHandler({
  query: z.object({
    ServiceUpdateName: z.string().exactOptional(),
    ServiceUpdateStatus: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ServiceUpdateStatusSchema).max(3),
      )
      .exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeServiceUpdates'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeServiceUpdatesHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeServiceUpdates'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeSnapshotsHandler = defineHandler({
  query: z.object({
    ReplicationGroupId: z.string().exactOptional(),
    CacheClusterId: z.string().exactOptional(),
    SnapshotName: z.string().exactOptional(),
    SnapshotSource: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    ShowNodeGroupConfig: z.stringbool().exactOptional(),
    Action: z.literal('DescribeSnapshots'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeSnapshotsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeSnapshots'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeUpdateActionsHandler = defineHandler({
  query: z.object({
    ServiceUpdateName: z.string().exactOptional(),
    ReplicationGroupIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema).max(20),
      )
      .exactOptional(),
    CacheClusterIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema).max(20),
      )
      .exactOptional(),
    Engine: z.string().exactOptional(),
    ServiceUpdateStatus: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ServiceUpdateStatusSchema).max(3),
      )
      .exactOptional(),
    ServiceUpdateTimeRange: z
      .object({
        StartTime: z
          .intersection(
            TStampSchema,
            z.any().meta({ description: 'The start time of the time range filter' }),
          )
          .exactOptional(),
        EndTime: z
          .intersection(
            TStampSchema,
            z.any().meta({ description: 'The end time of the time range filter' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Filters update actions from the service updates that are in available status during the time range.',
      })
      .exactOptional(),
    UpdateActionStatus: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(UpdateActionStatusSchema).max(9),
      )
      .exactOptional(),
    ShowNodeLevelUpdateStatus: z.stringbool().exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeUpdateActions'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeUpdateActionsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeUpdateActions'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeUserGroupsHandler = defineHandler({
  query: z.object({
    UserGroupId: z.string().exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeUserGroups'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeUserGroupsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeUserGroups'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeUsersHandler = defineHandler({
  query: z.object({
    Engine: z
      .string()
      .regex(/[a-zA-Z]*/)
      .exactOptional(),
    UserId: z
      .string()
      .regex(/[a-zA-Z][a-zA-Z0-9\-]*/)
      .min(1)
      .exactOptional(),
    Filters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              Name: z.intersection(
                FilterNameSchema,
                z.any().meta({ description: 'The property being filtered. For example, UserId.' }),
              ),
              Values: z.intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(FilterValueSchema).min(1),
                ),
                z
                  .any()
                  .meta({
                    description: 'The property values to filter on. For example, "user-123".',
                  }),
              ),
            })
            .meta({
              description:
                'Used to streamline results of a search based on the property being filtered.',
            }),
        ),
      )
      .exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeUsers'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeUsersHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeUsers'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDisassociateGlobalReplicationGroupHandler = defineHandler({
  query: z.object({
    GlobalReplicationGroupId: z.string(),
    ReplicationGroupId: z.string(),
    ReplicationGroupRegion: z.string(),
    Action: z.literal('DisassociateGlobalReplicationGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDisassociateGlobalReplicationGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('DisassociateGlobalReplicationGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionFailoverGlobalReplicationGroupHandler = defineHandler({
  query: z.object({
    GlobalReplicationGroupId: z.string(),
    PrimaryRegion: z.string(),
    PrimaryReplicationGroupId: z.string(),
    Action: z.literal('FailoverGlobalReplicationGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionFailoverGlobalReplicationGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('FailoverGlobalReplicationGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionIncreaseNodeGroupsInGlobalReplicationGroupHandler = defineHandler({
  query: z.object({
    GlobalReplicationGroupId: z.string(),
    NodeGroupCount: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    RegionalConfigurations: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.intersection(
            z
              .object({
                ReplicationGroupId: z.intersection(
                  StringSchema,
                  z.any().meta({ description: 'The name of the secondary cluster' }),
                ),
                ReplicationGroupRegion: z.intersection(
                  StringSchema,
                  z.any().meta({ description: 'The Amazon region where the cluster is stored' }),
                ),
                ReshardingConfiguration: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.intersection(
                        z
                          .object({
                            NodeGroupId: z
                              .intersection(
                                AllowedNodeGroupIdSchema,
                                z
                                  .any()
                                  .meta({
                                    description:
                                      'Either the ElastiCache for Redis supplied 4-digit id or a user supplied id for the node group these configuration values apply to.',
                                  }),
                              )
                              .exactOptional(),
                            PreferredAvailabilityZones: z
                              .intersection(
                                z.preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(z.intersection(StringSchema, z.any())),
                                ),
                                z
                                  .any()
                                  .meta({
                                    description:
                                      'A list of preferred availability zones for the nodes in this cluster.',
                                  }),
                              )
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'A list of <code>PreferredAvailabilityZones</code> objects that specifies the configuration of a node group in the resharded cluster.',
                          }),
                        z.any(),
                      ),
                    ),
                  ),
                  z
                    .any()
                    .meta({
                      description:
                        'A list of <code>PreferredAvailabilityZones</code> objects that specifies the configuration of a node group in the resharded cluster. ',
                    }),
                ),
              })
              .meta({ description: 'A list of the replication groups ' }),
            z.any(),
          ),
        ),
      )
      .exactOptional(),
    ApplyImmediately: z.stringbool(),
    Action: z.literal('IncreaseNodeGroupsInGlobalReplicationGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionIncreaseNodeGroupsInGlobalReplicationGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('IncreaseNodeGroupsInGlobalReplicationGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionIncreaseReplicaCountHandler = defineHandler({
  query: z.object({
    ReplicationGroupId: z.string(),
    NewReplicaCount: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    ReplicaConfiguration: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.intersection(
            z
              .object({
                NodeGroupId: z.intersection(
                  AllowedNodeGroupIdSchema,
                  z
                    .any()
                    .meta({
                      description:
                        "The 4-digit id for the node group you are configuring. For Redis (cluster mode disabled) replication groups, the node group id is always 0001. To find a Redis (cluster mode enabled)'s node group's (shard's) id, see <a href=\"https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/shard-find-id.html\">Finding a Shard's Id</a>.",
                    }),
                ),
                NewReplicaCount: z.intersection(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  ),
                  z
                    .any()
                    .meta({
                      description:
                        '<p>The number of replicas you want in this node group at the end of this operation. The maximum value for <code>NewReplicaCount</code> is 5. The minimum value depends upon the type of Redis replication group you are working with.</p> <p>The minimum number of replicas in a shard or replication group is:</p> <ul> <li> <p>Redis (cluster mode disabled)</p> <ul> <li> <p>If Multi-AZ: 1</p> </li> <li> <p>If Multi-AZ: 0</p> </li> </ul> </li> <li> <p>Redis (cluster mode enabled): 0 (though you will not be able to failover to a replica if your primary node fails)</p> </li> </ul>',
                    }),
                ),
                PreferredAvailabilityZones: z
                  .intersection(
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.intersection(StringSchema, z.any())),
                    ),
                    z
                      .any()
                      .meta({
                        description:
                          "A list of <code>PreferredAvailabilityZone</code> strings that specify which availability zones the replication group's nodes are to be in. The nummber of <code>PreferredAvailabilityZone</code> values must equal the value of <code>NewReplicaCount</code> plus 1 to account for the primary node. If this member of <code>ReplicaConfiguration</code> is omitted, ElastiCache for Redis selects the availability zone for each of the replicas.",
                      }),
                  )
                  .exactOptional(),
                PreferredOutpostArns: z
                  .intersection(
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.intersection(StringSchema, z.any())),
                    ),
                    z
                      .any()
                      .meta({
                        description: 'The outpost ARNs in which the cache cluster is created.',
                      }),
                  )
                  .exactOptional(),
              })
              .meta({
                description:
                  'Node group (shard) configuration options when adding or removing replicas. Each node group (shard) configuration has the following members: NodeGroupId, NewReplicaCount, and PreferredAvailabilityZones. ',
              }),
            z.any(),
          ),
        ),
      )
      .exactOptional(),
    ApplyImmediately: z.stringbool(),
    Action: z.literal('IncreaseReplicaCount'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionIncreaseReplicaCountHandler = defineHandler({
  query: z.object({ Action: z.literal('IncreaseReplicaCount'), Version: z.literal('2015-02-02') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionListAllowedNodeTypeModificationsHandler = defineHandler({
  query: z.object({
    CacheClusterId: z.string().exactOptional(),
    ReplicationGroupId: z.string().exactOptional(),
    Action: z.literal('ListAllowedNodeTypeModifications'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionListAllowedNodeTypeModificationsHandler = defineHandler({
  query: z.object({
    Action: z.literal('ListAllowedNodeTypeModifications'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionListTagsForResourceHandler = defineHandler({
  query: z.object({
    ResourceName: z.string(),
    Action: z.literal('ListTagsForResource'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionListTagsForResourceHandler = defineHandler({
  query: z.object({ Action: z.literal('ListTagsForResource'), Version: z.literal('2015-02-02') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionModifyCacheClusterHandler = defineHandler({
  query: z.object({
    CacheClusterId: z.string(),
    NumCacheNodes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    CacheNodeIdsToRemove: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    AZMode: z.enum(['single-az', 'cross-az']).exactOptional(),
    NewAvailabilityZones: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    CacheSecurityGroupNames: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    SecurityGroupIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    PreferredMaintenanceWindow: z.string().exactOptional(),
    NotificationTopicArn: z.string().exactOptional(),
    CacheParameterGroupName: z.string().exactOptional(),
    NotificationTopicStatus: z.string().exactOptional(),
    ApplyImmediately: z.stringbool().exactOptional(),
    EngineVersion: z.string().exactOptional(),
    AutoMinorVersionUpgrade: z.stringbool().exactOptional(),
    SnapshotRetentionLimit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    SnapshotWindow: z.string().exactOptional(),
    CacheNodeType: z.string().exactOptional(),
    AuthToken: z.string().exactOptional(),
    AuthTokenUpdateStrategy: z.enum(['SET', 'ROTATE', 'DELETE']).exactOptional(),
    LogDeliveryConfigurations: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.intersection(
            z
              .object({
                LogType: z
                  .intersection(
                    LogTypeSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'Refers to <a href="https://redis.io/commands/slowlog">slow-log</a> or engine-log..',
                      }),
                  )
                  .exactOptional(),
                DestinationType: z
                  .intersection(
                    DestinationTypeSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'Specify either <code>cloudwatch-logs</code> or <code>kinesis-firehose</code> as the destination type.',
                      }),
                  )
                  .exactOptional(),
                DestinationDetails: z
                  .intersection(
                    DestinationDetailsSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'Configuration details of either a CloudWatch Logs destination or Kinesis Data Firehose destination.',
                      }),
                  )
                  .exactOptional(),
                LogFormat: z
                  .intersection(
                    LogFormatSchema,
                    z.any().meta({ description: 'Specifies either JSON or TEXT' }),
                  )
                  .exactOptional(),
                Enabled: z
                  .intersection(
                    z.stringbool(),
                    z
                      .any()
                      .meta({
                        description:
                          'Specify if log delivery is enabled. Default <code>true</code>.',
                      }),
                  )
                  .exactOptional(),
              })
              .meta({ description: 'Specifies the destination, format and type of the logs. ' }),
            z.any(),
          ),
        ),
      )
      .exactOptional(),
    IpDiscovery: z.enum(['ipv4', 'ipv6']).exactOptional(),
    Action: z.literal('ModifyCacheCluster'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionModifyCacheClusterHandler = defineHandler({
  query: z.object({ Action: z.literal('ModifyCacheCluster'), Version: z.literal('2015-02-02') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionModifyCacheParameterGroupHandler = defineHandler({
  query: z.object({
    CacheParameterGroupName: z.string(),
    ParameterNameValues: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.intersection(ParameterNameValueSchema, z.any())),
    ),
    Action: z.literal('ModifyCacheParameterGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionModifyCacheParameterGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('ModifyCacheParameterGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionModifyCacheSubnetGroupHandler = defineHandler({
  query: z.object({
    CacheSubnetGroupName: z.string(),
    CacheSubnetGroupDescription: z.string().exactOptional(),
    SubnetIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('ModifyCacheSubnetGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionModifyCacheSubnetGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('ModifyCacheSubnetGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionModifyGlobalReplicationGroupHandler = defineHandler({
  query: z.object({
    GlobalReplicationGroupId: z.string(),
    ApplyImmediately: z.stringbool(),
    CacheNodeType: z.string().exactOptional(),
    EngineVersion: z.string().exactOptional(),
    CacheParameterGroupName: z.string().exactOptional(),
    GlobalReplicationGroupDescription: z.string().exactOptional(),
    AutomaticFailoverEnabled: z.stringbool().exactOptional(),
    Action: z.literal('ModifyGlobalReplicationGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionModifyGlobalReplicationGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('ModifyGlobalReplicationGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionModifyReplicationGroupHandler = defineHandler({
  query: z.object({
    ReplicationGroupId: z.string(),
    ReplicationGroupDescription: z.string().exactOptional(),
    PrimaryClusterId: z.string().exactOptional(),
    SnapshottingClusterId: z.string().exactOptional(),
    AutomaticFailoverEnabled: z.stringbool().exactOptional(),
    MultiAZEnabled: z.stringbool().exactOptional(),
    NodeGroupId: z.string().exactOptional(),
    CacheSecurityGroupNames: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    SecurityGroupIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    PreferredMaintenanceWindow: z.string().exactOptional(),
    NotificationTopicArn: z.string().exactOptional(),
    CacheParameterGroupName: z.string().exactOptional(),
    NotificationTopicStatus: z.string().exactOptional(),
    ApplyImmediately: z.stringbool().exactOptional(),
    EngineVersion: z.string().exactOptional(),
    AutoMinorVersionUpgrade: z.stringbool().exactOptional(),
    SnapshotRetentionLimit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    SnapshotWindow: z.string().exactOptional(),
    CacheNodeType: z.string().exactOptional(),
    AuthToken: z.string().exactOptional(),
    AuthTokenUpdateStrategy: z.enum(['SET', 'ROTATE', 'DELETE']).exactOptional(),
    UserGroupIdsToAdd: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(UserGroupIdSchema),
      )
      .exactOptional(),
    UserGroupIdsToRemove: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(UserGroupIdSchema),
      )
      .exactOptional(),
    RemoveUserGroups: z.stringbool().exactOptional(),
    LogDeliveryConfigurations: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.intersection(
            z
              .object({
                LogType: z
                  .intersection(
                    LogTypeSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'Refers to <a href="https://redis.io/commands/slowlog">slow-log</a> or engine-log..',
                      }),
                  )
                  .exactOptional(),
                DestinationType: z
                  .intersection(
                    DestinationTypeSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'Specify either <code>cloudwatch-logs</code> or <code>kinesis-firehose</code> as the destination type.',
                      }),
                  )
                  .exactOptional(),
                DestinationDetails: z
                  .intersection(
                    DestinationDetailsSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'Configuration details of either a CloudWatch Logs destination or Kinesis Data Firehose destination.',
                      }),
                  )
                  .exactOptional(),
                LogFormat: z
                  .intersection(
                    LogFormatSchema,
                    z.any().meta({ description: 'Specifies either JSON or TEXT' }),
                  )
                  .exactOptional(),
                Enabled: z
                  .intersection(
                    z.stringbool(),
                    z
                      .any()
                      .meta({
                        description:
                          'Specify if log delivery is enabled. Default <code>true</code>.',
                      }),
                  )
                  .exactOptional(),
              })
              .meta({ description: 'Specifies the destination, format and type of the logs. ' }),
            z.any(),
          ),
        ),
      )
      .exactOptional(),
    IpDiscovery: z.enum(['ipv4', 'ipv6']).exactOptional(),
    TransitEncryptionEnabled: z.stringbool().exactOptional(),
    TransitEncryptionMode: z.enum(['preferred', 'required']).exactOptional(),
    ClusterMode: z.enum(['enabled', 'disabled', 'compatible']).exactOptional(),
    Action: z.literal('ModifyReplicationGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionModifyReplicationGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('ModifyReplicationGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionModifyReplicationGroupShardConfigurationHandler = defineHandler({
  query: z.object({
    ReplicationGroupId: z.string(),
    NodeGroupCount: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    ApplyImmediately: z.stringbool(),
    ReshardingConfiguration: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.intersection(
            z
              .object({
                NodeGroupId: z
                  .intersection(
                    AllowedNodeGroupIdSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'Either the ElastiCache for Redis supplied 4-digit id or a user supplied id for the node group these configuration values apply to.',
                      }),
                  )
                  .exactOptional(),
                PreferredAvailabilityZones: z
                  .intersection(
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.intersection(StringSchema, z.any())),
                    ),
                    z
                      .any()
                      .meta({
                        description:
                          'A list of preferred availability zones for the nodes in this cluster.',
                      }),
                  )
                  .exactOptional(),
              })
              .meta({
                description:
                  'A list of <code>PreferredAvailabilityZones</code> objects that specifies the configuration of a node group in the resharded cluster.',
              }),
            z.any(),
          ),
        ),
      )
      .exactOptional(),
    NodeGroupsToRemove: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(AllowedNodeGroupIdSchema, z.any())),
      )
      .exactOptional(),
    NodeGroupsToRetain: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(AllowedNodeGroupIdSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('ModifyReplicationGroupShardConfiguration'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionModifyReplicationGroupShardConfigurationHandler = defineHandler({
  query: z.object({
    Action: z.literal('ModifyReplicationGroupShardConfiguration'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionModifyUserHandler = defineHandler({
  query: z.object({
    UserId: z
      .string()
      .regex(/[a-zA-Z][a-zA-Z0-9\-]*/)
      .min(1),
    AccessString: z
      .string()
      .regex(/.*\S.*/)
      .exactOptional(),
    AppendAccessString: z
      .string()
      .regex(/.*\S.*/)
      .exactOptional(),
    Passwords: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema).min(1),
      )
      .exactOptional(),
    NoPasswordRequired: z.stringbool().exactOptional(),
    AuthenticationMode: z
      .object({
        Type: z
          .intersection(
            InputAuthenticationTypeSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies the authentication type. Possible options are IAM authentication, password and no password.',
              }),
          )
          .exactOptional(),
        Passwords: z
          .intersection(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(StringSchema).min(1),
            ),
            z
              .any()
              .meta({
                description:
                  'Specifies the passwords to use for authentication if <code>Type</code> is set to <code>password</code>.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Specifies the authentication mode to use.' })
      .exactOptional(),
    Action: z.literal('ModifyUser'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionModifyUserHandler = defineHandler({
  query: z.object({ Action: z.literal('ModifyUser'), Version: z.literal('2015-02-02') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionModifyUserGroupHandler = defineHandler({
  query: z.object({
    UserGroupId: z.string(),
    UserIdsToAdd: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(UserIdSchema).min(1),
      )
      .exactOptional(),
    UserIdsToRemove: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(UserIdSchema).min(1),
      )
      .exactOptional(),
    Action: z.literal('ModifyUserGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionModifyUserGroupHandler = defineHandler({
  query: z.object({ Action: z.literal('ModifyUserGroup'), Version: z.literal('2015-02-02') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionPurchaseReservedCacheNodesOfferingHandler = defineHandler({
  query: z.object({
    ReservedCacheNodesOfferingId: z.string(),
    ReservedCacheNodeId: z.string().exactOptional(),
    CacheNodeCount: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(TagSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('PurchaseReservedCacheNodesOffering'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionPurchaseReservedCacheNodesOfferingHandler = defineHandler({
  query: z.object({
    Action: z.literal('PurchaseReservedCacheNodesOffering'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionRebalanceSlotsInGlobalReplicationGroupHandler = defineHandler({
  query: z.object({
    GlobalReplicationGroupId: z.string(),
    ApplyImmediately: z.stringbool(),
    Action: z.literal('RebalanceSlotsInGlobalReplicationGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionRebalanceSlotsInGlobalReplicationGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('RebalanceSlotsInGlobalReplicationGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionRebootCacheClusterHandler = defineHandler({
  query: z.object({
    CacheClusterId: z.string(),
    CacheNodeIdsToReboot: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.intersection(StringSchema, z.any())),
    ),
    Action: z.literal('RebootCacheCluster'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionRebootCacheClusterHandler = defineHandler({
  query: z.object({ Action: z.literal('RebootCacheCluster'), Version: z.literal('2015-02-02') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionRemoveTagsFromResourceHandler = defineHandler({
  query: z.object({
    ResourceName: z.string(),
    TagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(StringSchema),
    ),
    Action: z.literal('RemoveTagsFromResource'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionRemoveTagsFromResourceHandler = defineHandler({
  query: z.object({
    Action: z.literal('RemoveTagsFromResource'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionResetCacheParameterGroupHandler = defineHandler({
  query: z.object({
    CacheParameterGroupName: z.string(),
    ResetAllParameters: z.stringbool().exactOptional(),
    ParameterNameValues: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(ParameterNameValueSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('ResetCacheParameterGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionResetCacheParameterGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('ResetCacheParameterGroup'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionRevokeCacheSecurityGroupIngressHandler = defineHandler({
  query: z.object({
    CacheSecurityGroupName: z.string(),
    EC2SecurityGroupName: z.string(),
    EC2SecurityGroupOwnerId: z.string(),
    Action: z.literal('RevokeCacheSecurityGroupIngress'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionRevokeCacheSecurityGroupIngressHandler = defineHandler({
  query: z.object({
    Action: z.literal('RevokeCacheSecurityGroupIngress'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionStartMigrationHandler = defineHandler({
  query: z.object({
    ReplicationGroupId: z.string(),
    CustomerNodeEndpointList: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(
        z
          .object({
            Address: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The address of the node endpoint' }),
              )
              .exactOptional(),
            Port: z
              .intersection(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.any().meta({ description: 'The port of the node endpoint' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The endpoint from which data should be migrated.' }),
      ),
    ),
    Action: z.literal('StartMigration'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionStartMigrationHandler = defineHandler({
  query: z.object({ Action: z.literal('StartMigration'), Version: z.literal('2015-02-02') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionTestFailoverHandler = defineHandler({
  query: z.object({
    ReplicationGroupId: z.string(),
    NodeGroupId: z.string().regex(/\d+/).min(1).max(4),
    Action: z.literal('TestFailover'),
    Version: z.literal('2015-02-02'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionTestFailoverHandler = defineHandler({
  query: z.object({ Action: z.literal('TestFailover'), Version: z.literal('2015-02-02') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

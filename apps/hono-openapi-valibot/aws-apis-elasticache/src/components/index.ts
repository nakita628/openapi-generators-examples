import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'String' }))

export type String = v.InferOutput<typeof StringSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Key: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The key for the tag. May not be null.')),
        ]),
        Value: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description("The tag's value. May be null.")),
        ]),
      }),
    ),
    v.description(
      'A tag that can be added to an ElastiCache cluster or replication group. Tags are composed of a Key/Value pair. You can use tags to categorize and track all your ElastiCache resources, with the exception of global replication group. When you add or remove tags on replication groups, those actions will be replicated to all nodes in the replication group. A tag with a null Value is permitted.',
    ),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(
  v.array(v.intersect([TagSchema, v.any()])),
  v.metadata({ ref: 'TagList' }),
)

export type TagList = v.InferOutput<typeof TagListSchema>

export const TagListMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TagList: v.intersect([
          TagListSchema,
          v.pipe(v.any(), v.description('A list of tags as key-value pairs.')),
        ]),
      }),
    ),
    v.description(
      'Represents the output from the <code>AddTagsToResource</code>, <code>ListTagsForResource</code>, and <code>RemoveTagsFromResource</code> operations.',
    ),
  ),
  v.metadata({ ref: 'TagListMessage' }),
)

export type TagListMessage = v.InferOutput<typeof TagListMessageSchema>

export const CacheClusterNotFoundFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CacheClusterNotFoundFault' }),
)

export type CacheClusterNotFoundFault = v.InferOutput<typeof CacheClusterNotFoundFaultSchema>

export const CacheParameterGroupNotFoundFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CacheParameterGroupNotFoundFault' }),
)

export type CacheParameterGroupNotFoundFault = v.InferOutput<
  typeof CacheParameterGroupNotFoundFaultSchema
>

export const CacheSecurityGroupNotFoundFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CacheSecurityGroupNotFoundFault' }),
)

export type CacheSecurityGroupNotFoundFault = v.InferOutput<
  typeof CacheSecurityGroupNotFoundFaultSchema
>

export const CacheSubnetGroupNotFoundFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CacheSubnetGroupNotFoundFault' }),
)

export type CacheSubnetGroupNotFoundFault = v.InferOutput<
  typeof CacheSubnetGroupNotFoundFaultSchema
>

export const InvalidReplicationGroupStateFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidReplicationGroupStateFault' }),
)

export type InvalidReplicationGroupStateFault = v.InferOutput<
  typeof InvalidReplicationGroupStateFaultSchema
>

export const ReplicationGroupNotFoundFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ReplicationGroupNotFoundFault' }),
)

export type ReplicationGroupNotFoundFault = v.InferOutput<
  typeof ReplicationGroupNotFoundFaultSchema
>

export const ReservedCacheNodeNotFoundFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ReservedCacheNodeNotFoundFault' }),
)

export type ReservedCacheNodeNotFoundFault = v.InferOutput<
  typeof ReservedCacheNodeNotFoundFaultSchema
>

export const SnapshotNotFoundFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'SnapshotNotFoundFault' }),
)

export type SnapshotNotFoundFault = v.InferOutput<typeof SnapshotNotFoundFaultSchema>

export const UserNotFoundFaultSchema = v.pipe(v.any(), v.metadata({ ref: 'UserNotFoundFault' }))

export type UserNotFoundFault = v.InferOutput<typeof UserNotFoundFaultSchema>

export const UserGroupNotFoundFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UserGroupNotFoundFault' }),
)

export type UserGroupNotFoundFault = v.InferOutput<typeof UserGroupNotFoundFaultSchema>

export const TagQuotaPerResourceExceededSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TagQuotaPerResourceExceeded' }),
)

export type TagQuotaPerResourceExceeded = v.InferOutput<typeof TagQuotaPerResourceExceededSchema>

export const InvalidARNFaultSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidARNFault' }))

export type InvalidARNFault = v.InferOutput<typeof InvalidARNFaultSchema>

export const EC2SecurityGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Status: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The status of the Amazon EC2 security group.')),
        ]),
        EC2SecurityGroupName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the Amazon EC2 security group.')),
        ]),
        EC2SecurityGroupOwnerId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon account ID of the Amazon EC2 security group owner.'),
          ),
        ]),
      }),
    ),
    v.description('Provides ownership and status information for an Amazon EC2 security group.'),
  ),
  v.metadata({ ref: 'EC2SecurityGroup' }),
)

export type EC2SecurityGroup = v.InferOutput<typeof EC2SecurityGroupSchema>

export const EC2SecurityGroupListSchema = v.pipe(
  v.array(v.intersect([EC2SecurityGroupSchema, v.any()])),
  v.metadata({ ref: 'EC2SecurityGroupList' }),
)

export type EC2SecurityGroupList = v.InferOutput<typeof EC2SecurityGroupListSchema>

export const CacheSecurityGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OwnerId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon account ID of the cache security group owner.'),
          ),
        ]),
        CacheSecurityGroupName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the cache security group.')),
        ]),
        Description: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The description of the cache security group.')),
        ]),
        EC2SecurityGroups: v.intersect([
          EC2SecurityGroupListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of Amazon EC2 security groups that are associated with this cache security group.',
            ),
          ),
        ]),
        ARN: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ARN of the cache security group,')),
        ]),
      }),
    ),
    v.description(
      '<p>Represents the output of one of the following operations:</p> <ul> <li> <p> <code>AuthorizeCacheSecurityGroupIngress</code> </p> </li> <li> <p> <code>CreateCacheSecurityGroup</code> </p> </li> <li> <p> <code>RevokeCacheSecurityGroupIngress</code> </p> </li> </ul>',
    ),
  ),
  v.metadata({ ref: 'CacheSecurityGroup' }),
)

export type CacheSecurityGroup = v.InferOutput<typeof CacheSecurityGroupSchema>

export const AuthorizeCacheSecurityGroupIngressResultSchema = v.pipe(
  v.partial(v.object({ CacheSecurityGroup: CacheSecurityGroupSchema })),
  v.metadata({ ref: 'AuthorizeCacheSecurityGroupIngressResult' }),
)

export type AuthorizeCacheSecurityGroupIngressResult = v.InferOutput<
  typeof AuthorizeCacheSecurityGroupIngressResultSchema
>

export const InvalidCacheSecurityGroupStateFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidCacheSecurityGroupStateFault' }),
)

export type InvalidCacheSecurityGroupStateFault = v.InferOutput<
  typeof InvalidCacheSecurityGroupStateFaultSchema
>

export const AuthorizationAlreadyExistsFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AuthorizationAlreadyExistsFault' }),
)

export type AuthorizationAlreadyExistsFault = v.InferOutput<
  typeof AuthorizationAlreadyExistsFaultSchema
>

export const InvalidParameterValueExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidParameterValueException' }),
)

export type InvalidParameterValueException = v.InferOutput<
  typeof InvalidParameterValueExceptionSchema
>

export const InvalidParameterCombinationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidParameterCombinationException' }),
)

export type InvalidParameterCombinationException = v.InferOutput<
  typeof InvalidParameterCombinationExceptionSchema
>

export const UpdateActionStatusSchema = v.pipe(
  v.picklist([
    'not-applied',
    'waiting-to-start',
    'in-progress',
    'stopping',
    'stopped',
    'complete',
    'scheduling',
    'scheduled',
    'not-applicable',
  ]),
  v.metadata({ ref: 'UpdateActionStatus' }),
)

export type UpdateActionStatus = v.InferOutput<typeof UpdateActionStatusSchema>

export const ProcessedUpdateActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ReplicationGroupId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ID of the replication group')),
        ]),
        CacheClusterId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ID of the cache cluster')),
        ]),
        ServiceUpdateName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The unique ID of the service update')),
        ]),
        UpdateActionStatus: v.intersect([
          UpdateActionStatusSchema,
          v.pipe(v.any(), v.description('The status of the update action on the Redis cluster')),
        ]),
      }),
    ),
    v.description('Update action that has been processed for the corresponding apply/stop request'),
  ),
  v.metadata({ ref: 'ProcessedUpdateAction' }),
)

export type ProcessedUpdateAction = v.InferOutput<typeof ProcessedUpdateActionSchema>

export const ProcessedUpdateActionListSchema = v.pipe(
  v.array(v.intersect([ProcessedUpdateActionSchema, v.any()])),
  v.metadata({ ref: 'ProcessedUpdateActionList' }),
)

export type ProcessedUpdateActionList = v.InferOutput<typeof ProcessedUpdateActionListSchema>

export const UnprocessedUpdateActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ReplicationGroupId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The replication group ID')),
        ]),
        CacheClusterId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ID of the cache cluster')),
        ]),
        ServiceUpdateName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The unique ID of the service update')),
        ]),
        ErrorType: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The error type for requests that are not processed')),
        ]),
        ErrorMessage: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The error message that describes the reason the request was not processed',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Update action that has failed to be processed for the corresponding apply/stop request',
    ),
  ),
  v.metadata({ ref: 'UnprocessedUpdateAction' }),
)

export type UnprocessedUpdateAction = v.InferOutput<typeof UnprocessedUpdateActionSchema>

export const UnprocessedUpdateActionListSchema = v.pipe(
  v.array(v.intersect([UnprocessedUpdateActionSchema, v.any()])),
  v.metadata({ ref: 'UnprocessedUpdateActionList' }),
)

export type UnprocessedUpdateActionList = v.InferOutput<typeof UnprocessedUpdateActionListSchema>

export const UpdateActionResultsMessageSchema = v.pipe(
  v.partial(
    v.object({
      ProcessedUpdateActions: v.intersect([
        ProcessedUpdateActionListSchema,
        v.pipe(v.any(), v.description('Update actions that have been processed successfully')),
      ]),
      UnprocessedUpdateActions: v.intersect([
        UnprocessedUpdateActionListSchema,
        v.pipe(v.any(), v.description("Update actions that haven't been processed successfully")),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateActionResultsMessage' }),
)

export type UpdateActionResultsMessage = v.InferOutput<typeof UpdateActionResultsMessageSchema>

export const ServiceUpdateNotFoundFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceUpdateNotFoundFault' }),
)

export type ServiceUpdateNotFoundFault = v.InferOutput<typeof ServiceUpdateNotFoundFaultSchema>

export const GlobalReplicationGroupInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        GlobalReplicationGroupId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the Global datastore')),
        ]),
        GlobalReplicationGroupMemberRole: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The role of the replication group in a Global datastore. Can be primary or secondary.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The name of the Global datastore and role of this replication group in the Global datastore.',
    ),
  ),
  v.metadata({ ref: 'GlobalReplicationGroupInfo' }),
)

export type GlobalReplicationGroupInfo = v.InferOutput<typeof GlobalReplicationGroupInfoSchema>

export const PendingAutomaticFailoverStatusSchema = v.pipe(
  v.picklist(['enabled', 'disabled']),
  v.metadata({ ref: 'PendingAutomaticFailoverStatus' }),
)

export type PendingAutomaticFailoverStatus = v.InferOutput<
  typeof PendingAutomaticFailoverStatusSchema
>

export const DoubleSchema = v.pipe(v.number(), v.metadata({ ref: 'Double' }))

export type Double = v.InferOutput<typeof DoubleSchema>

export const SlotMigrationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ProgressPercentage: v.intersect([
          DoubleSchema,
          v.pipe(v.any(), v.description('The percentage of the slot migration that is complete.')),
        ]),
      }),
    ),
    v.description('Represents the progress of an online resharding operation.'),
  ),
  v.metadata({ ref: 'SlotMigration' }),
)

export type SlotMigration = v.InferOutput<typeof SlotMigrationSchema>

export const ReshardingStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SlotMigration: v.intersect([
          SlotMigrationSchema,
          v.pipe(
            v.any(),
            v.description('Represents the progress of an online resharding operation.'),
          ),
        ]),
      }),
    ),
    v.description('The status of an online resharding operation.'),
  ),
  v.metadata({ ref: 'ReshardingStatus' }),
)

export type ReshardingStatus = v.InferOutput<typeof ReshardingStatusSchema>

export const AuthTokenUpdateStatusSchema = v.pipe(
  v.picklist(['SETTING', 'ROTATING']),
  v.metadata({ ref: 'AuthTokenUpdateStatus' }),
)

export type AuthTokenUpdateStatus = v.InferOutput<typeof AuthTokenUpdateStatusSchema>

export const UserGroupIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z0-9\-]*/), v.minCodePoints(1)),
  v.metadata({ ref: 'UserGroupId' }),
)

export type UserGroupId = v.InferOutput<typeof UserGroupIdSchema>

export const UserGroupIdListSchema = v.pipe(
  v.array(UserGroupIdSchema),
  v.metadata({ ref: 'UserGroupIdList' }),
)

export type UserGroupIdList = v.InferOutput<typeof UserGroupIdListSchema>

export const UserGroupsUpdateStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        UserGroupIdsToAdd: v.intersect([
          UserGroupIdListSchema,
          v.pipe(v.any(), v.description('The ID of the user group to add.')),
        ]),
        UserGroupIdsToRemove: v.intersect([
          UserGroupIdListSchema,
          v.pipe(v.any(), v.description('The ID of the user group to remove.')),
        ]),
      }),
    ),
    v.description('The status of the user group update.'),
  ),
  v.metadata({ ref: 'UserGroupsUpdateStatus' }),
)

export type UserGroupsUpdateStatus = v.InferOutput<typeof UserGroupsUpdateStatusSchema>

export const LogTypeSchema = v.pipe(
  v.picklist(['slow-log', 'engine-log']),
  v.metadata({ ref: 'LogType' }),
)

export type LogType = v.InferOutput<typeof LogTypeSchema>

export const DestinationTypeSchema = v.pipe(
  v.picklist(['cloudwatch-logs', 'kinesis-firehose']),
  v.metadata({ ref: 'DestinationType' }),
)

export type DestinationType = v.InferOutput<typeof DestinationTypeSchema>

export const CloudWatchLogsDestinationDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LogGroup: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the CloudWatch Logs log group.')),
        ]),
      }),
    ),
    v.description('The configuration details of the CloudWatch Logs destination.'),
  ),
  v.metadata({ ref: 'CloudWatchLogsDestinationDetails' }),
)

export type CloudWatchLogsDestinationDetails = v.InferOutput<
  typeof CloudWatchLogsDestinationDetailsSchema
>

export const KinesisFirehoseDestinationDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DeliveryStream: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the Kinesis Data Firehose delivery stream.')),
        ]),
      }),
    ),
    v.description('The configuration details of the Kinesis Data Firehose destination.'),
  ),
  v.metadata({ ref: 'KinesisFirehoseDestinationDetails' }),
)

export type KinesisFirehoseDestinationDetails = v.InferOutput<
  typeof KinesisFirehoseDestinationDetailsSchema
>

export const DestinationDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CloudWatchLogsDetails: v.intersect([
          CloudWatchLogsDestinationDetailsSchema,
          v.pipe(
            v.any(),
            v.description('The configuration details of the CloudWatch Logs destination.'),
          ),
        ]),
        KinesisFirehoseDetails: v.intersect([
          KinesisFirehoseDestinationDetailsSchema,
          v.pipe(
            v.any(),
            v.description('The configuration details of the Kinesis Data Firehose destination.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Configuration details of either a CloudWatch Logs destination or Kinesis Data Firehose destination.',
    ),
  ),
  v.metadata({ ref: 'DestinationDetails' }),
)

export type DestinationDetails = v.InferOutput<typeof DestinationDetailsSchema>

export const LogFormatSchema = v.pipe(
  v.picklist(['text', 'json']),
  v.metadata({ ref: 'LogFormat' }),
)

export type LogFormat = v.InferOutput<typeof LogFormatSchema>

export const PendingLogDeliveryConfigurationSchema = v.pipe(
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
              'Returns the destination type, either CloudWatch Logs or Kinesis Data Firehose.',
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
          v.pipe(v.any(), v.description('Returns the log format, either JSON or TEXT')),
        ]),
      }),
    ),
    v.description('The log delivery configurations being modified '),
  ),
  v.metadata({ ref: 'PendingLogDeliveryConfiguration' }),
)

export type PendingLogDeliveryConfiguration = v.InferOutput<
  typeof PendingLogDeliveryConfigurationSchema
>

export const PendingLogDeliveryConfigurationListSchema = v.pipe(
  v.array(PendingLogDeliveryConfigurationSchema),
  v.metadata({ ref: 'PendingLogDeliveryConfigurationList' }),
)

export type PendingLogDeliveryConfigurationList = v.InferOutput<
  typeof PendingLogDeliveryConfigurationListSchema
>

export const BooleanOptionalSchema = v.pipe(v.boolean(), v.metadata({ ref: 'BooleanOptional' }))

export type BooleanOptional = v.InferOutput<typeof BooleanOptionalSchema>

export const TransitEncryptionModeSchema = v.pipe(
  v.picklist(['preferred', 'required']),
  v.metadata({ ref: 'TransitEncryptionMode' }),
)

export type TransitEncryptionMode = v.InferOutput<typeof TransitEncryptionModeSchema>

export const ClusterModeSchema = v.pipe(
  v.picklist(['enabled', 'disabled', 'compatible']),
  v.metadata({ ref: 'ClusterMode' }),
)

export type ClusterMode = v.InferOutput<typeof ClusterModeSchema>

export const ReplicationGroupPendingModifiedValuesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PrimaryClusterId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The primary cluster ID that is applied immediately (if <code>--apply-immediately</code> was specified), or during the next maintenance window.',
            ),
          ),
        ]),
        AutomaticFailoverStatus: v.intersect([
          PendingAutomaticFailoverStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates the status of automatic failover for this Redis replication group.',
            ),
          ),
        ]),
        Resharding: v.intersect([
          ReshardingStatusSchema,
          v.pipe(v.any(), v.description('The status of an online resharding operation.')),
        ]),
        AuthTokenStatus: v.intersect([
          AuthTokenUpdateStatusSchema,
          v.pipe(v.any(), v.description('The auth token status')),
        ]),
        UserGroups: v.intersect([
          UserGroupsUpdateStatusSchema,
          v.pipe(v.any(), v.description('The user group being modified.')),
        ]),
        LogDeliveryConfigurations: v.intersect([
          PendingLogDeliveryConfigurationListSchema,
          v.pipe(v.any(), v.description('The log delivery configurations being modified ')),
        ]),
        TransitEncryptionEnabled: v.intersect([
          BooleanOptionalSchema,
          v.pipe(
            v.any(),
            v.description('A flag that enables in-transit encryption when set to true.'),
          ),
        ]),
        TransitEncryptionMode: v.intersect([
          TransitEncryptionModeSchema,
          v.pipe(
            v.any(),
            v.description(
              'A setting that allows you to migrate your clients to use in-transit encryption, with no downtime.',
            ),
          ),
        ]),
        ClusterMode: v.intersect([
          ClusterModeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Enabled or Disabled. To modify cluster mode from Disabled to Enabled, you must first set the cluster mode to Compatible. Compatible mode allows your Redis clients to connect using both cluster mode enabled and cluster mode disabled. After you migrate all Redis clients to use cluster mode enabled, you can then complete cluster mode configuration and set the cluster mode to Enabled.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The settings to be applied to the Redis replication group, either immediately or during the next maintenance window.',
    ),
  ),
  v.metadata({ ref: 'ReplicationGroupPendingModifiedValues' }),
)

export type ReplicationGroupPendingModifiedValues = v.InferOutput<
  typeof ReplicationGroupPendingModifiedValuesSchema
>

export const ClusterIdListSchema = v.pipe(
  v.array(v.intersect([StringSchema, v.any()])),
  v.metadata({ ref: 'ClusterIdList' }),
)

export type ClusterIdList = v.InferOutput<typeof ClusterIdListSchema>

export const IntegerSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Integer' }))

export type Integer = v.InferOutput<typeof IntegerSchema>

export const EndpointSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Address: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The DNS hostname of the cache node.')),
        ]),
        Port: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The port number that the cache engine is listening on.')),
        ]),
      }),
    ),
    v.description(
      'Represents the information required for client programs to connect to a cache node.',
    ),
  ),
  v.metadata({ ref: 'Endpoint' }),
)

export type Endpoint = v.InferOutput<typeof EndpointSchema>

export const NodeGroupMemberSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CacheClusterId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ID of the cluster to which the node belongs.')),
        ]),
        CacheNodeId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the node within its cluster. A node ID is a numeric identifier (0001, 0002, etc.).',
            ),
          ),
        ]),
        ReadEndpoint: v.intersect([
          EndpointSchema,
          v.pipe(
            v.any(),
            v.description(
              'The information required for client programs to connect to a node for read operations. The read endpoint is only applicable on Redis (cluster mode disabled) clusters.',
            ),
          ),
        ]),
        PreferredAvailabilityZone: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The name of the Availability Zone in which the node is located.'),
          ),
        ]),
        PreferredOutpostArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The outpost ARN of the node group member.')),
        ]),
        CurrentRole: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The role that is currently assigned to the node - <code>primary</code> or <code>replica</code>. This member is only applicable for Redis (cluster mode disabled) replication groups.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents a single node within a node group (shard).'),
  ),
  v.metadata({ ref: 'NodeGroupMember' }),
)

export type NodeGroupMember = v.InferOutput<typeof NodeGroupMemberSchema>

export const NodeGroupMemberListSchema = v.pipe(
  v.array(v.intersect([NodeGroupMemberSchema, v.any()])),
  v.metadata({ ref: 'NodeGroupMemberList' }),
)

export type NodeGroupMemberList = v.InferOutput<typeof NodeGroupMemberListSchema>

export const NodeGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        NodeGroupId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier for the node group (shard). A Redis (cluster mode disabled) replication group contains only 1 node group; therefore, the node group ID is 0001. A Redis (cluster mode enabled) replication group contains 1 to 90 node groups numbered 0001 to 0090. Optionally, the user can provide the id for a node group. ',
            ),
          ),
        ]),
        Status: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The current state of this replication group - <code>creating</code>, <code>available</code>, <code>modifying</code>, <code>deleting</code>.',
            ),
          ),
        ]),
        PrimaryEndpoint: v.intersect([
          EndpointSchema,
          v.pipe(
            v.any(),
            v.description('The endpoint of the primary node in this node group (shard).'),
          ),
        ]),
        ReaderEndpoint: v.intersect([
          EndpointSchema,
          v.pipe(
            v.any(),
            v.description('The endpoint of the replica nodes in this node group (shard).'),
          ),
        ]),
        Slots: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The keyspace for this node group (shard).')),
        ]),
        NodeGroupMembers: v.intersect([
          NodeGroupMemberListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list containing information about individual nodes within the node group (shard).',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Represents a collection of cache nodes in a replication group. One node in the node group is the read/write primary node. All the other nodes are read-only Replica nodes.',
    ),
  ),
  v.metadata({ ref: 'NodeGroup' }),
)

export type NodeGroup = v.InferOutput<typeof NodeGroupSchema>

export const NodeGroupListSchema = v.pipe(
  v.array(v.intersect([NodeGroupSchema, v.any()])),
  v.metadata({ ref: 'NodeGroupList' }),
)

export type NodeGroupList = v.InferOutput<typeof NodeGroupListSchema>

export const AutomaticFailoverStatusSchema = v.pipe(
  v.picklist(['enabled', 'disabled', 'enabling', 'disabling']),
  v.metadata({ ref: 'AutomaticFailoverStatus' }),
)

export type AutomaticFailoverStatus = v.InferOutput<typeof AutomaticFailoverStatusSchema>

export const MultiAZStatusSchema = v.pipe(
  v.picklist(['enabled', 'disabled']),
  v.metadata({ ref: 'MultiAZStatus' }),
)

export type MultiAZStatus = v.InferOutput<typeof MultiAZStatusSchema>

export const IntegerOptionalSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'IntegerOptional' }),
)

export type IntegerOptional = v.InferOutput<typeof IntegerOptionalSchema>

export const TStampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'TStamp' }),
)

export type TStamp = v.InferOutput<typeof TStampSchema>

export const ReplicationGroupOutpostArnListSchema = v.pipe(
  v.array(v.intersect([StringSchema, v.any()])),
  v.metadata({ ref: 'ReplicationGroupOutpostArnList' }),
)

export type ReplicationGroupOutpostArnList = v.InferOutput<
  typeof ReplicationGroupOutpostArnListSchema
>

export const LogDeliveryConfigurationStatusSchema = v.pipe(
  v.picklist(['active', 'enabling', 'modifying', 'disabling', 'error']),
  v.metadata({ ref: 'LogDeliveryConfigurationStatus' }),
)

export type LogDeliveryConfigurationStatus = v.InferOutput<
  typeof LogDeliveryConfigurationStatusSchema
>

export const LogDeliveryConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LogType: v.intersect([
          LogTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Refers to <a href="https://redis.io/commands/slowlog">slow-log</a> or engine-log.',
            ),
          ),
        ]),
        DestinationType: v.intersect([
          DestinationTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Returns the destination type, either <code>cloudwatch-logs</code> or <code>kinesis-firehose</code>.',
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
          v.pipe(v.any(), v.description('Returns the log format, either JSON or TEXT.')),
        ]),
        Status: v.intersect([
          LogDeliveryConfigurationStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'Returns the log delivery configuration status. Values are one of <code>enabling</code> | <code>disabling</code> | <code>modifying</code> | <code>active</code> | <code>error</code> ',
            ),
          ),
        ]),
        Message: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('Returns an error message for the log delivery configuration.'),
          ),
        ]),
      }),
    ),
    v.description('Returns the destination, format and type of the logs. '),
  ),
  v.metadata({ ref: 'LogDeliveryConfiguration' }),
)

export type LogDeliveryConfiguration = v.InferOutput<typeof LogDeliveryConfigurationSchema>

export const LogDeliveryConfigurationListSchema = v.pipe(
  v.array(v.intersect([LogDeliveryConfigurationSchema, v.any()])),
  v.metadata({ ref: 'LogDeliveryConfigurationList' }),
)

export type LogDeliveryConfigurationList = v.InferOutput<typeof LogDeliveryConfigurationListSchema>

export const DataTieringStatusSchema = v.pipe(
  v.picklist(['enabled', 'disabled']),
  v.metadata({ ref: 'DataTieringStatus' }),
)

export type DataTieringStatus = v.InferOutput<typeof DataTieringStatusSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const NetworkTypeSchema = v.pipe(
  v.picklist(['ipv4', 'ipv6', 'dual_stack']),
  v.metadata({ ref: 'NetworkType' }),
)

export type NetworkType = v.InferOutput<typeof NetworkTypeSchema>

export const IpDiscoverySchema = v.pipe(
  v.picklist(['ipv4', 'ipv6']),
  v.metadata({ ref: 'IpDiscovery' }),
)

export type IpDiscovery = v.InferOutput<typeof IpDiscoverySchema>

export const ReplicationGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ReplicationGroupId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The identifier for the replication group.')),
        ]),
        Description: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The user supplied description of the replication group.')),
        ]),
        GlobalReplicationGroupInfo: v.intersect([
          GlobalReplicationGroupInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the Global datastore and role of this replication group in the Global datastore.',
            ),
          ),
        ]),
        Status: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The current state of this replication group - <code>creating</code>, <code>available</code>, <code>modifying</code>, <code>deleting</code>, <code>create-failed</code>, <code>snapshotting</code>.',
            ),
          ),
        ]),
        PendingModifiedValues: v.intersect([
          ReplicationGroupPendingModifiedValuesSchema,
          v.pipe(
            v.any(),
            v.description(
              'A group of settings to be applied to the replication group, either immediately or during the next maintenance window.',
            ),
          ),
        ]),
        MemberClusters: v.intersect([
          ClusterIdListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The names of all the cache clusters that are part of this replication group.',
            ),
          ),
        ]),
        NodeGroups: v.intersect([
          NodeGroupListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of node groups in this replication group. For Redis (cluster mode disabled) replication groups, this is a single-element list. For Redis (cluster mode enabled) replication groups, the list contains an entry for each node group (shard).',
            ),
          ),
        ]),
        SnapshottingClusterId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The cluster ID that is used as the daily snapshot source for the replication group.',
            ),
          ),
        ]),
        AutomaticFailover: v.intersect([
          AutomaticFailoverStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates the status of automatic failover for this Redis replication group.',
            ),
          ),
        ]),
        MultiAZ: v.intersect([
          MultiAZStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'A flag indicating if you have Multi-AZ enabled to enhance fault tolerance. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/AutoFailover.html">Minimizing Downtime: Multi-AZ</a> ',
            ),
          ),
        ]),
        ConfigurationEndpoint: v.intersect([
          EndpointSchema,
          v.pipe(
            v.any(),
            v.description(
              'The configuration endpoint for this replication group. Use the configuration endpoint to connect to this replication group.',
            ),
          ),
        ]),
        SnapshotRetentionLimit: v.intersect([
          IntegerOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The number of days for which ElastiCache retains automatic cluster snapshots before deleting them. For example, if you set <code>SnapshotRetentionLimit</code> to 5, a snapshot that was taken today is retained for 5 days before being deleted.</p> <important> <p> If the value of <code>SnapshotRetentionLimit</code> is set to zero (0), backups are turned off.</p> </important>',
            ),
          ),
        ]),
        SnapshotWindow: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The daily time range (in UTC) during which ElastiCache begins taking a daily snapshot of your node group (shard).</p> <p>Example: <code>05:00-09:00</code> </p> <p>If you do not specify this parameter, ElastiCache automatically chooses an appropriate time range.</p> <note> <p>This parameter is only valid if the <code>Engine</code> parameter is <code>redis</code>.</p> </note>',
            ),
          ),
        ]),
        ClusterEnabled: v.intersect([
          BooleanOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A flag indicating whether or not this replication group is cluster enabled; i.e., whether its data can be partitioned across multiple shards (API/CLI: node groups).</p> <p>Valid values: <code>true</code> | <code>false</code> </p>',
            ),
          ),
        ]),
        CacheNodeType: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the compute and memory capacity node type for each node in the replication group.',
            ),
          ),
        ]),
        AuthTokenEnabled: v.intersect([
          BooleanOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A flag that enables using an <code>AuthToken</code> (password) when issuing Redis commands.</p> <p>Default: <code>false</code> </p>',
            ),
          ),
        ]),
        AuthTokenLastModifiedDate: v.intersect([
          TStampSchema,
          v.pipe(v.any(), v.description('The date the auth token was last modified')),
        ]),
        TransitEncryptionEnabled: v.intersect([
          BooleanOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A flag that enables in-transit encryption when set to <code>true</code>.</p> <p> <b>Required:</b> Only available when creating a replication group in an Amazon VPC using redis version <code>3.2.6</code>, <code>4.x</code> or later.</p> <p>Default: <code>false</code> </p>',
            ),
          ),
        ]),
        AtRestEncryptionEnabled: v.intersect([
          BooleanOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A flag that enables encryption at-rest when set to <code>true</code>.</p> <p>You cannot modify the value of <code>AtRestEncryptionEnabled</code> after the cluster is created. To enable encryption at-rest on a cluster you must set <code>AtRestEncryptionEnabled</code> to <code>true</code> when you create a cluster.</p> <p> <b>Required:</b> Only available when creating a replication group in an Amazon VPC using redis version <code>3.2.6</code>, <code>4.x</code> or later.</p> <p>Default: <code>false</code> </p>',
            ),
          ),
        ]),
        MemberClustersOutpostArns: v.intersect([
          ReplicationGroupOutpostArnListSchema,
          v.pipe(
            v.any(),
            v.description("The outpost ARNs of the replication group's member clusters."),
          ),
        ]),
        KmsKeyId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the KMS key used to encrypt the disk in the cluster.'),
          ),
        ]),
        ARN: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The ARN (Amazon Resource Name) of the replication group.'),
          ),
        ]),
        UserGroupIds: v.intersect([
          UserGroupIdListSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the user group associated to the replication group.'),
          ),
        ]),
        LogDeliveryConfigurations: v.intersect([
          LogDeliveryConfigurationListSchema,
          v.pipe(v.any(), v.description('Returns the destination, format and type of the logs. ')),
        ]),
        ReplicationGroupCreateTime: v.intersect([
          TStampSchema,
          v.pipe(v.any(), v.description('The date and time when the cluster was created.')),
        ]),
        DataTiering: v.intersect([
          DataTieringStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'Enables data tiering. Data tiering is only supported for replication groups using the r6gd node type. This parameter must be set to true when using r6gd nodes. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/data-tiering.html">Data tiering</a>.',
            ),
          ),
        ]),
        AutoMinorVersionUpgrade: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'If you are running Redis engine version 6.0 or later, set this parameter to yes if you want to opt-in to the next auto minor version upgrade campaign. This parameter is disabled for previous versions. ',
            ),
          ),
        ]),
        NetworkType: v.intersect([
          NetworkTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Must be either <code>ipv4</code> | <code>ipv6</code> | <code>dual_stack</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
            ),
          ),
        ]),
        IpDiscovery: v.intersect([
          IpDiscoverySchema,
          v.pipe(
            v.any(),
            v.description(
              'The network type you choose when modifying a cluster, either <code>ipv4</code> | <code>ipv6</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
            ),
          ),
        ]),
        TransitEncryptionMode: v.intersect([
          TransitEncryptionModeSchema,
          v.pipe(
            v.any(),
            v.description(
              'A setting that allows you to migrate your clients to use in-transit encryption, with no downtime.',
            ),
          ),
        ]),
        ClusterMode: v.intersect([
          ClusterModeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Enabled or Disabled. To modify cluster mode from Disabled to Enabled, you must first set the cluster mode to Compatible. Compatible mode allows your Redis clients to connect using both cluster mode enabled and cluster mode disabled. After you migrate all Redis clients to use cluster mode enabled, you can then complete cluster mode configuration and set the cluster mode to Enabled.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains all of the attributes of a specific Redis replication group.'),
  ),
  v.metadata({ ref: 'ReplicationGroup' }),
)

export type ReplicationGroup = v.InferOutput<typeof ReplicationGroupSchema>

export const CompleteMigrationResponseSchema = v.pipe(
  v.partial(v.object({ ReplicationGroup: ReplicationGroupSchema })),
  v.metadata({ ref: 'CompleteMigrationResponse' }),
)

export type CompleteMigrationResponse = v.InferOutput<typeof CompleteMigrationResponseSchema>

export const ReplicationGroupNotUnderMigrationFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ReplicationGroupNotUnderMigrationFault' }),
)

export type ReplicationGroupNotUnderMigrationFault = v.InferOutput<
  typeof ReplicationGroupNotUnderMigrationFaultSchema
>

export const AllowedNodeGroupIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\d+/), v.minCodePoints(1), v.maxCodePoints(4)),
  v.metadata({ ref: 'AllowedNodeGroupId' }),
)

export type AllowedNodeGroupId = v.InferOutput<typeof AllowedNodeGroupIdSchema>

export const AvailabilityZonesListSchema = v.pipe(
  v.array(v.intersect([StringSchema, v.any()])),
  v.metadata({ ref: 'AvailabilityZonesList' }),
)

export type AvailabilityZonesList = v.InferOutput<typeof AvailabilityZonesListSchema>

export const OutpostArnsListSchema = v.pipe(
  v.array(v.intersect([StringSchema, v.any()])),
  v.metadata({ ref: 'OutpostArnsList' }),
)

export type OutpostArnsList = v.InferOutput<typeof OutpostArnsListSchema>

export const NodeGroupConfigurationSchema = v.pipe(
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
          IntegerOptionalSchema,
          v.pipe(
            v.any(),
            v.description('The number of read replica nodes in this node group (shard).'),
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
          AvailabilityZonesListSchema,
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
          OutpostArnsListSchema,
          v.pipe(v.any(), v.description('The outpost ARN of the node replicas.')),
        ]),
      }),
    ),
    v.description(
      'Node group (shard) configuration options. Each node group (shard) configuration has the following: <code>Slots</code>, <code>PrimaryAvailabilityZone</code>, <code>ReplicaAvailabilityZones</code>, <code>ReplicaCount</code>.',
    ),
  ),
  v.metadata({ ref: 'NodeGroupConfiguration' }),
)

export type NodeGroupConfiguration = v.InferOutput<typeof NodeGroupConfigurationSchema>

export const NodeSnapshotSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CacheClusterId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('A unique identifier for the source cluster.')),
        ]),
        NodeGroupId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('A unique identifier for the source node group (shard).')),
        ]),
        CacheNodeId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The cache node identifier for the node in the source cluster.'),
          ),
        ]),
        NodeGroupConfiguration: v.intersect([
          NodeGroupConfigurationSchema,
          v.pipe(v.any(), v.description('The configuration for the source node group (shard).')),
        ]),
        CacheSize: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The size of the cache on the source cache node.')),
        ]),
        CacheNodeCreateTime: v.intersect([
          TStampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time when the cache node was created in the source cluster.',
            ),
          ),
        ]),
        SnapshotCreateTime: v.intersect([
          TStampSchema,
          v.pipe(
            v.any(),
            v.description(
              "The date and time when the source node's metadata and cache data set was obtained for the snapshot.",
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents an individual cache node in a snapshot of a cluster.'),
  ),
  v.metadata({ ref: 'NodeSnapshot' }),
)

export type NodeSnapshot = v.InferOutput<typeof NodeSnapshotSchema>

export const NodeSnapshotListSchema = v.pipe(
  v.array(v.intersect([NodeSnapshotSchema, v.any()])),
  v.metadata({ ref: 'NodeSnapshotList' }),
)

export type NodeSnapshotList = v.InferOutput<typeof NodeSnapshotListSchema>

export const SnapshotSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SnapshotName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of a snapshot. For an automatic snapshot, the name is system-generated. For a manual snapshot, this is the user-provided name.',
            ),
          ),
        ]),
        ReplicationGroupId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The unique identifier of the source replication group.')),
        ]),
        ReplicationGroupDescription: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('A description of the source replication group.')),
        ]),
        CacheClusterId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The user-supplied identifier of the source cluster.')),
        ]),
        SnapshotStatus: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The status of the snapshot. Valid values: <code>creating</code> | <code>available</code> | <code>restoring</code> | <code>copying</code> | <code>deleting</code>.',
            ),
          ),
        ]),
        SnapshotSource: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether the snapshot is from an automatic backup (<code>automated</code>) or was created manually (<code>manual</code>).',
            ),
          ),
        ]),
        CacheNodeType: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the compute and memory capacity node type for the source cluster.</p> <p>The following node types are supported by ElastiCache. Generally speaking, the current generation types provide more memory and computational power at lower cost when compared to their equivalent previous generation counterparts.</p> <ul> <li> <p>General purpose:</p> <ul> <li> <p>Current generation: </p> <p> <b>M6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward): <code>cache.m6g.large</code>, <code>cache.m6g.xlarge</code>, <code>cache.m6g.2xlarge</code>, <code>cache.m6g.4xlarge</code>, <code>cache.m6g.8xlarge</code>, <code>cache.m6g.12xlarge</code>, <code>cache.m6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>M5 node types:</b> <code>cache.m5.large</code>, <code>cache.m5.xlarge</code>, <code>cache.m5.2xlarge</code>, <code>cache.m5.4xlarge</code>, <code>cache.m5.12xlarge</code>, <code>cache.m5.24xlarge</code> </p> <p> <b>M4 node types:</b> <code>cache.m4.large</code>, <code>cache.m4.xlarge</code>, <code>cache.m4.2xlarge</code>, <code>cache.m4.4xlarge</code>, <code>cache.m4.10xlarge</code> </p> <p> <b>T4g node types</b> (available only for Redis engine version 5.0.6 onward and Memcached engine version 1.5.16 onward): <code>cache.t4g.micro</code>, <code>cache.t4g.small</code>, <code>cache.t4g.medium</code> </p> <p> <b>T3 node types:</b> <code>cache.t3.micro</code>, <code>cache.t3.small</code>, <code>cache.t3.medium</code> </p> <p> <b>T2 node types:</b> <code>cache.t2.micro</code>, <code>cache.t2.small</code>, <code>cache.t2.medium</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>T1 node types:</b> <code>cache.t1.micro</code> </p> <p> <b>M1 node types:</b> <code>cache.m1.small</code>, <code>cache.m1.medium</code>, <code>cache.m1.large</code>, <code>cache.m1.xlarge</code> </p> <p> <b>M3 node types:</b> <code>cache.m3.medium</code>, <code>cache.m3.large</code>, <code>cache.m3.xlarge</code>, <code>cache.m3.2xlarge</code> </p> </li> </ul> </li> <li> <p>Compute optimized:</p> <ul> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>C1 node types:</b> <code>cache.c1.xlarge</code> </p> </li> </ul> </li> <li> <p>Memory optimized:</p> <ul> <li> <p>Current generation: </p> <p> <b>R6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward).</p> <p> <code>cache.r6g.large</code>, <code>cache.r6g.xlarge</code>, <code>cache.r6g.2xlarge</code>, <code>cache.r6g.4xlarge</code>, <code>cache.r6g.8xlarge</code>, <code>cache.r6g.12xlarge</code>, <code>cache.r6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>R5 node types:</b> <code>cache.r5.large</code>, <code>cache.r5.xlarge</code>, <code>cache.r5.2xlarge</code>, <code>cache.r5.4xlarge</code>, <code>cache.r5.12xlarge</code>, <code>cache.r5.24xlarge</code> </p> <p> <b>R4 node types:</b> <code>cache.r4.large</code>, <code>cache.r4.xlarge</code>, <code>cache.r4.2xlarge</code>, <code>cache.r4.4xlarge</code>, <code>cache.r4.8xlarge</code>, <code>cache.r4.16xlarge</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>M2 node types:</b> <code>cache.m2.xlarge</code>, <code>cache.m2.2xlarge</code>, <code>cache.m2.4xlarge</code> </p> <p> <b>R3 node types:</b> <code>cache.r3.large</code>, <code>cache.r3.xlarge</code>, <code>cache.r3.2xlarge</code>, <code>cache.r3.4xlarge</code>, <code>cache.r3.8xlarge</code> </p> </li> </ul> </li> </ul> <p> <b>Additional node type info</b> </p> <ul> <li> <p>All current generation instance types are created in Amazon VPC by default.</p> </li> <li> <p>Redis append-only files (AOF) are not supported for T1 or T2 instances.</p> </li> <li> <p>Redis Multi-AZ with automatic failover is not supported on T1 instances.</p> </li> <li> <p>Redis configuration variables <code>appendonly</code> and <code>appendfsync</code> are not supported on Redis version 2.8.22 and later.</p> </li> </ul>',
            ),
          ),
        ]),
        Engine: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the cache engine (<code>memcached</code> or <code>redis</code>) used by the source cluster.',
            ),
          ),
        ]),
        EngineVersion: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The version of the cache engine version that is used by the source cluster.',
            ),
          ),
        ]),
        NumCacheNodes: v.intersect([
          IntegerOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The number of cache nodes in the source cluster.</p> <p>For clusters running Redis, this value must be 1. For clusters running Memcached, this value must be between 1 and 40.</p>',
            ),
          ),
        ]),
        PreferredAvailabilityZone: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the Availability Zone in which the source cluster is located.',
            ),
          ),
        ]),
        PreferredOutpostArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The ARN (Amazon Resource Name) of the preferred outpost.'),
          ),
        ]),
        CacheClusterCreateTime: v.intersect([
          TStampSchema,
          v.pipe(v.any(), v.description('The date and time when the source cluster was created.')),
        ]),
        PreferredMaintenanceWindow: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the weekly time range during which maintenance on the cluster is performed. It is specified as a range in the format ddd:hh24:mi-ddd:hh24:mi (24H Clock UTC). The minimum maintenance window is a 60 minute period.</p> <p>Valid values for <code>ddd</code> are:</p> <ul> <li> <p> <code>sun</code> </p> </li> <li> <p> <code>mon</code> </p> </li> <li> <p> <code>tue</code> </p> </li> <li> <p> <code>wed</code> </p> </li> <li> <p> <code>thu</code> </p> </li> <li> <p> <code>fri</code> </p> </li> <li> <p> <code>sat</code> </p> </li> </ul> <p>Example: <code>sun:23:00-mon:01:30</code> </p>',
            ),
          ),
        ]),
        TopicArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) for the topic used by the source cluster for publishing notifications.',
            ),
          ),
        ]),
        Port: v.intersect([
          IntegerOptionalSchema,
          v.pipe(
            v.any(),
            v.description('The port number used by each cache nodes in the source cluster.'),
          ),
        ]),
        CacheParameterGroupName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The cache parameter group that is associated with the source cluster.'),
          ),
        ]),
        CacheSubnetGroupName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The name of the cache subnet group associated with the source cluster.'),
          ),
        ]),
        VpcId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Virtual Private Cloud identifier (VPC ID) of the cache subnet group for the source cluster.',
            ),
          ),
        ]),
        AutoMinorVersionUpgrade: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              ' If you are running Redis engine version 6.0 or later, set this parameter to yes if you want to opt-in to the next auto minor version upgrade campaign. This parameter is disabled for previous versions.  ',
            ),
          ),
        ]),
        SnapshotRetentionLimit: v.intersect([
          IntegerOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>For an automatic snapshot, the number of days for which ElastiCache retains the snapshot before deleting it.</p> <p>For manual snapshots, this field reflects the <code>SnapshotRetentionLimit</code> for the source cluster when the snapshot was created. This field is otherwise ignored: Manual snapshots do not expire, and can only be deleted using the <code>DeleteSnapshot</code> operation. </p> <p> <b>Important</b> If the value of SnapshotRetentionLimit is set to zero (0), backups are turned off.</p>',
            ),
          ),
        ]),
        SnapshotWindow: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The daily time range during which ElastiCache takes daily snapshots of the source cluster.',
            ),
          ),
        ]),
        NumNodeGroups: v.intersect([
          IntegerOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of node groups (shards) in this snapshot. When restoring from a snapshot, the number of node groups (shards) in the snapshot and in the restored replication group must be the same.',
            ),
          ),
        ]),
        AutomaticFailover: v.intersect([
          AutomaticFailoverStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates the status of automatic failover for the source Redis replication group.',
            ),
          ),
        ]),
        NodeSnapshots: v.intersect([
          NodeSnapshotListSchema,
          v.pipe(v.any(), v.description('A list of the cache nodes in the source cluster.')),
        ]),
        KmsKeyId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ID of the KMS key used to encrypt the snapshot.')),
        ]),
        ARN: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ARN (Amazon Resource Name) of the snapshot.')),
        ]),
        DataTiering: v.intersect([
          DataTieringStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'Enables data tiering. Data tiering is only supported for replication groups using the r6gd node type. This parameter must be set to true when using r6gd nodes. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/data-tiering.html">Data tiering</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Represents a copy of an entire Redis cluster as of the time when the snapshot was taken.',
    ),
  ),
  v.metadata({ ref: 'Snapshot' }),
)

export type Snapshot = v.InferOutput<typeof SnapshotSchema>

export const CopySnapshotResultSchema = v.pipe(
  v.partial(v.object({ Snapshot: SnapshotSchema })),
  v.metadata({ ref: 'CopySnapshotResult' }),
)

export type CopySnapshotResult = v.InferOutput<typeof CopySnapshotResultSchema>

export const SnapshotAlreadyExistsFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'SnapshotAlreadyExistsFault' }),
)

export type SnapshotAlreadyExistsFault = v.InferOutput<typeof SnapshotAlreadyExistsFaultSchema>

export const SnapshotQuotaExceededFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'SnapshotQuotaExceededFault' }),
)

export type SnapshotQuotaExceededFault = v.InferOutput<typeof SnapshotQuotaExceededFaultSchema>

export const InvalidSnapshotStateFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidSnapshotStateFault' }),
)

export type InvalidSnapshotStateFault = v.InferOutput<typeof InvalidSnapshotStateFaultSchema>

export const CacheNodeIdsListSchema = v.pipe(
  v.array(v.intersect([StringSchema, v.any()])),
  v.metadata({ ref: 'CacheNodeIdsList' }),
)

export type CacheNodeIdsList = v.InferOutput<typeof CacheNodeIdsListSchema>

export const PendingModifiedValuesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        NumCacheNodes: v.intersect([
          IntegerOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The new number of cache nodes for the cluster.</p> <p>For clusters running Redis, this value must be 1. For clusters running Memcached, this value must be between 1 and 40.</p>',
            ),
          ),
        ]),
        CacheNodeIdsToRemove: v.intersect([
          CacheNodeIdsListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of cache node IDs that are being removed (or will be removed) from the cluster. A node ID is a 4-digit numeric identifier (0001, 0002, etc.).',
            ),
          ),
        ]),
        EngineVersion: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The new cache engine version that the cluster runs.')),
        ]),
        CacheNodeType: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The cache node type that this cluster or replication group is scaled to.',
            ),
          ),
        ]),
        AuthTokenStatus: v.intersect([
          AuthTokenUpdateStatusSchema,
          v.pipe(v.any(), v.description('The auth token status')),
        ]),
        LogDeliveryConfigurations: v.intersect([
          PendingLogDeliveryConfigurationListSchema,
          v.pipe(v.any(), v.description('The log delivery configurations being modified ')),
        ]),
        TransitEncryptionEnabled: v.intersect([
          BooleanOptionalSchema,
          v.pipe(
            v.any(),
            v.description('A flag that enables in-transit encryption when set to true.'),
          ),
        ]),
        TransitEncryptionMode: v.intersect([
          TransitEncryptionModeSchema,
          v.pipe(
            v.any(),
            v.description(
              'A setting that allows you to migrate your clients to use in-transit encryption, with no downtime.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A group of settings that are applied to the cluster in the future, or that are currently being applied.',
    ),
  ),
  v.metadata({ ref: 'PendingModifiedValues' }),
)

export type PendingModifiedValues = v.InferOutput<typeof PendingModifiedValuesSchema>

export const NotificationConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TopicArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) that identifies the topic.'),
          ),
        ]),
        TopicStatus: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The current state of the topic.')),
        ]),
      }),
    ),
    v.description(
      'Describes a notification topic and its status. Notification topics are used for publishing ElastiCache events to subscribers using Amazon Simple Notification Service (SNS).',
    ),
  ),
  v.metadata({ ref: 'NotificationConfiguration' }),
)

export type NotificationConfiguration = v.InferOutput<typeof NotificationConfigurationSchema>

export const CacheSecurityGroupMembershipSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CacheSecurityGroupName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the cache security group.')),
        ]),
        Status: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The membership status in the cache security group. The status changes when a cache security group is modified, or when the cache security groups assigned to a cluster are modified.',
            ),
          ),
        ]),
      }),
    ),
    v.description("Represents a cluster's status within a particular cache security group."),
  ),
  v.metadata({ ref: 'CacheSecurityGroupMembership' }),
)

export type CacheSecurityGroupMembership = v.InferOutput<typeof CacheSecurityGroupMembershipSchema>

export const CacheSecurityGroupMembershipListSchema = v.pipe(
  v.array(v.intersect([CacheSecurityGroupMembershipSchema, v.any()])),
  v.metadata({ ref: 'CacheSecurityGroupMembershipList' }),
)

export type CacheSecurityGroupMembershipList = v.InferOutput<
  typeof CacheSecurityGroupMembershipListSchema
>

export const CacheParameterGroupStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CacheParameterGroupName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the cache parameter group.')),
        ]),
        ParameterApplyStatus: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The status of parameter updates.')),
        ]),
        CacheNodeIdsToReboot: v.intersect([
          CacheNodeIdsListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of the cache node IDs which need to be rebooted for parameter changes to be applied. A node ID is a numeric identifier (0001, 0002, etc.).',
            ),
          ),
        ]),
      }),
    ),
    v.description('Status of the cache parameter group.'),
  ),
  v.metadata({ ref: 'CacheParameterGroupStatus' }),
)

export type CacheParameterGroupStatus = v.InferOutput<typeof CacheParameterGroupStatusSchema>

export const CacheNodeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CacheNodeId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The cache node identifier. A node ID is a numeric identifier (0001, 0002, etc.). The combination of cluster ID and node ID uniquely identifies every cache node used in a customer's Amazon account.",
            ),
          ),
        ]),
        CacheNodeStatus: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The current state of this cache node, one of the following values: <code>available</code>, <code>creating</code>, <code>rebooting</code>, or <code>deleting</code>.',
            ),
          ),
        ]),
        CacheNodeCreateTime: v.intersect([
          TStampSchema,
          v.pipe(v.any(), v.description('The date and time when the cache node was created.')),
        ]),
        Endpoint: v.intersect([
          EndpointSchema,
          v.pipe(v.any(), v.description('The hostname for connecting to this cache node.')),
        ]),
        ParameterGroupStatus: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The status of the parameter group applied to this cache node.'),
          ),
        ]),
        SourceCacheNodeId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the primary node to which this read replica node is synchronized. If this field is empty, this node is not associated with a primary cluster.',
            ),
          ),
        ]),
        CustomerAvailabilityZone: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The Availability Zone where this node was created and now resides.'),
          ),
        ]),
        CustomerOutpostArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The customer outpost ARN of the cache node.')),
        ]),
      }),
    ),
    v.description(
      '<p>Represents an individual cache node within a cluster. Each cache node runs its own instance of the cluster\'s protocol-compliant caching software - either Memcached or Redis.</p> <p>The following node types are supported by ElastiCache. Generally speaking, the current generation types provide more memory and computational power at lower cost when compared to their equivalent previous generation counterparts.</p> <ul> <li> <p>General purpose:</p> <ul> <li> <p>Current generation: </p> <p> <b>M6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward): <code>cache.m6g.large</code>, <code>cache.m6g.xlarge</code>, <code>cache.m6g.2xlarge</code>, <code>cache.m6g.4xlarge</code>, <code>cache.m6g.8xlarge</code>, <code>cache.m6g.12xlarge</code>, <code>cache.m6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>M5 node types:</b> <code>cache.m5.large</code>, <code>cache.m5.xlarge</code>, <code>cache.m5.2xlarge</code>, <code>cache.m5.4xlarge</code>, <code>cache.m5.12xlarge</code>, <code>cache.m5.24xlarge</code> </p> <p> <b>M4 node types:</b> <code>cache.m4.large</code>, <code>cache.m4.xlarge</code>, <code>cache.m4.2xlarge</code>, <code>cache.m4.4xlarge</code>, <code>cache.m4.10xlarge</code> </p> <p> <b>T4g node types</b> (available only for Redis engine version 5.0.6 onward and Memcached engine version 1.5.16 onward): <code>cache.t4g.micro</code>, <code>cache.t4g.small</code>, <code>cache.t4g.medium</code> </p> <p> <b>T3 node types:</b> <code>cache.t3.micro</code>, <code>cache.t3.small</code>, <code>cache.t3.medium</code> </p> <p> <b>T2 node types:</b> <code>cache.t2.micro</code>, <code>cache.t2.small</code>, <code>cache.t2.medium</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>T1 node types:</b> <code>cache.t1.micro</code> </p> <p> <b>M1 node types:</b> <code>cache.m1.small</code>, <code>cache.m1.medium</code>, <code>cache.m1.large</code>, <code>cache.m1.xlarge</code> </p> <p> <b>M3 node types:</b> <code>cache.m3.medium</code>, <code>cache.m3.large</code>, <code>cache.m3.xlarge</code>, <code>cache.m3.2xlarge</code> </p> </li> </ul> </li> <li> <p>Compute optimized:</p> <ul> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>C1 node types:</b> <code>cache.c1.xlarge</code> </p> </li> </ul> </li> <li> <p>Memory optimized:</p> <ul> <li> <p>Current generation: </p> <p> <b>R6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward).</p> <p> <code>cache.r6g.large</code>, <code>cache.r6g.xlarge</code>, <code>cache.r6g.2xlarge</code>, <code>cache.r6g.4xlarge</code>, <code>cache.r6g.8xlarge</code>, <code>cache.r6g.12xlarge</code>, <code>cache.r6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>R5 node types:</b> <code>cache.r5.large</code>, <code>cache.r5.xlarge</code>, <code>cache.r5.2xlarge</code>, <code>cache.r5.4xlarge</code>, <code>cache.r5.12xlarge</code>, <code>cache.r5.24xlarge</code> </p> <p> <b>R4 node types:</b> <code>cache.r4.large</code>, <code>cache.r4.xlarge</code>, <code>cache.r4.2xlarge</code>, <code>cache.r4.4xlarge</code>, <code>cache.r4.8xlarge</code>, <code>cache.r4.16xlarge</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>M2 node types:</b> <code>cache.m2.xlarge</code>, <code>cache.m2.2xlarge</code>, <code>cache.m2.4xlarge</code> </p> <p> <b>R3 node types:</b> <code>cache.r3.large</code>, <code>cache.r3.xlarge</code>, <code>cache.r3.2xlarge</code>, <code>cache.r3.4xlarge</code>, <code>cache.r3.8xlarge</code> </p> </li> </ul> </li> </ul> <p> <b>Additional node type info</b> </p> <ul> <li> <p>All current generation instance types are created in Amazon VPC by default.</p> </li> <li> <p>Redis append-only files (AOF) are not supported for T1 or T2 instances.</p> </li> <li> <p>Redis Multi-AZ with automatic failover is not supported on T1 instances.</p> </li> <li> <p>Redis configuration variables <code>appendonly</code> and <code>appendfsync</code> are not supported on Redis version 2.8.22 and later.</p> </li> </ul>',
    ),
  ),
  v.metadata({ ref: 'CacheNode' }),
)

export type CacheNode = v.InferOutput<typeof CacheNodeSchema>

export const CacheNodeListSchema = v.pipe(
  v.array(v.intersect([CacheNodeSchema, v.any()])),
  v.metadata({ ref: 'CacheNodeList' }),
)

export type CacheNodeList = v.InferOutput<typeof CacheNodeListSchema>

export const SecurityGroupMembershipSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SecurityGroupId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The identifier of the cache security group.')),
        ]),
        Status: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The status of the cache security group membership. The status changes whenever a cache security group is modified, or when the cache security groups assigned to a cluster are modified.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents a single cache security group and its status.'),
  ),
  v.metadata({ ref: 'SecurityGroupMembership' }),
)

export type SecurityGroupMembership = v.InferOutput<typeof SecurityGroupMembershipSchema>

export const SecurityGroupMembershipListSchema = v.pipe(
  v.array(SecurityGroupMembershipSchema),
  v.metadata({ ref: 'SecurityGroupMembershipList' }),
)

export type SecurityGroupMembershipList = v.InferOutput<typeof SecurityGroupMembershipListSchema>

export const CacheClusterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CacheClusterId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The user-supplied identifier of the cluster. This identifier is a unique key that identifies a cluster.',
            ),
          ),
        ]),
        ConfigurationEndpoint: v.intersect([
          EndpointSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Represents a Memcached cluster endpoint which can be used by an application to connect to any node in the cluster. The configuration endpoint will always have <code>.cfg</code> in it.</p> <p>Example: <code>mem-3.9dvc4r<u>.cfg</u>.usw2.cache.amazonaws.com:11211</code> </p>',
            ),
          ),
        ]),
        ClientDownloadLandingPage: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The URL of the web page where you can download the latest ElastiCache client library.',
            ),
          ),
        ]),
        CacheNodeType: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the compute and memory capacity node type for the cluster.</p> <p>The following node types are supported by ElastiCache. Generally speaking, the current generation types provide more memory and computational power at lower cost when compared to their equivalent previous generation counterparts.</p> <ul> <li> <p>General purpose:</p> <ul> <li> <p>Current generation: </p> <p> <b>M6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward): <code>cache.m6g.large</code>, <code>cache.m6g.xlarge</code>, <code>cache.m6g.2xlarge</code>, <code>cache.m6g.4xlarge</code>, <code>cache.m6g.8xlarge</code>, <code>cache.m6g.12xlarge</code>, <code>cache.m6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>M5 node types:</b> <code>cache.m5.large</code>, <code>cache.m5.xlarge</code>, <code>cache.m5.2xlarge</code>, <code>cache.m5.4xlarge</code>, <code>cache.m5.12xlarge</code>, <code>cache.m5.24xlarge</code> </p> <p> <b>M4 node types:</b> <code>cache.m4.large</code>, <code>cache.m4.xlarge</code>, <code>cache.m4.2xlarge</code>, <code>cache.m4.4xlarge</code>, <code>cache.m4.10xlarge</code> </p> <p> <b>T4g node types</b> (available only for Redis engine version 5.0.6 onward and Memcached engine version 1.5.16 onward): <code>cache.t4g.micro</code>, <code>cache.t4g.small</code>, <code>cache.t4g.medium</code> </p> <p> <b>T3 node types:</b> <code>cache.t3.micro</code>, <code>cache.t3.small</code>, <code>cache.t3.medium</code> </p> <p> <b>T2 node types:</b> <code>cache.t2.micro</code>, <code>cache.t2.small</code>, <code>cache.t2.medium</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>T1 node types:</b> <code>cache.t1.micro</code> </p> <p> <b>M1 node types:</b> <code>cache.m1.small</code>, <code>cache.m1.medium</code>, <code>cache.m1.large</code>, <code>cache.m1.xlarge</code> </p> <p> <b>M3 node types:</b> <code>cache.m3.medium</code>, <code>cache.m3.large</code>, <code>cache.m3.xlarge</code>, <code>cache.m3.2xlarge</code> </p> </li> </ul> </li> <li> <p>Compute optimized:</p> <ul> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>C1 node types:</b> <code>cache.c1.xlarge</code> </p> </li> </ul> </li> <li> <p>Memory optimized:</p> <ul> <li> <p>Current generation: </p> <p> <b>R6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward).</p> <p> <code>cache.r6g.large</code>, <code>cache.r6g.xlarge</code>, <code>cache.r6g.2xlarge</code>, <code>cache.r6g.4xlarge</code>, <code>cache.r6g.8xlarge</code>, <code>cache.r6g.12xlarge</code>, <code>cache.r6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>R5 node types:</b> <code>cache.r5.large</code>, <code>cache.r5.xlarge</code>, <code>cache.r5.2xlarge</code>, <code>cache.r5.4xlarge</code>, <code>cache.r5.12xlarge</code>, <code>cache.r5.24xlarge</code> </p> <p> <b>R4 node types:</b> <code>cache.r4.large</code>, <code>cache.r4.xlarge</code>, <code>cache.r4.2xlarge</code>, <code>cache.r4.4xlarge</code>, <code>cache.r4.8xlarge</code>, <code>cache.r4.16xlarge</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>M2 node types:</b> <code>cache.m2.xlarge</code>, <code>cache.m2.2xlarge</code>, <code>cache.m2.4xlarge</code> </p> <p> <b>R3 node types:</b> <code>cache.r3.large</code>, <code>cache.r3.xlarge</code>, <code>cache.r3.2xlarge</code>, <code>cache.r3.4xlarge</code>, <code>cache.r3.8xlarge</code> </p> </li> </ul> </li> </ul> <p> <b>Additional node type info</b> </p> <ul> <li> <p>All current generation instance types are created in Amazon VPC by default.</p> </li> <li> <p>Redis append-only files (AOF) are not supported for T1 or T2 instances.</p> </li> <li> <p>Redis Multi-AZ with automatic failover is not supported on T1 instances.</p> </li> <li> <p>Redis configuration variables <code>appendonly</code> and <code>appendfsync</code> are not supported on Redis version 2.8.22 and later.</p> </li> </ul>',
            ),
          ),
        ]),
        Engine: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the cache engine (<code>memcached</code> or <code>redis</code>) to be used for this cluster.',
            ),
          ),
        ]),
        EngineVersion: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The version of the cache engine that is used in this cluster.'),
          ),
        ]),
        CacheClusterStatus: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The current state of this cluster, one of the following values: <code>available</code>, <code>creating</code>, <code>deleted</code>, <code>deleting</code>, <code>incompatible-network</code>, <code>modifying</code>, <code>rebooting cluster nodes</code>, <code>restore-failed</code>, or <code>snapshotting</code>.',
            ),
          ),
        ]),
        NumCacheNodes: v.intersect([
          IntegerOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The number of cache nodes in the cluster.</p> <p>For clusters running Redis, this value must be 1. For clusters running Memcached, this value must be between 1 and 40.</p>',
            ),
          ),
        ]),
        PreferredAvailabilityZone: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the Availability Zone in which the cluster is located or "Multiple" if the cache nodes are located in different Availability Zones.',
            ),
          ),
        ]),
        PreferredOutpostArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The outpost ARN in which the cache cluster is created.')),
        ]),
        CacheClusterCreateTime: v.intersect([
          TStampSchema,
          v.pipe(v.any(), v.description('The date and time when the cluster was created.')),
        ]),
        PreferredMaintenanceWindow: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the weekly time range during which maintenance on the cluster is performed. It is specified as a range in the format ddd:hh24:mi-ddd:hh24:mi (24H Clock UTC). The minimum maintenance window is a 60 minute period.</p> <p>Valid values for <code>ddd</code> are:</p> <ul> <li> <p> <code>sun</code> </p> </li> <li> <p> <code>mon</code> </p> </li> <li> <p> <code>tue</code> </p> </li> <li> <p> <code>wed</code> </p> </li> <li> <p> <code>thu</code> </p> </li> <li> <p> <code>fri</code> </p> </li> <li> <p> <code>sat</code> </p> </li> </ul> <p>Example: <code>sun:23:00-mon:01:30</code> </p>',
            ),
          ),
        ]),
        PendingModifiedValues: PendingModifiedValuesSchema,
        NotificationConfiguration: v.intersect([
          NotificationConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes a notification topic and its status. Notification topics are used for publishing ElastiCache events to subscribers using Amazon Simple Notification Service (SNS). ',
            ),
          ),
        ]),
        CacheSecurityGroups: v.intersect([
          CacheSecurityGroupMembershipListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of cache security group elements, composed of name and status sub-elements.',
            ),
          ),
        ]),
        CacheParameterGroup: v.intersect([
          CacheParameterGroupStatusSchema,
          v.pipe(v.any(), v.description('Status of the cache parameter group.')),
        ]),
        CacheSubnetGroupName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The name of the cache subnet group associated with the cluster.'),
          ),
        ]),
        CacheNodes: v.intersect([
          CacheNodeListSchema,
          v.pipe(v.any(), v.description('A list of cache nodes that are members of the cluster.')),
        ]),
        AutoMinorVersionUpgrade: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              ' If you are running Redis engine version 6.0 or later, set this parameter to yes if you want to opt-in to the next auto minor version upgrade campaign. This parameter is disabled for previous versions.  ',
            ),
          ),
        ]),
        SecurityGroups: v.intersect([
          SecurityGroupMembershipListSchema,
          v.pipe(
            v.any(),
            v.description('A list of VPC Security Groups associated with the cluster.'),
          ),
        ]),
        ReplicationGroupId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The replication group to which this cluster belongs. If this field is empty, the cluster is not associated with any replication group.',
            ),
          ),
        ]),
        SnapshotRetentionLimit: v.intersect([
          IntegerOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The number of days for which ElastiCache retains automatic cluster snapshots before deleting them. For example, if you set <code>SnapshotRetentionLimit</code> to 5, a snapshot that was taken today is retained for 5 days before being deleted.</p> <important> <p> If the value of SnapshotRetentionLimit is set to zero (0), backups are turned off.</p> </important>',
            ),
          ),
        ]),
        SnapshotWindow: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The daily time range (in UTC) during which ElastiCache begins taking a daily snapshot of your cluster.</p> <p>Example: <code>05:00-09:00</code> </p>',
            ),
          ),
        ]),
        AuthTokenEnabled: v.intersect([
          BooleanOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A flag that enables using an <code>AuthToken</code> (password) when issuing Redis commands.</p> <p>Default: <code>false</code> </p>',
            ),
          ),
        ]),
        AuthTokenLastModifiedDate: v.intersect([
          TStampSchema,
          v.pipe(v.any(), v.description('The date the auth token was last modified')),
        ]),
        TransitEncryptionEnabled: v.intersect([
          BooleanOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A flag that enables in-transit encryption when set to <code>true</code>.</p> <p> <b>Required:</b> Only available when creating a replication group in an Amazon VPC using redis version <code>3.2.6</code>, <code>4.x</code> or later.</p> <p>Default: <code>false</code> </p>',
            ),
          ),
        ]),
        AtRestEncryptionEnabled: v.intersect([
          BooleanOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A flag that enables encryption at-rest when set to <code>true</code>.</p> <p>You cannot modify the value of <code>AtRestEncryptionEnabled</code> after the cluster is created. To enable at-rest encryption on a cluster you must set <code>AtRestEncryptionEnabled</code> to <code>true</code> when you create a cluster.</p> <p> <b>Required:</b> Only available when creating a replication group in an Amazon VPC using redis version <code>3.2.6</code>, <code>4.x</code> or later.</p> <p>Default: <code>false</code> </p>',
            ),
          ),
        ]),
        ARN: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ARN (Amazon Resource Name) of the cache cluster.')),
        ]),
        ReplicationGroupLogDeliveryEnabled: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'A boolean value indicating whether log delivery is enabled for the replication group.',
            ),
          ),
        ]),
        LogDeliveryConfigurations: v.intersect([
          LogDeliveryConfigurationListSchema,
          v.pipe(v.any(), v.description('Returns the destination, format and type of the logs.')),
        ]),
        NetworkType: v.intersect([
          NetworkTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Must be either <code>ipv4</code> | <code>ipv6</code> | <code>dual_stack</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
            ),
          ),
        ]),
        IpDiscovery: v.intersect([
          IpDiscoverySchema,
          v.pipe(
            v.any(),
            v.description(
              'The network type associated with the cluster, either <code>ipv4</code> | <code>ipv6</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
            ),
          ),
        ]),
        TransitEncryptionMode: v.intersect([
          TransitEncryptionModeSchema,
          v.pipe(
            v.any(),
            v.description(
              'A setting that allows you to migrate your clients to use in-transit encryption, with no downtime.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains all of the attributes of a specific cluster.'),
  ),
  v.metadata({ ref: 'CacheCluster' }),
)

export type CacheCluster = v.InferOutput<typeof CacheClusterSchema>

export const CreateCacheClusterResultSchema = v.pipe(
  v.partial(v.object({ CacheCluster: CacheClusterSchema })),
  v.metadata({ ref: 'CreateCacheClusterResult' }),
)

export type CreateCacheClusterResult = v.InferOutput<typeof CreateCacheClusterResultSchema>

export const LogDeliveryConfigurationRequestSchema = v.pipe(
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
          BooleanOptionalSchema,
          v.pipe(
            v.any(),
            v.description('Specify if log delivery is enabled. Default <code>true</code>.'),
          ),
        ]),
      }),
    ),
    v.description('Specifies the destination, format and type of the logs. '),
  ),
  v.metadata({ ref: 'LogDeliveryConfigurationRequest' }),
)

export type LogDeliveryConfigurationRequest = v.InferOutput<
  typeof LogDeliveryConfigurationRequestSchema
>

export const CacheClusterAlreadyExistsFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CacheClusterAlreadyExistsFault' }),
)

export type CacheClusterAlreadyExistsFault = v.InferOutput<
  typeof CacheClusterAlreadyExistsFaultSchema
>

export const InsufficientCacheClusterCapacityFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InsufficientCacheClusterCapacityFault' }),
)

export type InsufficientCacheClusterCapacityFault = v.InferOutput<
  typeof InsufficientCacheClusterCapacityFaultSchema
>

export const ClusterQuotaForCustomerExceededFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ClusterQuotaForCustomerExceededFault' }),
)

export type ClusterQuotaForCustomerExceededFault = v.InferOutput<
  typeof ClusterQuotaForCustomerExceededFaultSchema
>

export const NodeQuotaForClusterExceededFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NodeQuotaForClusterExceededFault' }),
)

export type NodeQuotaForClusterExceededFault = v.InferOutput<
  typeof NodeQuotaForClusterExceededFaultSchema
>

export const NodeQuotaForCustomerExceededFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NodeQuotaForCustomerExceededFault' }),
)

export type NodeQuotaForCustomerExceededFault = v.InferOutput<
  typeof NodeQuotaForCustomerExceededFaultSchema
>

export const InvalidVPCNetworkStateFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidVPCNetworkStateFault' }),
)

export type InvalidVPCNetworkStateFault = v.InferOutput<typeof InvalidVPCNetworkStateFaultSchema>

export const CacheParameterGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CacheParameterGroupName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the cache parameter group.')),
        ]),
        CacheParameterGroupFamily: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the cache parameter group family that this cache parameter group is compatible with.</p> <p>Valid values are: <code>memcached1.4</code> | <code>memcached1.5</code> | <code>memcached1.6</code> | <code>redis2.6</code> | <code>redis2.8</code> | <code>redis3.2</code> | <code>redis4.0</code> | <code>redis5.0</code> | <code>redis6.x</code> | <code>redis7</code> </p>',
            ),
          ),
        ]),
        Description: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The description for this cache parameter group.')),
        ]),
        IsGlobal: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether the parameter group is associated with a Global datastore',
            ),
          ),
        ]),
        ARN: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The ARN (Amazon Resource Name) of the cache parameter group.'),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>CreateCacheParameterGroup</code> operation.'),
  ),
  v.metadata({ ref: 'CacheParameterGroup' }),
)

export type CacheParameterGroup = v.InferOutput<typeof CacheParameterGroupSchema>

export const CreateCacheParameterGroupResultSchema = v.pipe(
  v.partial(v.object({ CacheParameterGroup: CacheParameterGroupSchema })),
  v.metadata({ ref: 'CreateCacheParameterGroupResult' }),
)

export type CreateCacheParameterGroupResult = v.InferOutput<
  typeof CreateCacheParameterGroupResultSchema
>

export const CacheParameterGroupQuotaExceededFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CacheParameterGroupQuotaExceededFault' }),
)

export type CacheParameterGroupQuotaExceededFault = v.InferOutput<
  typeof CacheParameterGroupQuotaExceededFaultSchema
>

export const CacheParameterGroupAlreadyExistsFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CacheParameterGroupAlreadyExistsFault' }),
)

export type CacheParameterGroupAlreadyExistsFault = v.InferOutput<
  typeof CacheParameterGroupAlreadyExistsFaultSchema
>

export const InvalidCacheParameterGroupStateFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidCacheParameterGroupStateFault' }),
)

export type InvalidCacheParameterGroupStateFault = v.InferOutput<
  typeof InvalidCacheParameterGroupStateFaultSchema
>

export const CreateCacheSecurityGroupResultSchema = v.pipe(
  v.partial(v.object({ CacheSecurityGroup: CacheSecurityGroupSchema })),
  v.metadata({ ref: 'CreateCacheSecurityGroupResult' }),
)

export type CreateCacheSecurityGroupResult = v.InferOutput<
  typeof CreateCacheSecurityGroupResultSchema
>

export const CacheSecurityGroupAlreadyExistsFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CacheSecurityGroupAlreadyExistsFault' }),
)

export type CacheSecurityGroupAlreadyExistsFault = v.InferOutput<
  typeof CacheSecurityGroupAlreadyExistsFaultSchema
>

export const CacheSecurityGroupQuotaExceededFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CacheSecurityGroupQuotaExceededFault' }),
)

export type CacheSecurityGroupQuotaExceededFault = v.InferOutput<
  typeof CacheSecurityGroupQuotaExceededFaultSchema
>

export const AvailabilityZoneSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the Availability Zone.')),
        ]),
      }),
    ),
    v.description('Describes an Availability Zone in which the cluster is launched.'),
  ),
  v.metadata({ ref: 'AvailabilityZone' }),
)

export type AvailabilityZone = v.InferOutput<typeof AvailabilityZoneSchema>

export const SubnetOutpostSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SubnetOutpostArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The outpost ARN of the subnet.')),
        ]),
      }),
    ),
    v.description('The ID of the outpost subnet.'),
  ),
  v.metadata({ ref: 'SubnetOutpost' }),
)

export type SubnetOutpost = v.InferOutput<typeof SubnetOutpostSchema>

export const NetworkTypeListSchema = v.pipe(
  v.array(NetworkTypeSchema),
  v.metadata({ ref: 'NetworkTypeList' }),
)

export type NetworkTypeList = v.InferOutput<typeof NetworkTypeListSchema>

export const SubnetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SubnetIdentifier: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The unique identifier for the subnet.')),
        ]),
        SubnetAvailabilityZone: v.intersect([
          AvailabilityZoneSchema,
          v.pipe(v.any(), v.description('The Availability Zone associated with the subnet.')),
        ]),
        SubnetOutpost: v.intersect([
          SubnetOutpostSchema,
          v.pipe(v.any(), v.description('The outpost ARN of the subnet.')),
        ]),
        SupportedNetworkTypes: v.intersect([
          NetworkTypeListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Either <code>ipv4</code> | <code>ipv6</code> | <code>dual_stack</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Represents the subnet associated with a cluster. This parameter refers to subnets defined in Amazon Virtual Private Cloud (Amazon VPC) and used with ElastiCache.',
    ),
  ),
  v.metadata({ ref: 'Subnet' }),
)

export type Subnet = v.InferOutput<typeof SubnetSchema>

export const SubnetListSchema = v.pipe(
  v.array(v.intersect([SubnetSchema, v.any()])),
  v.metadata({ ref: 'SubnetList' }),
)

export type SubnetList = v.InferOutput<typeof SubnetListSchema>

export const CacheSubnetGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CacheSubnetGroupName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the cache subnet group.')),
        ]),
        CacheSubnetGroupDescription: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The description of the cache subnet group.')),
        ]),
        VpcId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Virtual Private Cloud identifier (VPC ID) of the cache subnet group.',
            ),
          ),
        ]),
        Subnets: v.intersect([
          SubnetListSchema,
          v.pipe(
            v.any(),
            v.description('A list of subnets associated with the cache subnet group.'),
          ),
        ]),
        ARN: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The ARN (Amazon Resource Name) of the cache subnet group.'),
          ),
        ]),
        SupportedNetworkTypes: v.intersect([
          NetworkTypeListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Either <code>ipv4</code> | <code>ipv6</code> | <code>dual_stack</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Represents the output of one of the following operations:</p> <ul> <li> <p> <code>CreateCacheSubnetGroup</code> </p> </li> <li> <p> <code>ModifyCacheSubnetGroup</code> </p> </li> </ul>',
    ),
  ),
  v.metadata({ ref: 'CacheSubnetGroup' }),
)

export type CacheSubnetGroup = v.InferOutput<typeof CacheSubnetGroupSchema>

export const CreateCacheSubnetGroupResultSchema = v.pipe(
  v.partial(v.object({ CacheSubnetGroup: CacheSubnetGroupSchema })),
  v.metadata({ ref: 'CreateCacheSubnetGroupResult' }),
)

export type CreateCacheSubnetGroupResult = v.InferOutput<typeof CreateCacheSubnetGroupResultSchema>

export const CacheSubnetGroupAlreadyExistsFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CacheSubnetGroupAlreadyExistsFault' }),
)

export type CacheSubnetGroupAlreadyExistsFault = v.InferOutput<
  typeof CacheSubnetGroupAlreadyExistsFaultSchema
>

export const CacheSubnetGroupQuotaExceededFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CacheSubnetGroupQuotaExceededFault' }),
)

export type CacheSubnetGroupQuotaExceededFault = v.InferOutput<
  typeof CacheSubnetGroupQuotaExceededFaultSchema
>

export const CacheSubnetQuotaExceededFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CacheSubnetQuotaExceededFault' }),
)

export type CacheSubnetQuotaExceededFault = v.InferOutput<
  typeof CacheSubnetQuotaExceededFaultSchema
>

export const InvalidSubnetSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidSubnet' }))

export type InvalidSubnet = v.InferOutput<typeof InvalidSubnetSchema>

export const SubnetNotAllowedFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'SubnetNotAllowedFault' }),
)

export type SubnetNotAllowedFault = v.InferOutput<typeof SubnetNotAllowedFaultSchema>

export const GlobalReplicationGroupMemberSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ReplicationGroupId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The replication group id of the Global datastore member.'),
          ),
        ]),
        ReplicationGroupRegion: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The Amazon region of the Global datastore member.')),
        ]),
        Role: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('Indicates the role of the replication group, primary or secondary.'),
          ),
        ]),
        AutomaticFailover: v.intersect([
          AutomaticFailoverStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether automatic failover is enabled for the replication group.',
            ),
          ),
        ]),
        Status: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The status of the membership of the replication group.')),
        ]),
      }),
    ),
    v.description(
      'A member of a Global datastore. It contains the Replication Group Id, the Amazon region and the role of the replication group. ',
    ),
  ),
  v.metadata({ ref: 'GlobalReplicationGroupMember' }),
)

export type GlobalReplicationGroupMember = v.InferOutput<typeof GlobalReplicationGroupMemberSchema>

export const GlobalReplicationGroupMemberListSchema = v.pipe(
  v.array(v.intersect([GlobalReplicationGroupMemberSchema, v.any()])),
  v.metadata({ ref: 'GlobalReplicationGroupMemberList' }),
)

export type GlobalReplicationGroupMemberList = v.InferOutput<
  typeof GlobalReplicationGroupMemberListSchema
>

export const GlobalNodeGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        GlobalNodeGroupId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the global node group')),
        ]),
        Slots: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The keyspace for this node group')),
        ]),
      }),
    ),
    v.description('Indicates the slot configuration and global identifier for a slice group.'),
  ),
  v.metadata({ ref: 'GlobalNodeGroup' }),
)

export type GlobalNodeGroup = v.InferOutput<typeof GlobalNodeGroupSchema>

export const GlobalNodeGroupListSchema = v.pipe(
  v.array(v.intersect([GlobalNodeGroupSchema, v.any()])),
  v.metadata({ ref: 'GlobalNodeGroupList' }),
)

export type GlobalNodeGroupList = v.InferOutput<typeof GlobalNodeGroupListSchema>

export const GlobalReplicationGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        GlobalReplicationGroupId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the Global datastore')),
        ]),
        GlobalReplicationGroupDescription: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The optional description of the Global datastore')),
        ]),
        Status: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The status of the Global datastore')),
        ]),
        CacheNodeType: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The cache node type of the Global datastore')),
        ]),
        Engine: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The Elasticache engine. For Redis only.')),
        ]),
        EngineVersion: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The Elasticache Redis engine version.')),
        ]),
        Members: v.intersect([
          GlobalReplicationGroupMemberListSchema,
          v.pipe(
            v.any(),
            v.description('The replication groups that comprise the Global datastore.'),
          ),
        ]),
        ClusterEnabled: v.intersect([
          BooleanOptionalSchema,
          v.pipe(
            v.any(),
            v.description('A flag that indicates whether the Global datastore is cluster enabled.'),
          ),
        ]),
        GlobalNodeGroups: v.intersect([
          GlobalNodeGroupListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates the slot configuration and global identifier for each slice group.',
            ),
          ),
        ]),
        AuthTokenEnabled: v.intersect([
          BooleanOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A flag that enables using an <code>AuthToken</code> (password) when issuing Redis commands.</p> <p>Default: <code>false</code> </p>',
            ),
          ),
        ]),
        TransitEncryptionEnabled: v.intersect([
          BooleanOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A flag that enables in-transit encryption when set to true.</p> <p> <b>Required:</b> Only available when creating a replication group in an Amazon VPC using redis version <code>3.2.6</code>, <code>4.x</code> or later.</p>',
            ),
          ),
        ]),
        AtRestEncryptionEnabled: v.intersect([
          BooleanOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A flag that enables encryption at rest when set to <code>true</code>.</p> <p>You cannot modify the value of <code>AtRestEncryptionEnabled</code> after the replication group is created. To enable encryption at rest on a replication group you must set <code>AtRestEncryptionEnabled</code> to <code>true</code> when you create the replication group. </p> <p> <b>Required:</b> Only available when creating a replication group in an Amazon VPC using redis version <code>3.2.6</code>, <code>4.x</code> or later.</p>',
            ),
          ),
        ]),
        ARN: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The ARN (Amazon Resource Name) of the global replication group.'),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Consists of a primary cluster that accepts writes and an associated secondary cluster that resides in a different Amazon region. The secondary cluster accepts only reads. The primary cluster automatically replicates updates to the secondary cluster.</p> <ul> <li> <p>The <b>GlobalReplicationGroupIdSuffix</b> represents the name of the Global datastore, which is what you use to associate a secondary cluster.</p> </li> </ul>',
    ),
  ),
  v.metadata({ ref: 'GlobalReplicationGroup' }),
)

export type GlobalReplicationGroup = v.InferOutput<typeof GlobalReplicationGroupSchema>

export const CreateGlobalReplicationGroupResultSchema = v.pipe(
  v.partial(v.object({ GlobalReplicationGroup: GlobalReplicationGroupSchema })),
  v.metadata({ ref: 'CreateGlobalReplicationGroupResult' }),
)

export type CreateGlobalReplicationGroupResult = v.InferOutput<
  typeof CreateGlobalReplicationGroupResultSchema
>

export const GlobalReplicationGroupAlreadyExistsFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'GlobalReplicationGroupAlreadyExistsFault' }),
)

export type GlobalReplicationGroupAlreadyExistsFault = v.InferOutput<
  typeof GlobalReplicationGroupAlreadyExistsFaultSchema
>

export const ServiceLinkedRoleNotFoundFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceLinkedRoleNotFoundFault' }),
)

export type ServiceLinkedRoleNotFoundFault = v.InferOutput<
  typeof ServiceLinkedRoleNotFoundFaultSchema
>

export const CreateReplicationGroupResultSchema = v.pipe(
  v.partial(v.object({ ReplicationGroup: ReplicationGroupSchema })),
  v.metadata({ ref: 'CreateReplicationGroupResult' }),
)

export type CreateReplicationGroupResult = v.InferOutput<typeof CreateReplicationGroupResultSchema>

export const InvalidCacheClusterStateFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidCacheClusterStateFault' }),
)

export type InvalidCacheClusterStateFault = v.InferOutput<
  typeof InvalidCacheClusterStateFaultSchema
>

export const ReplicationGroupAlreadyExistsFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ReplicationGroupAlreadyExistsFault' }),
)

export type ReplicationGroupAlreadyExistsFault = v.InferOutput<
  typeof ReplicationGroupAlreadyExistsFaultSchema
>

export const InvalidUserGroupStateFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidUserGroupStateFault' }),
)

export type InvalidUserGroupStateFault = v.InferOutput<typeof InvalidUserGroupStateFaultSchema>

export const NodeGroupsPerReplicationGroupQuotaExceededFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NodeGroupsPerReplicationGroupQuotaExceededFault' }),
)

export type NodeGroupsPerReplicationGroupQuotaExceededFault = v.InferOutput<
  typeof NodeGroupsPerReplicationGroupQuotaExceededFaultSchema
>

export const GlobalReplicationGroupNotFoundFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'GlobalReplicationGroupNotFoundFault' }),
)

export type GlobalReplicationGroupNotFoundFault = v.InferOutput<
  typeof GlobalReplicationGroupNotFoundFaultSchema
>

export const InvalidGlobalReplicationGroupStateFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidGlobalReplicationGroupStateFault' }),
)

export type InvalidGlobalReplicationGroupStateFault = v.InferOutput<
  typeof InvalidGlobalReplicationGroupStateFaultSchema
>

export const CreateSnapshotResultSchema = v.pipe(
  v.partial(v.object({ Snapshot: SnapshotSchema })),
  v.metadata({ ref: 'CreateSnapshotResult' }),
)

export type CreateSnapshotResult = v.InferOutput<typeof CreateSnapshotResultSchema>

export const SnapshotFeatureNotSupportedFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'SnapshotFeatureNotSupportedFault' }),
)

export type SnapshotFeatureNotSupportedFault = v.InferOutput<
  typeof SnapshotFeatureNotSupportedFaultSchema
>

export const EngineTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z]*/)),
  v.metadata({ ref: 'EngineType' }),
)

export type EngineType = v.InferOutput<typeof EngineTypeSchema>

export const AuthenticationTypeSchema = v.pipe(
  v.picklist(['password', 'no-password', 'iam']),
  v.metadata({ ref: 'AuthenticationType' }),
)

export type AuthenticationType = v.InferOutput<typeof AuthenticationTypeSchema>

export const AuthenticationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Type: v.intersect([
          AuthenticationTypeSchema,
          v.pipe(
            v.any(),
            v.description('Indicates whether the user requires a password to authenticate.'),
          ),
        ]),
        PasswordCount: v.intersect([
          IntegerOptionalSchema,
          v.pipe(
            v.any(),
            v.description('The number of passwords belonging to the user. The maximum is two.'),
          ),
        ]),
      }),
    ),
    v.description('Indicates whether the user requires a password to authenticate.'),
  ),
  v.metadata({ ref: 'Authentication' }),
)

export type Authentication = v.InferOutput<typeof AuthenticationSchema>

export const UserSchema = v.pipe(
  v.partial(
    v.object({
      UserId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID of the user.'))]),
      UserName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The username of the user.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Indicates the user status. Can be "active", "modifying" or "deleting".'),
        ),
      ]),
      Engine: v.intersect([
        EngineTypeSchema,
        v.pipe(v.any(), v.description('The current supported value is Redis.')),
      ]),
      MinimumEngineVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The minimum engine version required, which is Redis 6.0')),
      ]),
      AccessString: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Access permissions string used for this user.')),
      ]),
      UserGroupIds: v.intersect([
        UserGroupIdListSchema,
        v.pipe(v.any(), v.description('Returns a list of the user group IDs the user belongs to.')),
      ]),
      Authentication: v.intersect([
        AuthenticationSchema,
        v.pipe(
          v.any(),
          v.description('Denotes whether the user requires a password to authenticate.'),
        ),
      ]),
      ARN: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the user.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const InputAuthenticationTypeSchema = v.pipe(
  v.picklist(['password', 'no-password-required', 'iam']),
  v.metadata({ ref: 'InputAuthenticationType' }),
)

export type InputAuthenticationType = v.InferOutput<typeof InputAuthenticationTypeSchema>

export const PasswordListInputSchema = v.pipe(
  v.pipe(v.array(StringSchema), v.minLength(1)),
  v.metadata({ ref: 'PasswordListInput' }),
)

export type PasswordListInput = v.InferOutput<typeof PasswordListInputSchema>

export const UserAlreadyExistsFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UserAlreadyExistsFault' }),
)

export type UserAlreadyExistsFault = v.InferOutput<typeof UserAlreadyExistsFaultSchema>

export const UserQuotaExceededFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UserQuotaExceededFault' }),
)

export type UserQuotaExceededFault = v.InferOutput<typeof UserQuotaExceededFaultSchema>

export const DuplicateUserNameFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DuplicateUserNameFault' }),
)

export type DuplicateUserNameFault = v.InferOutput<typeof DuplicateUserNameFaultSchema>

export const UserIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z0-9\-]*/), v.minCodePoints(1)),
  v.metadata({ ref: 'UserId' }),
)

export type UserId = v.InferOutput<typeof UserIdSchema>

export const UserIdListSchema = v.pipe(v.array(UserIdSchema), v.metadata({ ref: 'UserIdList' }))

export type UserIdList = v.InferOutput<typeof UserIdListSchema>

export const UserGroupPendingChangesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        UserIdsToRemove: v.intersect([
          UserIdListSchema,
          v.pipe(v.any(), v.description('The list of user IDs to remove.')),
        ]),
        UserIdsToAdd: v.intersect([
          UserIdListSchema,
          v.pipe(v.any(), v.description('The list of user IDs to add.')),
        ]),
      }),
    ),
    v.description('Returns the updates being applied to the user group.'),
  ),
  v.metadata({ ref: 'UserGroupPendingChanges' }),
)

export type UserGroupPendingChanges = v.InferOutput<typeof UserGroupPendingChangesSchema>

export const UGReplicationGroupIdListSchema = v.pipe(
  v.array(StringSchema),
  v.metadata({ ref: 'UGReplicationGroupIdList' }),
)

export type UGReplicationGroupIdList = v.InferOutput<typeof UGReplicationGroupIdListSchema>

export const UserGroupSchema = v.pipe(
  v.partial(
    v.object({
      UserGroupId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the user group.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates user group status. Can be "creating", "active", "modifying", "deleting".',
          ),
        ),
      ]),
      Engine: v.intersect([
        EngineTypeSchema,
        v.pipe(v.any(), v.description('The current supported value is Redis. ')),
      ]),
      UserIds: v.intersect([
        UserIdListSchema,
        v.pipe(v.any(), v.description('The list of user IDs that belong to the user group.')),
      ]),
      MinimumEngineVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The minimum engine version required, which is Redis 6.0')),
      ]),
      PendingChanges: v.intersect([
        UserGroupPendingChangesSchema,
        v.pipe(v.any(), v.description('A list of updates being applied to the user group.')),
      ]),
      ReplicationGroups: v.intersect([
        UGReplicationGroupIdListSchema,
        v.pipe(
          v.any(),
          v.description('A list of replication groups that the user group can access.'),
        ),
      ]),
      ARN: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the user group.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UserGroup' }),
)

export type UserGroup = v.InferOutput<typeof UserGroupSchema>

export const UserGroupAlreadyExistsFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UserGroupAlreadyExistsFault' }),
)

export type UserGroupAlreadyExistsFault = v.InferOutput<typeof UserGroupAlreadyExistsFaultSchema>

export const DefaultUserRequiredSchema = v.pipe(v.any(), v.metadata({ ref: 'DefaultUserRequired' }))

export type DefaultUserRequired = v.InferOutput<typeof DefaultUserRequiredSchema>

export const UserGroupQuotaExceededFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UserGroupQuotaExceededFault' }),
)

export type UserGroupQuotaExceededFault = v.InferOutput<typeof UserGroupQuotaExceededFaultSchema>

export const DecreaseNodeGroupsInGlobalReplicationGroupResultSchema = v.pipe(
  v.partial(v.object({ GlobalReplicationGroup: GlobalReplicationGroupSchema })),
  v.metadata({ ref: 'DecreaseNodeGroupsInGlobalReplicationGroupResult' }),
)

export type DecreaseNodeGroupsInGlobalReplicationGroupResult = v.InferOutput<
  typeof DecreaseNodeGroupsInGlobalReplicationGroupResultSchema
>

export const DecreaseReplicaCountResultSchema = v.pipe(
  v.partial(v.object({ ReplicationGroup: ReplicationGroupSchema })),
  v.metadata({ ref: 'DecreaseReplicaCountResult' }),
)

export type DecreaseReplicaCountResult = v.InferOutput<typeof DecreaseReplicaCountResultSchema>

export const PreferredAvailabilityZoneListSchema = v.pipe(
  v.array(v.intersect([StringSchema, v.any()])),
  v.metadata({ ref: 'PreferredAvailabilityZoneList' }),
)

export type PreferredAvailabilityZoneList = v.InferOutput<
  typeof PreferredAvailabilityZoneListSchema
>

export const PreferredOutpostArnListSchema = v.pipe(
  v.array(v.intersect([StringSchema, v.any()])),
  v.metadata({ ref: 'PreferredOutpostArnList' }),
)

export type PreferredOutpostArnList = v.InferOutput<typeof PreferredOutpostArnListSchema>

export const ConfigureShardSchema = v.pipe(
  v.pipe(
    v.object({
      NodeGroupId: v.intersect([
        AllowedNodeGroupIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The 4-digit id for the node group you are configuring. For Redis (cluster mode disabled) replication groups, the node group id is always 0001. To find a Redis (cluster mode enabled)'s node group's (shard's) id, see <a href=\"https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/shard-find-id.html\">Finding a Shard's Id</a>.",
          ),
        ),
      ]),
      NewReplicaCount: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of replicas you want in this node group at the end of this operation. The maximum value for <code>NewReplicaCount</code> is 5. The minimum value depends upon the type of Redis replication group you are working with.</p> <p>The minimum number of replicas in a shard or replication group is:</p> <ul> <li> <p>Redis (cluster mode disabled)</p> <ul> <li> <p>If Multi-AZ: 1</p> </li> <li> <p>If Multi-AZ: 0</p> </li> </ul> </li> <li> <p>Redis (cluster mode enabled): 0 (though you will not be able to failover to a replica if your primary node fails)</p> </li> </ul>',
          ),
        ),
      ]),
      PreferredAvailabilityZones: v.optional(
        v.intersect([
          PreferredAvailabilityZoneListSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of <code>PreferredAvailabilityZone</code> strings that specify which availability zones the replication group's nodes are to be in. The nummber of <code>PreferredAvailabilityZone</code> values must equal the value of <code>NewReplicaCount</code> plus 1 to account for the primary node. If this member of <code>ReplicaConfiguration</code> is omitted, ElastiCache for Redis selects the availability zone for each of the replicas.",
            ),
          ),
        ]),
      ),
      PreferredOutpostArns: v.optional(
        v.intersect([
          PreferredOutpostArnListSchema,
          v.pipe(v.any(), v.description('The outpost ARNs in which the cache cluster is created.')),
        ]),
      ),
    }),
    v.description(
      'Node group (shard) configuration options when adding or removing replicas. Each node group (shard) configuration has the following members: NodeGroupId, NewReplicaCount, and PreferredAvailabilityZones. ',
    ),
  ),
  v.metadata({ ref: 'ConfigureShard' }),
)

export type ConfigureShard = v.InferOutput<typeof ConfigureShardSchema>

export const NoOperationFaultSchema = v.pipe(v.any(), v.metadata({ ref: 'NoOperationFault' }))

export type NoOperationFault = v.InferOutput<typeof NoOperationFaultSchema>

export const DeleteCacheClusterResultSchema = v.pipe(
  v.partial(v.object({ CacheCluster: CacheClusterSchema })),
  v.metadata({ ref: 'DeleteCacheClusterResult' }),
)

export type DeleteCacheClusterResult = v.InferOutput<typeof DeleteCacheClusterResultSchema>

export const CacheSubnetGroupInUseSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CacheSubnetGroupInUse' }),
)

export type CacheSubnetGroupInUse = v.InferOutput<typeof CacheSubnetGroupInUseSchema>

export const DeleteGlobalReplicationGroupResultSchema = v.pipe(
  v.partial(v.object({ GlobalReplicationGroup: GlobalReplicationGroupSchema })),
  v.metadata({ ref: 'DeleteGlobalReplicationGroupResult' }),
)

export type DeleteGlobalReplicationGroupResult = v.InferOutput<
  typeof DeleteGlobalReplicationGroupResultSchema
>

export const DeleteReplicationGroupResultSchema = v.pipe(
  v.partial(v.object({ ReplicationGroup: ReplicationGroupSchema })),
  v.metadata({ ref: 'DeleteReplicationGroupResult' }),
)

export type DeleteReplicationGroupResult = v.InferOutput<typeof DeleteReplicationGroupResultSchema>

export const DeleteSnapshotResultSchema = v.pipe(
  v.partial(v.object({ Snapshot: SnapshotSchema })),
  v.metadata({ ref: 'DeleteSnapshotResult' }),
)

export type DeleteSnapshotResult = v.InferOutput<typeof DeleteSnapshotResultSchema>

export const InvalidUserStateFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidUserStateFault' }),
)

export type InvalidUserStateFault = v.InferOutput<typeof InvalidUserStateFaultSchema>

export const DefaultUserAssociatedToUserGroupFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DefaultUserAssociatedToUserGroupFault' }),
)

export type DefaultUserAssociatedToUserGroupFault = v.InferOutput<
  typeof DefaultUserAssociatedToUserGroupFaultSchema
>

export const CacheClusterListSchema = v.pipe(
  v.array(v.intersect([CacheClusterSchema, v.any()])),
  v.metadata({ ref: 'CacheClusterList' }),
)

export type CacheClusterList = v.InferOutput<typeof CacheClusterListSchema>

export const CacheClusterMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Marker: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('Provides an identifier to allow retrieval of paginated results.'),
          ),
        ]),
        CacheClusters: v.intersect([
          CacheClusterListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of clusters. Each item in the list contains detailed information about one cluster.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>DescribeCacheClusters</code> operation.'),
  ),
  v.metadata({ ref: 'CacheClusterMessage' }),
)

export type CacheClusterMessage = v.InferOutput<typeof CacheClusterMessageSchema>

export const CacheEngineVersionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Engine: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the cache engine.')),
        ]),
        EngineVersion: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The version number of the cache engine.')),
        ]),
        CacheParameterGroupFamily: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the cache parameter group family associated with this cache engine.</p> <p>Valid values are: <code>memcached1.4</code> | <code>memcached1.5</code> | <code>memcached1.6</code> | <code>redis2.6</code> | <code>redis2.8</code> | <code>redis3.2</code> | <code>redis4.0</code> | <code>redis5.0</code> | <code>redis6.x</code> | <code>redis7</code> </p>',
            ),
          ),
        ]),
        CacheEngineDescription: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The description of the cache engine.')),
        ]),
        CacheEngineVersionDescription: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The description of the cache engine version.')),
        ]),
      }),
    ),
    v.description('Provides all of the details about a particular cache engine version.'),
  ),
  v.metadata({ ref: 'CacheEngineVersion' }),
)

export type CacheEngineVersion = v.InferOutput<typeof CacheEngineVersionSchema>

export const CacheEngineVersionListSchema = v.pipe(
  v.array(v.intersect([CacheEngineVersionSchema, v.any()])),
  v.metadata({ ref: 'CacheEngineVersionList' }),
)

export type CacheEngineVersionList = v.InferOutput<typeof CacheEngineVersionListSchema>

export const CacheEngineVersionMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Marker: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('Provides an identifier to allow retrieval of paginated results.'),
          ),
        ]),
        CacheEngineVersions: v.intersect([
          CacheEngineVersionListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of cache engine version details. Each element in the list contains detailed information about one cache engine version.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a <a>DescribeCacheEngineVersions</a> operation.'),
  ),
  v.metadata({ ref: 'CacheEngineVersionMessage' }),
)

export type CacheEngineVersionMessage = v.InferOutput<typeof CacheEngineVersionMessageSchema>

export const CacheParameterGroupListSchema = v.pipe(
  v.array(v.intersect([CacheParameterGroupSchema, v.any()])),
  v.metadata({ ref: 'CacheParameterGroupList' }),
)

export type CacheParameterGroupList = v.InferOutput<typeof CacheParameterGroupListSchema>

export const CacheParameterGroupsMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Marker: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('Provides an identifier to allow retrieval of paginated results.'),
          ),
        ]),
        CacheParameterGroups: v.intersect([
          CacheParameterGroupListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of cache parameter groups. Each element in the list contains detailed information about one cache parameter group.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Represents the output of a <code>DescribeCacheParameterGroups</code> operation.',
    ),
  ),
  v.metadata({ ref: 'CacheParameterGroupsMessage' }),
)

export type CacheParameterGroupsMessage = v.InferOutput<typeof CacheParameterGroupsMessageSchema>

export const ChangeTypeSchema = v.pipe(
  v.picklist(['immediate', 'requires-reboot']),
  v.metadata({ ref: 'ChangeType' }),
)

export type ChangeType = v.InferOutput<typeof ChangeTypeSchema>

export const ParameterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ParameterName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the parameter.')),
        ]),
        ParameterValue: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The value of the parameter.')),
        ]),
        Description: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('A description of the parameter.')),
        ]),
        Source: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The source of the parameter.')),
        ]),
        DataType: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The valid data type for the parameter.')),
        ]),
        AllowedValues: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The valid range of values for the parameter.')),
        ]),
        IsModifiable: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed.',
            ),
          ),
        ]),
        MinimumEngineVersion: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The earliest cache engine version to which the parameter can apply.'),
          ),
        ]),
        ChangeType: v.intersect([
          ChangeTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether a change to the parameter is applied immediately or requires a reboot for the change to be applied. You can force a reboot or wait until the next maintenance window\'s reboot. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.Rebooting.html">Rebooting a Cluster</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes an individual setting that controls some aspect of ElastiCache behavior.',
    ),
  ),
  v.metadata({ ref: 'Parameter' }),
)

export type Parameter = v.InferOutput<typeof ParameterSchema>

export const ParametersListSchema = v.pipe(
  v.array(v.intersect([ParameterSchema, v.any()])),
  v.metadata({ ref: 'ParametersList' }),
)

export type ParametersList = v.InferOutput<typeof ParametersListSchema>

export const CacheNodeTypeSpecificValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CacheNodeType: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The cache node type for which this value applies.')),
        ]),
        Value: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The value for the cache node type.')),
        ]),
      }),
    ),
    v.description('A value that applies only to a certain cache node type.'),
  ),
  v.metadata({ ref: 'CacheNodeTypeSpecificValue' }),
)

export type CacheNodeTypeSpecificValue = v.InferOutput<typeof CacheNodeTypeSpecificValueSchema>

export const CacheNodeTypeSpecificValueListSchema = v.pipe(
  v.array(v.intersect([CacheNodeTypeSpecificValueSchema, v.any()])),
  v.metadata({ ref: 'CacheNodeTypeSpecificValueList' }),
)

export type CacheNodeTypeSpecificValueList = v.InferOutput<
  typeof CacheNodeTypeSpecificValueListSchema
>

export const CacheNodeTypeSpecificParameterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ParameterName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the parameter.')),
        ]),
        Description: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('A description of the parameter.')),
        ]),
        Source: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The source of the parameter value.')),
        ]),
        DataType: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The valid data type for the parameter.')),
        ]),
        AllowedValues: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The valid range of values for the parameter.')),
        ]),
        IsModifiable: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed.',
            ),
          ),
        ]),
        MinimumEngineVersion: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The earliest cache engine version to which the parameter can apply.'),
          ),
        ]),
        CacheNodeTypeSpecificValues: v.intersect([
          CacheNodeTypeSpecificValueListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of cache node types and their corresponding values for this parameter.',
            ),
          ),
        ]),
        ChangeType: v.intersect([
          ChangeTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether a change to the parameter is applied immediately or requires a reboot for the change to be applied. You can force a reboot or wait until the next maintenance window\'s reboot. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.Rebooting.html">Rebooting a Cluster</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A parameter that has a different value for each cache node type it is applied to. For example, in a Redis cluster, a <code>cache.m1.large</code> cache node type would have a larger <code>maxmemory</code> value than a <code>cache.m1.small</code> type.',
    ),
  ),
  v.metadata({ ref: 'CacheNodeTypeSpecificParameter' }),
)

export type CacheNodeTypeSpecificParameter = v.InferOutput<
  typeof CacheNodeTypeSpecificParameterSchema
>

export const CacheNodeTypeSpecificParametersListSchema = v.pipe(
  v.array(v.intersect([CacheNodeTypeSpecificParameterSchema, v.any()])),
  v.metadata({ ref: 'CacheNodeTypeSpecificParametersList' }),
)

export type CacheNodeTypeSpecificParametersList = v.InferOutput<
  typeof CacheNodeTypeSpecificParametersListSchema
>

export const CacheParameterGroupDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Marker: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('Provides an identifier to allow retrieval of paginated results.'),
          ),
        ]),
        Parameters: v.intersect([
          ParametersListSchema,
          v.pipe(v.any(), v.description('A list of <a>Parameter</a> instances.')),
        ]),
        CacheNodeTypeSpecificParameters: v.intersect([
          CacheNodeTypeSpecificParametersListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of parameters specific to a particular cache node type. Each element in the list contains detailed information about one parameter.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>DescribeCacheParameters</code> operation.'),
  ),
  v.metadata({ ref: 'CacheParameterGroupDetails' }),
)

export type CacheParameterGroupDetails = v.InferOutput<typeof CacheParameterGroupDetailsSchema>

export const CacheSecurityGroupsSchema = v.pipe(
  v.array(v.intersect([CacheSecurityGroupSchema, v.any()])),
  v.metadata({ ref: 'CacheSecurityGroups' }),
)

export type CacheSecurityGroups = v.InferOutput<typeof CacheSecurityGroupsSchema>

export const CacheSecurityGroupMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Marker: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('Provides an identifier to allow retrieval of paginated results.'),
          ),
        ]),
        CacheSecurityGroups: v.intersect([
          CacheSecurityGroupsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of cache security groups. Each element in the list contains detailed information about one group.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>DescribeCacheSecurityGroups</code> operation.'),
  ),
  v.metadata({ ref: 'CacheSecurityGroupMessage' }),
)

export type CacheSecurityGroupMessage = v.InferOutput<typeof CacheSecurityGroupMessageSchema>

export const CacheSubnetGroupsSchema = v.pipe(
  v.array(v.intersect([CacheSubnetGroupSchema, v.any()])),
  v.metadata({ ref: 'CacheSubnetGroups' }),
)

export type CacheSubnetGroups = v.InferOutput<typeof CacheSubnetGroupsSchema>

export const CacheSubnetGroupMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Marker: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('Provides an identifier to allow retrieval of paginated results.'),
          ),
        ]),
        CacheSubnetGroups: v.intersect([
          CacheSubnetGroupsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of cache subnet groups. Each element in the list contains detailed information about one group.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>DescribeCacheSubnetGroups</code> operation.'),
  ),
  v.metadata({ ref: 'CacheSubnetGroupMessage' }),
)

export type CacheSubnetGroupMessage = v.InferOutput<typeof CacheSubnetGroupMessageSchema>

export const EngineDefaultsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CacheParameterGroupFamily: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the name of the cache parameter group family to which the engine default parameters apply.</p> <p>Valid values are: <code>memcached1.4</code> | <code>memcached1.5</code> | <code>memcached1.6</code> | <code>redis2.6</code> | <code>redis2.8</code> | <code>redis3.2</code> | <code>redis4.0</code> | <code>redis5.0</code> | <code>redis6.0</code> | <code>redis6.x</code> | <code>redis7</code> </p>',
            ),
          ),
        ]),
        Marker: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('Provides an identifier to allow retrieval of paginated results.'),
          ),
        ]),
        Parameters: v.intersect([
          ParametersListSchema,
          v.pipe(v.any(), v.description('Contains a list of engine default parameters.')),
        ]),
        CacheNodeTypeSpecificParameters: v.intersect([
          CacheNodeTypeSpecificParametersListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of parameters specific to a particular cache node type. Each element in the list contains detailed information about one parameter.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Represents the output of a <code>DescribeEngineDefaultParameters</code> operation.',
    ),
  ),
  v.metadata({ ref: 'EngineDefaults' }),
)

export type EngineDefaults = v.InferOutput<typeof EngineDefaultsSchema>

export const DescribeEngineDefaultParametersResultSchema = v.pipe(
  v.partial(v.object({ EngineDefaults: EngineDefaultsSchema })),
  v.metadata({ ref: 'DescribeEngineDefaultParametersResult' }),
)

export type DescribeEngineDefaultParametersResult = v.InferOutput<
  typeof DescribeEngineDefaultParametersResultSchema
>

export const SourceTypeSchema = v.pipe(
  v.picklist([
    'cache-cluster',
    'cache-parameter-group',
    'cache-security-group',
    'cache-subnet-group',
    'replication-group',
    'user',
    'user-group',
  ]),
  v.metadata({ ref: 'SourceType' }),
)

export type SourceType = v.InferOutput<typeof SourceTypeSchema>

export const EventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SourceIdentifier: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier for the source of the event. For example, if the event occurred at the cluster level, the identifier would be the name of the cluster.',
            ),
          ),
        ]),
        SourceType: v.intersect([
          SourceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the origin of this event - a cluster, a parameter group, a security group, etc.',
            ),
          ),
        ]),
        Message: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The text of the event.')),
        ]),
        Date: v.intersect([
          TStampSchema,
          v.pipe(v.any(), v.description('The date and time when the event occurred.')),
        ]),
      }),
    ),
    v.description(
      'Represents a single occurrence of something interesting within the system. Some examples of events are creating a cluster, adding or removing a cache node, or rebooting a node.',
    ),
  ),
  v.metadata({ ref: 'Event' }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const EventListSchema = v.pipe(
  v.array(v.intersect([EventSchema, v.any()])),
  v.metadata({ ref: 'EventList' }),
)

export type EventList = v.InferOutput<typeof EventListSchema>

export const EventsMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Marker: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('Provides an identifier to allow retrieval of paginated results.'),
          ),
        ]),
        Events: v.intersect([
          EventListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of events. Each element in the list contains detailed information about one event.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>DescribeEvents</code> operation.'),
  ),
  v.metadata({ ref: 'EventsMessage' }),
)

export type EventsMessage = v.InferOutput<typeof EventsMessageSchema>

export const GlobalReplicationGroupListSchema = v.pipe(
  v.array(v.intersect([GlobalReplicationGroupSchema, v.any()])),
  v.metadata({ ref: 'GlobalReplicationGroupList' }),
)

export type GlobalReplicationGroupList = v.InferOutput<typeof GlobalReplicationGroupListSchema>

export const DescribeGlobalReplicationGroupsResultSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by MaxRecords. &gt;',
          ),
        ),
      ]),
      GlobalReplicationGroups: v.intersect([
        GlobalReplicationGroupListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates the slot configuration and global identifier for each slice group.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeGlobalReplicationGroupsResult' }),
)

export type DescribeGlobalReplicationGroupsResult = v.InferOutput<
  typeof DescribeGlobalReplicationGroupsResultSchema
>

export const ReplicationGroupListSchema = v.pipe(
  v.array(v.intersect([ReplicationGroupSchema, v.any()])),
  v.metadata({ ref: 'ReplicationGroupList' }),
)

export type ReplicationGroupList = v.InferOutput<typeof ReplicationGroupListSchema>

export const ReplicationGroupMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Marker: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('Provides an identifier to allow retrieval of paginated results.'),
          ),
        ]),
        ReplicationGroups: v.intersect([
          ReplicationGroupListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of replication groups. Each item in the list contains detailed information about one replication group.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>DescribeReplicationGroups</code> operation.'),
  ),
  v.metadata({ ref: 'ReplicationGroupMessage' }),
)

export type ReplicationGroupMessage = v.InferOutput<typeof ReplicationGroupMessageSchema>

export const RecurringChargeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RecurringChargeAmount: v.intersect([
          DoubleSchema,
          v.pipe(v.any(), v.description('The monetary amount of the recurring charge.')),
        ]),
        RecurringChargeFrequency: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The frequency of the recurring charge.')),
        ]),
      }),
    ),
    v.description(
      'Contains the specific price and frequency of a recurring charges for a reserved cache node, or for a reserved cache node offering.',
    ),
  ),
  v.metadata({ ref: 'RecurringCharge' }),
)

export type RecurringCharge = v.InferOutput<typeof RecurringChargeSchema>

export const RecurringChargeListSchema = v.pipe(
  v.array(v.intersect([RecurringChargeSchema, v.any()])),
  v.metadata({ ref: 'RecurringChargeList' }),
)

export type RecurringChargeList = v.InferOutput<typeof RecurringChargeListSchema>

export const ReservedCacheNodeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ReservedCacheNodeId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The unique identifier for the reservation.')),
        ]),
        ReservedCacheNodesOfferingId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The offering identifier.')),
        ]),
        CacheNodeType: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The cache node type for the reserved cache nodes.</p> <p>The following node types are supported by ElastiCache. Generally speaking, the current generation types provide more memory and computational power at lower cost when compared to their equivalent previous generation counterparts.</p> <ul> <li> <p>General purpose:</p> <ul> <li> <p>Current generation: </p> <p> <b>M6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward): <code>cache.m6g.large</code>, <code>cache.m6g.xlarge</code>, <code>cache.m6g.2xlarge</code>, <code>cache.m6g.4xlarge</code>, <code>cache.m6g.8xlarge</code>, <code>cache.m6g.12xlarge</code>, <code>cache.m6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>M5 node types:</b> <code>cache.m5.large</code>, <code>cache.m5.xlarge</code>, <code>cache.m5.2xlarge</code>, <code>cache.m5.4xlarge</code>, <code>cache.m5.12xlarge</code>, <code>cache.m5.24xlarge</code> </p> <p> <b>M4 node types:</b> <code>cache.m4.large</code>, <code>cache.m4.xlarge</code>, <code>cache.m4.2xlarge</code>, <code>cache.m4.4xlarge</code>, <code>cache.m4.10xlarge</code> </p> <p> <b>T4g node types</b> (available only for Redis engine version 5.0.6 onward and Memcached engine version 1.5.16 onward): <code>cache.t4g.micro</code>, <code>cache.t4g.small</code>, <code>cache.t4g.medium</code> </p> <p> <b>T3 node types:</b> <code>cache.t3.micro</code>, <code>cache.t3.small</code>, <code>cache.t3.medium</code> </p> <p> <b>T2 node types:</b> <code>cache.t2.micro</code>, <code>cache.t2.small</code>, <code>cache.t2.medium</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>T1 node types:</b> <code>cache.t1.micro</code> </p> <p> <b>M1 node types:</b> <code>cache.m1.small</code>, <code>cache.m1.medium</code>, <code>cache.m1.large</code>, <code>cache.m1.xlarge</code> </p> <p> <b>M3 node types:</b> <code>cache.m3.medium</code>, <code>cache.m3.large</code>, <code>cache.m3.xlarge</code>, <code>cache.m3.2xlarge</code> </p> </li> </ul> </li> <li> <p>Compute optimized:</p> <ul> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>C1 node types:</b> <code>cache.c1.xlarge</code> </p> </li> </ul> </li> <li> <p>Memory optimized:</p> <ul> <li> <p>Current generation: </p> <p> <b>R6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward).</p> <p> <code>cache.r6g.large</code>, <code>cache.r6g.xlarge</code>, <code>cache.r6g.2xlarge</code>, <code>cache.r6g.4xlarge</code>, <code>cache.r6g.8xlarge</code>, <code>cache.r6g.12xlarge</code>, <code>cache.r6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>R5 node types:</b> <code>cache.r5.large</code>, <code>cache.r5.xlarge</code>, <code>cache.r5.2xlarge</code>, <code>cache.r5.4xlarge</code>, <code>cache.r5.12xlarge</code>, <code>cache.r5.24xlarge</code> </p> <p> <b>R4 node types:</b> <code>cache.r4.large</code>, <code>cache.r4.xlarge</code>, <code>cache.r4.2xlarge</code>, <code>cache.r4.4xlarge</code>, <code>cache.r4.8xlarge</code>, <code>cache.r4.16xlarge</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>M2 node types:</b> <code>cache.m2.xlarge</code>, <code>cache.m2.2xlarge</code>, <code>cache.m2.4xlarge</code> </p> <p> <b>R3 node types:</b> <code>cache.r3.large</code>, <code>cache.r3.xlarge</code>, <code>cache.r3.2xlarge</code>, <code>cache.r3.4xlarge</code>, <code>cache.r3.8xlarge</code> </p> </li> </ul> </li> </ul> <p> <b>Additional node type info</b> </p> <ul> <li> <p>All current generation instance types are created in Amazon VPC by default.</p> </li> <li> <p>Redis append-only files (AOF) are not supported for T1 or T2 instances.</p> </li> <li> <p>Redis Multi-AZ with automatic failover is not supported on T1 instances.</p> </li> <li> <p>Redis configuration variables <code>appendonly</code> and <code>appendfsync</code> are not supported on Redis version 2.8.22 and later.</p> </li> </ul>',
            ),
          ),
        ]),
        StartTime: v.intersect([
          TStampSchema,
          v.pipe(v.any(), v.description('The time the reservation started.')),
        ]),
        Duration: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The duration of the reservation in seconds.')),
        ]),
        FixedPrice: v.intersect([
          DoubleSchema,
          v.pipe(v.any(), v.description('The fixed price charged for this reserved cache node.')),
        ]),
        UsagePrice: v.intersect([
          DoubleSchema,
          v.pipe(v.any(), v.description('The hourly price charged for this reserved cache node.')),
        ]),
        CacheNodeCount: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The number of cache nodes that have been reserved.')),
        ]),
        ProductDescription: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The description of the reserved cache node.')),
        ]),
        OfferingType: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The offering type of this reserved cache node.')),
        ]),
        State: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The state of the reserved cache node.')),
        ]),
        RecurringCharges: v.intersect([
          RecurringChargeListSchema,
          v.pipe(
            v.any(),
            v.description('The recurring price charged to run this reserved cache node.'),
          ),
        ]),
        ReservationARN: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Amazon Resource Name (ARN) of the reserved cache node.</p> <p>Example: <code>arn:aws:elasticache:us-east-1:123456789012:reserved-instance:ri-2017-03-27-08-33-25-582</code> </p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Represents the output of a <code>PurchaseReservedCacheNodesOffering</code> operation.',
    ),
  ),
  v.metadata({ ref: 'ReservedCacheNode' }),
)

export type ReservedCacheNode = v.InferOutput<typeof ReservedCacheNodeSchema>

export const ReservedCacheNodeListSchema = v.pipe(
  v.array(v.intersect([ReservedCacheNodeSchema, v.any()])),
  v.metadata({ ref: 'ReservedCacheNodeList' }),
)

export type ReservedCacheNodeList = v.InferOutput<typeof ReservedCacheNodeListSchema>

export const ReservedCacheNodeMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Marker: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('Provides an identifier to allow retrieval of paginated results.'),
          ),
        ]),
        ReservedCacheNodes: v.intersect([
          ReservedCacheNodeListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of reserved cache nodes. Each element in the list contains detailed information about one node.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>DescribeReservedCacheNodes</code> operation.'),
  ),
  v.metadata({ ref: 'ReservedCacheNodeMessage' }),
)

export type ReservedCacheNodeMessage = v.InferOutput<typeof ReservedCacheNodeMessageSchema>

export const ReservedCacheNodesOfferingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ReservedCacheNodesOfferingId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('A unique identifier for the reserved cache node offering.'),
          ),
        ]),
        CacheNodeType: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The cache node type for the reserved cache node.</p> <p>The following node types are supported by ElastiCache. Generally speaking, the current generation types provide more memory and computational power at lower cost when compared to their equivalent previous generation counterparts.</p> <ul> <li> <p>General purpose:</p> <ul> <li> <p>Current generation: </p> <p> <b>M6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward): <code>cache.m6g.large</code>, <code>cache.m6g.xlarge</code>, <code>cache.m6g.2xlarge</code>, <code>cache.m6g.4xlarge</code>, <code>cache.m6g.8xlarge</code>, <code>cache.m6g.12xlarge</code>, <code>cache.m6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>M5 node types:</b> <code>cache.m5.large</code>, <code>cache.m5.xlarge</code>, <code>cache.m5.2xlarge</code>, <code>cache.m5.4xlarge</code>, <code>cache.m5.12xlarge</code>, <code>cache.m5.24xlarge</code> </p> <p> <b>M4 node types:</b> <code>cache.m4.large</code>, <code>cache.m4.xlarge</code>, <code>cache.m4.2xlarge</code>, <code>cache.m4.4xlarge</code>, <code>cache.m4.10xlarge</code> </p> <p> <b>T4g node types</b> (available only for Redis engine version 5.0.6 onward and Memcached engine version 1.5.16 onward): <code>cache.t4g.micro</code>, <code>cache.t4g.small</code>, <code>cache.t4g.medium</code> </p> <p> <b>T3 node types:</b> <code>cache.t3.micro</code>, <code>cache.t3.small</code>, <code>cache.t3.medium</code> </p> <p> <b>T2 node types:</b> <code>cache.t2.micro</code>, <code>cache.t2.small</code>, <code>cache.t2.medium</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>T1 node types:</b> <code>cache.t1.micro</code> </p> <p> <b>M1 node types:</b> <code>cache.m1.small</code>, <code>cache.m1.medium</code>, <code>cache.m1.large</code>, <code>cache.m1.xlarge</code> </p> <p> <b>M3 node types:</b> <code>cache.m3.medium</code>, <code>cache.m3.large</code>, <code>cache.m3.xlarge</code>, <code>cache.m3.2xlarge</code> </p> </li> </ul> </li> <li> <p>Compute optimized:</p> <ul> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>C1 node types:</b> <code>cache.c1.xlarge</code> </p> </li> </ul> </li> <li> <p>Memory optimized:</p> <ul> <li> <p>Current generation: </p> <p> <b>R6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward).</p> <p> <code>cache.r6g.large</code>, <code>cache.r6g.xlarge</code>, <code>cache.r6g.2xlarge</code>, <code>cache.r6g.4xlarge</code>, <code>cache.r6g.8xlarge</code>, <code>cache.r6g.12xlarge</code>, <code>cache.r6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>R5 node types:</b> <code>cache.r5.large</code>, <code>cache.r5.xlarge</code>, <code>cache.r5.2xlarge</code>, <code>cache.r5.4xlarge</code>, <code>cache.r5.12xlarge</code>, <code>cache.r5.24xlarge</code> </p> <p> <b>R4 node types:</b> <code>cache.r4.large</code>, <code>cache.r4.xlarge</code>, <code>cache.r4.2xlarge</code>, <code>cache.r4.4xlarge</code>, <code>cache.r4.8xlarge</code>, <code>cache.r4.16xlarge</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>M2 node types:</b> <code>cache.m2.xlarge</code>, <code>cache.m2.2xlarge</code>, <code>cache.m2.4xlarge</code> </p> <p> <b>R3 node types:</b> <code>cache.r3.large</code>, <code>cache.r3.xlarge</code>, <code>cache.r3.2xlarge</code>, <code>cache.r3.4xlarge</code>, <code>cache.r3.8xlarge</code> </p> </li> </ul> </li> </ul> <p> <b>Additional node type info</b> </p> <ul> <li> <p>All current generation instance types are created in Amazon VPC by default.</p> </li> <li> <p>Redis append-only files (AOF) are not supported for T1 or T2 instances.</p> </li> <li> <p>Redis Multi-AZ with automatic failover is not supported on T1 instances.</p> </li> <li> <p>Redis configuration variables <code>appendonly</code> and <code>appendfsync</code> are not supported on Redis version 2.8.22 and later.</p> </li> </ul>',
            ),
          ),
        ]),
        Duration: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The duration of the offering. in seconds.')),
        ]),
        FixedPrice: v.intersect([
          DoubleSchema,
          v.pipe(v.any(), v.description('The fixed price charged for this offering.')),
        ]),
        UsagePrice: v.intersect([
          DoubleSchema,
          v.pipe(v.any(), v.description('The hourly price charged for this offering.')),
        ]),
        ProductDescription: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The cache engine used by the offering.')),
        ]),
        OfferingType: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The offering type.')),
        ]),
        RecurringCharges: v.intersect([
          RecurringChargeListSchema,
          v.pipe(
            v.any(),
            v.description('The recurring price charged to run this reserved cache node.'),
          ),
        ]),
      }),
    ),
    v.description('Describes all of the attributes of a reserved cache node offering.'),
  ),
  v.metadata({ ref: 'ReservedCacheNodesOffering' }),
)

export type ReservedCacheNodesOffering = v.InferOutput<typeof ReservedCacheNodesOfferingSchema>

export const ReservedCacheNodesOfferingListSchema = v.pipe(
  v.array(v.intersect([ReservedCacheNodesOfferingSchema, v.any()])),
  v.metadata({ ref: 'ReservedCacheNodesOfferingList' }),
)

export type ReservedCacheNodesOfferingList = v.InferOutput<
  typeof ReservedCacheNodesOfferingListSchema
>

export const ReservedCacheNodesOfferingMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Marker: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('Provides an identifier to allow retrieval of paginated results.'),
          ),
        ]),
        ReservedCacheNodesOfferings: v.intersect([
          ReservedCacheNodesOfferingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of reserved cache node offerings. Each element in the list contains detailed information about one offering.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Represents the output of a <code>DescribeReservedCacheNodesOfferings</code> operation.',
    ),
  ),
  v.metadata({ ref: 'ReservedCacheNodesOfferingMessage' }),
)

export type ReservedCacheNodesOfferingMessage = v.InferOutput<
  typeof ReservedCacheNodesOfferingMessageSchema
>

export const ReservedCacheNodesOfferingNotFoundFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ReservedCacheNodesOfferingNotFoundFault' }),
)

export type ReservedCacheNodesOfferingNotFoundFault = v.InferOutput<
  typeof ReservedCacheNodesOfferingNotFoundFaultSchema
>

export const ServiceUpdateSeveritySchema = v.pipe(
  v.picklist(['critical', 'important', 'medium', 'low']),
  v.metadata({ ref: 'ServiceUpdateSeverity' }),
)

export type ServiceUpdateSeverity = v.InferOutput<typeof ServiceUpdateSeveritySchema>

export const ServiceUpdateStatusSchema = v.pipe(
  v.picklist(['available', 'cancelled', 'expired']),
  v.metadata({ ref: 'ServiceUpdateStatus' }),
)

export type ServiceUpdateStatus = v.InferOutput<typeof ServiceUpdateStatusSchema>

export const ServiceUpdateTypeSchema = v.pipe(
  v.literal('security-update'),
  v.metadata({ ref: 'ServiceUpdateType' }),
)

export type ServiceUpdateType = v.InferOutput<typeof ServiceUpdateTypeSchema>

export const ServiceUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ServiceUpdateName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The unique ID of the service update')),
        ]),
        ServiceUpdateReleaseDate: v.intersect([
          TStampSchema,
          v.pipe(v.any(), v.description('The date when the service update is initially available')),
        ]),
        ServiceUpdateEndDate: v.intersect([
          TStampSchema,
          v.pipe(
            v.any(),
            v.description('The date after which the service update is no longer available'),
          ),
        ]),
        ServiceUpdateSeverity: v.intersect([
          ServiceUpdateSeveritySchema,
          v.pipe(v.any(), v.description('The severity of the service update')),
        ]),
        ServiceUpdateRecommendedApplyByDate: v.intersect([
          TStampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The recommendend date to apply the service update in order to ensure compliance. For information on compliance, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/elasticache-compliance.html#elasticache-compliance-self-service">Self-Service Security Updates for Compliance</a>.',
            ),
          ),
        ]),
        ServiceUpdateStatus: v.intersect([
          ServiceUpdateStatusSchema,
          v.pipe(v.any(), v.description('The status of the service update')),
        ]),
        ServiceUpdateDescription: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Provides details of the service update')),
        ]),
        ServiceUpdateType: v.intersect([
          ServiceUpdateTypeSchema,
          v.pipe(v.any(), v.description('Reflects the nature of the service update')),
        ]),
        Engine: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Elasticache engine to which the update applies. Either Redis or Memcached',
            ),
          ),
        ]),
        EngineVersion: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Elasticache engine version to which the update applies. Either Redis or Memcached engine version',
            ),
          ),
        ]),
        AutoUpdateAfterRecommendedApplyByDate: v.intersect([
          BooleanOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether the service update will be automatically applied once the recommended apply-by date has expired. ',
            ),
          ),
        ]),
        EstimatedUpdateTime: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The estimated length of time the service update will take'),
          ),
        ]),
      }),
    ),
    v.description('An update that you can apply to your Redis clusters.'),
  ),
  v.metadata({ ref: 'ServiceUpdate' }),
)

export type ServiceUpdate = v.InferOutput<typeof ServiceUpdateSchema>

export const ServiceUpdateListSchema = v.pipe(
  v.array(v.intersect([ServiceUpdateSchema, v.any()])),
  v.metadata({ ref: 'ServiceUpdateList' }),
)

export type ServiceUpdateList = v.InferOutput<typeof ServiceUpdateListSchema>

export const ServiceUpdatesMessageSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
      ServiceUpdates: v.intersect([
        ServiceUpdateListSchema,
        v.pipe(v.any(), v.description('A list of service updates')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ServiceUpdatesMessage' }),
)

export type ServiceUpdatesMessage = v.InferOutput<typeof ServiceUpdatesMessageSchema>

export const SnapshotListSchema = v.pipe(
  v.array(v.intersect([SnapshotSchema, v.any()])),
  v.metadata({ ref: 'SnapshotList' }),
)

export type SnapshotList = v.InferOutput<typeof SnapshotListSchema>

export const DescribeSnapshotsListMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Marker: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
            ),
          ),
        ]),
        Snapshots: v.intersect([
          SnapshotListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of snapshots. Each item in the list contains detailed information about one snapshot.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>DescribeSnapshots</code> operation.'),
  ),
  v.metadata({ ref: 'DescribeSnapshotsListMessage' }),
)

export type DescribeSnapshotsListMessage = v.InferOutput<typeof DescribeSnapshotsListMessageSchema>

export const SlaMetSchema = v.pipe(v.picklist(['yes', 'no', 'n/a']), v.metadata({ ref: 'SlaMet' }))

export type SlaMet = v.InferOutput<typeof SlaMetSchema>

export const NodeUpdateStatusSchema = v.pipe(
  v.picklist(['not-applied', 'waiting-to-start', 'in-progress', 'stopping', 'stopped', 'complete']),
  v.metadata({ ref: 'NodeUpdateStatus' }),
)

export type NodeUpdateStatus = v.InferOutput<typeof NodeUpdateStatusSchema>

export const NodeUpdateInitiatedBySchema = v.pipe(
  v.picklist(['system', 'customer']),
  v.metadata({ ref: 'NodeUpdateInitiatedBy' }),
)

export type NodeUpdateInitiatedBy = v.InferOutput<typeof NodeUpdateInitiatedBySchema>

export const NodeGroupMemberUpdateStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CacheClusterId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The cache cluster ID')),
        ]),
        CacheNodeId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The node ID of the cache cluster')),
        ]),
        NodeUpdateStatus: v.intersect([
          NodeUpdateStatusSchema,
          v.pipe(v.any(), v.description('The update status of the node')),
        ]),
        NodeDeletionDate: v.intersect([
          TStampSchema,
          v.pipe(v.any(), v.description('The deletion date of the node')),
        ]),
        NodeUpdateStartDate: v.intersect([
          TStampSchema,
          v.pipe(v.any(), v.description('The start date of the update for a node')),
        ]),
        NodeUpdateEndDate: v.intersect([
          TStampSchema,
          v.pipe(v.any(), v.description('The end date of the update for a node')),
        ]),
        NodeUpdateInitiatedBy: v.intersect([
          NodeUpdateInitiatedBySchema,
          v.pipe(
            v.any(),
            v.description(
              'Reflects whether the update was initiated by the customer or automatically applied',
            ),
          ),
        ]),
        NodeUpdateInitiatedDate: v.intersect([
          TStampSchema,
          v.pipe(v.any(), v.description('The date when the update is triggered')),
        ]),
        NodeUpdateStatusModifiedDate: v.intersect([
          TStampSchema,
          v.pipe(v.any(), v.description('The date when the NodeUpdateStatus was last modified')),
        ]),
      }),
    ),
    v.description('The status of the service update on the node group member '),
  ),
  v.metadata({ ref: 'NodeGroupMemberUpdateStatus' }),
)

export type NodeGroupMemberUpdateStatus = v.InferOutput<typeof NodeGroupMemberUpdateStatusSchema>

export const NodeGroupMemberUpdateStatusListSchema = v.pipe(
  v.array(v.intersect([NodeGroupMemberUpdateStatusSchema, v.any()])),
  v.metadata({ ref: 'NodeGroupMemberUpdateStatusList' }),
)

export type NodeGroupMemberUpdateStatusList = v.InferOutput<
  typeof NodeGroupMemberUpdateStatusListSchema
>

export const NodeGroupUpdateStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        NodeGroupId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ID of the node group')),
        ]),
        NodeGroupMemberUpdateStatus: v.intersect([
          NodeGroupMemberUpdateStatusListSchema,
          v.pipe(
            v.any(),
            v.description('The status of the service update on the node group member'),
          ),
        ]),
      }),
    ),
    v.description('The status of the service update on the node group '),
  ),
  v.metadata({ ref: 'NodeGroupUpdateStatus' }),
)

export type NodeGroupUpdateStatus = v.InferOutput<typeof NodeGroupUpdateStatusSchema>

export const NodeGroupUpdateStatusListSchema = v.pipe(
  v.array(v.intersect([NodeGroupUpdateStatusSchema, v.any()])),
  v.metadata({ ref: 'NodeGroupUpdateStatusList' }),
)

export type NodeGroupUpdateStatusList = v.InferOutput<typeof NodeGroupUpdateStatusListSchema>

export const CacheNodeUpdateStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CacheNodeId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The node ID of the cache cluster')),
        ]),
        NodeUpdateStatus: v.intersect([
          NodeUpdateStatusSchema,
          v.pipe(v.any(), v.description('The update status of the node')),
        ]),
        NodeDeletionDate: v.intersect([
          TStampSchema,
          v.pipe(v.any(), v.description('The deletion date of the node')),
        ]),
        NodeUpdateStartDate: v.intersect([
          TStampSchema,
          v.pipe(v.any(), v.description('The start date of the update for a node')),
        ]),
        NodeUpdateEndDate: v.intersect([
          TStampSchema,
          v.pipe(v.any(), v.description('The end date of the update for a node')),
        ]),
        NodeUpdateInitiatedBy: v.intersect([
          NodeUpdateInitiatedBySchema,
          v.pipe(
            v.any(),
            v.description(
              'Reflects whether the update was initiated by the customer or automatically applied',
            ),
          ),
        ]),
        NodeUpdateInitiatedDate: v.intersect([
          TStampSchema,
          v.pipe(v.any(), v.description('The date when the update is triggered')),
        ]),
        NodeUpdateStatusModifiedDate: v.intersect([
          TStampSchema,
          v.pipe(
            v.any(),
            v.description('The date when the NodeUpdateStatus was last modified&gt;'),
          ),
        ]),
      }),
    ),
    v.description('The status of the service update on the cache node'),
  ),
  v.metadata({ ref: 'CacheNodeUpdateStatus' }),
)

export type CacheNodeUpdateStatus = v.InferOutput<typeof CacheNodeUpdateStatusSchema>

export const CacheNodeUpdateStatusListSchema = v.pipe(
  v.array(v.intersect([CacheNodeUpdateStatusSchema, v.any()])),
  v.metadata({ ref: 'CacheNodeUpdateStatusList' }),
)

export type CacheNodeUpdateStatusList = v.InferOutput<typeof CacheNodeUpdateStatusListSchema>

export const UpdateActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ReplicationGroupId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ID of the replication group')),
        ]),
        CacheClusterId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ID of the cache cluster')),
        ]),
        ServiceUpdateName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The unique ID of the service update')),
        ]),
        ServiceUpdateReleaseDate: v.intersect([
          TStampSchema,
          v.pipe(v.any(), v.description('The date the update is first available')),
        ]),
        ServiceUpdateSeverity: v.intersect([
          ServiceUpdateSeveritySchema,
          v.pipe(v.any(), v.description('The severity of the service update')),
        ]),
        ServiceUpdateStatus: v.intersect([
          ServiceUpdateStatusSchema,
          v.pipe(v.any(), v.description('The status of the service update')),
        ]),
        ServiceUpdateRecommendedApplyByDate: v.intersect([
          TStampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The recommended date to apply the service update to ensure compliance. For information on compliance, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/elasticache-compliance.html#elasticache-compliance-self-service">Self-Service Security Updates for Compliance</a>.',
            ),
          ),
        ]),
        ServiceUpdateType: v.intersect([
          ServiceUpdateTypeSchema,
          v.pipe(v.any(), v.description('Reflects the nature of the service update ')),
        ]),
        UpdateActionAvailableDate: v.intersect([
          TStampSchema,
          v.pipe(
            v.any(),
            v.description('The date that the service update is available to a replication group'),
          ),
        ]),
        UpdateActionStatus: v.intersect([
          UpdateActionStatusSchema,
          v.pipe(v.any(), v.description('The status of the update action')),
        ]),
        NodesUpdated: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The progress of the service update on the replication group'),
          ),
        ]),
        UpdateActionStatusModifiedDate: v.intersect([
          TStampSchema,
          v.pipe(v.any(), v.description('The date when the UpdateActionStatus was last modified')),
        ]),
        SlaMet: v.intersect([
          SlaMetSchema,
          v.pipe(
            v.any(),
            v.description(
              'If yes, all nodes in the replication group have been updated by the recommended apply-by date. If no, at least one node in the replication group have not been updated by the recommended apply-by date. If N/A, the replication group was created after the recommended apply-by date.',
            ),
          ),
        ]),
        NodeGroupUpdateStatus: v.intersect([
          NodeGroupUpdateStatusListSchema,
          v.pipe(v.any(), v.description('The status of the service update on the node group')),
        ]),
        CacheNodeUpdateStatus: v.intersect([
          CacheNodeUpdateStatusListSchema,
          v.pipe(v.any(), v.description('The status of the service update on the cache node')),
        ]),
        EstimatedUpdateTime: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The estimated length of time for the update to complete')),
        ]),
        Engine: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Elasticache engine to which the update applies. Either Redis or Memcached',
            ),
          ),
        ]),
      }),
    ),
    v.description('The status of the service update for a specific replication group'),
  ),
  v.metadata({ ref: 'UpdateAction' }),
)

export type UpdateAction = v.InferOutput<typeof UpdateActionSchema>

export const UpdateActionListSchema = v.pipe(
  v.array(v.intersect([UpdateActionSchema, v.any()])),
  v.metadata({ ref: 'UpdateActionList' }),
)

export type UpdateActionList = v.InferOutput<typeof UpdateActionListSchema>

export const UpdateActionsMessageSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
      UpdateActions: v.intersect([
        UpdateActionListSchema,
        v.pipe(v.any(), v.description('Returns a list of update actions')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateActionsMessage' }),
)

export type UpdateActionsMessage = v.InferOutput<typeof UpdateActionsMessageSchema>

export const UserGroupListSchema = v.pipe(
  v.array(UserGroupSchema),
  v.metadata({ ref: 'UserGroupList' }),
)

export type UserGroupList = v.InferOutput<typeof UserGroupListSchema>

export const DescribeUserGroupsResultSchema = v.pipe(
  v.partial(
    v.object({
      UserGroups: v.intersect([
        UserGroupListSchema,
        v.pipe(v.any(), v.description('Returns a list of user groups.')),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by MaxRecords. &gt;',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeUserGroupsResult' }),
)

export type DescribeUserGroupsResult = v.InferOutput<typeof DescribeUserGroupsResultSchema>

export const UserListSchema = v.pipe(v.array(UserSchema), v.metadata({ ref: 'UserList' }))

export type UserList = v.InferOutput<typeof UserListSchema>

export const DescribeUsersResultSchema = v.pipe(
  v.partial(
    v.object({
      Users: v.intersect([UserListSchema, v.pipe(v.any(), v.description('A list of users.'))]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by MaxRecords. &gt;',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeUsersResult' }),
)

export type DescribeUsersResult = v.InferOutput<typeof DescribeUsersResultSchema>

export const FilterNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/)),
  v.metadata({ ref: 'FilterName' }),
)

export type FilterName = v.InferOutput<typeof FilterNameSchema>

export const FilterValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/)),
  v.metadata({ ref: 'FilterValue' }),
)

export type FilterValue = v.InferOutput<typeof FilterValueSchema>

export const FilterValueListSchema = v.pipe(
  v.pipe(v.array(FilterValueSchema), v.minLength(1)),
  v.metadata({ ref: 'FilterValueList' }),
)

export type FilterValueList = v.InferOutput<typeof FilterValueListSchema>

export const FilterSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        FilterNameSchema,
        v.pipe(v.any(), v.description('The property being filtered. For example, UserId.')),
      ]),
      Values: v.intersect([
        FilterValueListSchema,
        v.pipe(
          v.any(),
          v.description('The property values to filter on. For example, "user-123".'),
        ),
      ]),
    }),
    v.description('Used to streamline results of a search based on the property being filtered.'),
  ),
  v.metadata({ ref: 'Filter' }),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const DisassociateGlobalReplicationGroupResultSchema = v.pipe(
  v.partial(v.object({ GlobalReplicationGroup: GlobalReplicationGroupSchema })),
  v.metadata({ ref: 'DisassociateGlobalReplicationGroupResult' }),
)

export type DisassociateGlobalReplicationGroupResult = v.InferOutput<
  typeof DisassociateGlobalReplicationGroupResultSchema
>

export const FailoverGlobalReplicationGroupResultSchema = v.pipe(
  v.partial(v.object({ GlobalReplicationGroup: GlobalReplicationGroupSchema })),
  v.metadata({ ref: 'FailoverGlobalReplicationGroupResult' }),
)

export type FailoverGlobalReplicationGroupResult = v.InferOutput<
  typeof FailoverGlobalReplicationGroupResultSchema
>

export const IncreaseNodeGroupsInGlobalReplicationGroupResultSchema = v.pipe(
  v.partial(v.object({ GlobalReplicationGroup: GlobalReplicationGroupSchema })),
  v.metadata({ ref: 'IncreaseNodeGroupsInGlobalReplicationGroupResult' }),
)

export type IncreaseNodeGroupsInGlobalReplicationGroupResult = v.InferOutput<
  typeof IncreaseNodeGroupsInGlobalReplicationGroupResultSchema
>

export const ReshardingConfigurationSchema = v.pipe(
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
        PreferredAvailabilityZones: v.intersect([
          AvailabilityZonesListSchema,
          v.pipe(
            v.any(),
            v.description('A list of preferred availability zones for the nodes in this cluster.'),
          ),
        ]),
      }),
    ),
    v.description(
      'A list of <code>PreferredAvailabilityZones</code> objects that specifies the configuration of a node group in the resharded cluster.',
    ),
  ),
  v.metadata({ ref: 'ReshardingConfiguration' }),
)

export type ReshardingConfiguration = v.InferOutput<typeof ReshardingConfigurationSchema>

export const ReshardingConfigurationListSchema = v.pipe(
  v.array(v.intersect([ReshardingConfigurationSchema, v.any()])),
  v.metadata({ ref: 'ReshardingConfigurationList' }),
)

export type ReshardingConfigurationList = v.InferOutput<typeof ReshardingConfigurationListSchema>

export const RegionalConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      ReplicationGroupId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the secondary cluster')),
      ]),
      ReplicationGroupRegion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon region where the cluster is stored')),
      ]),
      ReshardingConfiguration: v.intersect([
        ReshardingConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>PreferredAvailabilityZones</code> objects that specifies the configuration of a node group in the resharded cluster. ',
          ),
        ),
      ]),
    }),
    v.description('A list of the replication groups '),
  ),
  v.metadata({ ref: 'RegionalConfiguration' }),
)

export type RegionalConfiguration = v.InferOutput<typeof RegionalConfigurationSchema>

export const IncreaseReplicaCountResultSchema = v.pipe(
  v.partial(v.object({ ReplicationGroup: ReplicationGroupSchema })),
  v.metadata({ ref: 'IncreaseReplicaCountResult' }),
)

export type IncreaseReplicaCountResult = v.InferOutput<typeof IncreaseReplicaCountResultSchema>

export const InvalidKMSKeyFaultSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidKMSKeyFault' }))

export type InvalidKMSKeyFault = v.InferOutput<typeof InvalidKMSKeyFaultSchema>

export const NodeTypeListSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'NodeTypeList' }))

export type NodeTypeList = v.InferOutput<typeof NodeTypeListSchema>

export const AllowedNodeTypeModificationsMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ScaleUpModifications: v.intersect([
          NodeTypeListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A string list, each element of which specifies a cache node type which you can use to scale your cluster or replication group.</p> <p>When scaling up a Redis cluster or replication group using <code>ModifyCacheCluster</code> or <code>ModifyReplicationGroup</code>, use a value from this list for the <code>CacheNodeType</code> parameter.</p>',
            ),
          ),
        ]),
        ScaleDownModifications: v.intersect([
          NodeTypeListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A string list, each element of which specifies a cache node type which you can use to scale your cluster or replication group. When scaling down a Redis cluster or replication group using ModifyCacheCluster or ModifyReplicationGroup, use a value from this list for the CacheNodeType parameter. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Represents the allowed node types you can use to modify your cluster or replication group.',
    ),
  ),
  v.metadata({ ref: 'AllowedNodeTypeModificationsMessage' }),
)

export type AllowedNodeTypeModificationsMessage = v.InferOutput<
  typeof AllowedNodeTypeModificationsMessageSchema
>

export const ModifyCacheClusterResultSchema = v.pipe(
  v.partial(v.object({ CacheCluster: CacheClusterSchema })),
  v.metadata({ ref: 'ModifyCacheClusterResult' }),
)

export type ModifyCacheClusterResult = v.InferOutput<typeof ModifyCacheClusterResultSchema>

export const CacheParameterGroupNameMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CacheParameterGroupName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the cache parameter group.')),
        ]),
      }),
    ),
    v.description(
      '<p>Represents the output of one of the following operations:</p> <ul> <li> <p> <code>ModifyCacheParameterGroup</code> </p> </li> <li> <p> <code>ResetCacheParameterGroup</code> </p> </li> </ul>',
    ),
  ),
  v.metadata({ ref: 'CacheParameterGroupNameMessage' }),
)

export type CacheParameterGroupNameMessage = v.InferOutput<
  typeof CacheParameterGroupNameMessageSchema
>

export const ParameterNameValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ParameterName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the parameter.')),
        ]),
        ParameterValue: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The value of the parameter.')),
        ]),
      }),
    ),
    v.description('Describes a name-value pair that is used to update the value of a parameter.'),
  ),
  v.metadata({ ref: 'ParameterNameValue' }),
)

export type ParameterNameValue = v.InferOutput<typeof ParameterNameValueSchema>

export const ModifyCacheSubnetGroupResultSchema = v.pipe(
  v.partial(v.object({ CacheSubnetGroup: CacheSubnetGroupSchema })),
  v.metadata({ ref: 'ModifyCacheSubnetGroupResult' }),
)

export type ModifyCacheSubnetGroupResult = v.InferOutput<typeof ModifyCacheSubnetGroupResultSchema>

export const SubnetInUseSchema = v.pipe(v.any(), v.metadata({ ref: 'SubnetInUse' }))

export type SubnetInUse = v.InferOutput<typeof SubnetInUseSchema>

export const ModifyGlobalReplicationGroupResultSchema = v.pipe(
  v.partial(v.object({ GlobalReplicationGroup: GlobalReplicationGroupSchema })),
  v.metadata({ ref: 'ModifyGlobalReplicationGroupResult' }),
)

export type ModifyGlobalReplicationGroupResult = v.InferOutput<
  typeof ModifyGlobalReplicationGroupResultSchema
>

export const ModifyReplicationGroupResultSchema = v.pipe(
  v.partial(v.object({ ReplicationGroup: ReplicationGroupSchema })),
  v.metadata({ ref: 'ModifyReplicationGroupResult' }),
)

export type ModifyReplicationGroupResult = v.InferOutput<typeof ModifyReplicationGroupResultSchema>

export const ModifyReplicationGroupShardConfigurationResultSchema = v.pipe(
  v.partial(v.object({ ReplicationGroup: ReplicationGroupSchema })),
  v.metadata({ ref: 'ModifyReplicationGroupShardConfigurationResult' }),
)

export type ModifyReplicationGroupShardConfigurationResult = v.InferOutput<
  typeof ModifyReplicationGroupShardConfigurationResultSchema
>

export const PurchaseReservedCacheNodesOfferingResultSchema = v.pipe(
  v.partial(v.object({ ReservedCacheNode: ReservedCacheNodeSchema })),
  v.metadata({ ref: 'PurchaseReservedCacheNodesOfferingResult' }),
)

export type PurchaseReservedCacheNodesOfferingResult = v.InferOutput<
  typeof PurchaseReservedCacheNodesOfferingResultSchema
>

export const ReservedCacheNodeAlreadyExistsFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ReservedCacheNodeAlreadyExistsFault' }),
)

export type ReservedCacheNodeAlreadyExistsFault = v.InferOutput<
  typeof ReservedCacheNodeAlreadyExistsFaultSchema
>

export const ReservedCacheNodeQuotaExceededFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ReservedCacheNodeQuotaExceededFault' }),
)

export type ReservedCacheNodeQuotaExceededFault = v.InferOutput<
  typeof ReservedCacheNodeQuotaExceededFaultSchema
>

export const RebalanceSlotsInGlobalReplicationGroupResultSchema = v.pipe(
  v.partial(v.object({ GlobalReplicationGroup: GlobalReplicationGroupSchema })),
  v.metadata({ ref: 'RebalanceSlotsInGlobalReplicationGroupResult' }),
)

export type RebalanceSlotsInGlobalReplicationGroupResult = v.InferOutput<
  typeof RebalanceSlotsInGlobalReplicationGroupResultSchema
>

export const RebootCacheClusterResultSchema = v.pipe(
  v.partial(v.object({ CacheCluster: CacheClusterSchema })),
  v.metadata({ ref: 'RebootCacheClusterResult' }),
)

export type RebootCacheClusterResult = v.InferOutput<typeof RebootCacheClusterResultSchema>

export const TagNotFoundFaultSchema = v.pipe(v.any(), v.metadata({ ref: 'TagNotFoundFault' }))

export type TagNotFoundFault = v.InferOutput<typeof TagNotFoundFaultSchema>

export const RevokeCacheSecurityGroupIngressResultSchema = v.pipe(
  v.partial(v.object({ CacheSecurityGroup: CacheSecurityGroupSchema })),
  v.metadata({ ref: 'RevokeCacheSecurityGroupIngressResult' }),
)

export type RevokeCacheSecurityGroupIngressResult = v.InferOutput<
  typeof RevokeCacheSecurityGroupIngressResultSchema
>

export const AuthorizationNotFoundFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AuthorizationNotFoundFault' }),
)

export type AuthorizationNotFoundFault = v.InferOutput<typeof AuthorizationNotFoundFaultSchema>

export const StartMigrationResponseSchema = v.pipe(
  v.partial(v.object({ ReplicationGroup: ReplicationGroupSchema })),
  v.metadata({ ref: 'StartMigrationResponse' }),
)

export type StartMigrationResponse = v.InferOutput<typeof StartMigrationResponseSchema>

export const CustomerNodeEndpointSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Address: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The address of the node endpoint')),
        ]),
        Port: v.intersect([
          IntegerOptionalSchema,
          v.pipe(v.any(), v.description('The port of the node endpoint')),
        ]),
      }),
    ),
    v.description('The endpoint from which data should be migrated.'),
  ),
  v.metadata({ ref: 'CustomerNodeEndpoint' }),
)

export type CustomerNodeEndpoint = v.InferOutput<typeof CustomerNodeEndpointSchema>

export const ReplicationGroupAlreadyUnderMigrationFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ReplicationGroupAlreadyUnderMigrationFault' }),
)

export type ReplicationGroupAlreadyUnderMigrationFault = v.InferOutput<
  typeof ReplicationGroupAlreadyUnderMigrationFaultSchema
>

export const TestFailoverResultSchema = v.pipe(
  v.partial(v.object({ ReplicationGroup: ReplicationGroupSchema })),
  v.metadata({ ref: 'TestFailoverResult' }),
)

export type TestFailoverResult = v.InferOutput<typeof TestFailoverResultSchema>

export const APICallRateForCustomerExceededFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'APICallRateForCustomerExceededFault' }),
)

export type APICallRateForCustomerExceededFault = v.InferOutput<
  typeof APICallRateForCustomerExceededFaultSchema
>

export const NodeGroupNotFoundFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NodeGroupNotFoundFault' }),
)

export type NodeGroupNotFoundFault = v.InferOutput<typeof NodeGroupNotFoundFaultSchema>

export const TestFailoverNotAvailableFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TestFailoverNotAvailableFault' }),
)

export type TestFailoverNotAvailableFault = v.InferOutput<
  typeof TestFailoverNotAvailableFaultSchema
>

export const AZModeSchema = v.pipe(
  v.picklist(['single-az', 'cross-az']),
  v.metadata({ ref: 'AZMode' }),
)

export type AZMode = v.InferOutput<typeof AZModeSchema>

export const AccessStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/)),
  v.metadata({ ref: 'AccessString' }),
)

export type AccessString = v.InferOutput<typeof AccessStringSchema>

export const AddTagsToResourceMessageSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the resource to which the tags are to be added, for example <code>arn:aws:elasticache:us-west-2:0123456789:cluster:myCluster</code> or <code>arn:aws:elasticache:us-west-2:0123456789:snapshot:mySnapshot</code>. ElastiCache resources are <i>cluster</i> and <i>snapshot</i>.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Service Namespaces</a>.</p>',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of tags to be added to this resource. A tag is a key-value pair. A tag key must be accompanied by a tag value, although null is accepted.',
          ),
        ),
      ]),
    }),
    v.description('Represents the input of an AddTagsToResource operation.'),
  ),
  v.metadata({ ref: 'AddTagsToResourceMessage' }),
)

export type AddTagsToResourceMessage = v.InferOutput<typeof AddTagsToResourceMessageSchema>

export const AuthTokenUpdateStrategyTypeSchema = v.pipe(
  v.picklist(['SET', 'ROTATE', 'DELETE']),
  v.metadata({ ref: 'AuthTokenUpdateStrategyType' }),
)

export type AuthTokenUpdateStrategyType = v.InferOutput<typeof AuthTokenUpdateStrategyTypeSchema>

export const AuthenticationModeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Type: v.intersect([
          InputAuthenticationTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the authentication type. Possible options are IAM authentication, password and no password.',
            ),
          ),
        ]),
        Passwords: v.intersect([
          PasswordListInputSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the passwords to use for authentication if <code>Type</code> is set to <code>password</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Specifies the authentication mode to use.'),
  ),
  v.metadata({ ref: 'AuthenticationMode' }),
)

export type AuthenticationMode = v.InferOutput<typeof AuthenticationModeSchema>

export const AuthorizeCacheSecurityGroupIngressMessageSchema = v.pipe(
  v.pipe(
    v.object({
      CacheSecurityGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The cache security group that allows network ingress.')),
      ]),
      EC2SecurityGroupName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon EC2 security group to be authorized for ingress to the cache security group.',
          ),
        ),
      ]),
      EC2SecurityGroupOwnerId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon account number of the Amazon EC2 security group owner. Note that this is not the same thing as an Amazon access key ID - you must provide a valid Amazon account number for this parameter.',
          ),
        ),
      ]),
    }),
    v.description('Represents the input of an AuthorizeCacheSecurityGroupIngress operation.'),
  ),
  v.metadata({ ref: 'AuthorizeCacheSecurityGroupIngressMessage' }),
)

export type AuthorizeCacheSecurityGroupIngressMessage = v.InferOutput<
  typeof AuthorizeCacheSecurityGroupIngressMessageSchema
>

export const ReplicationGroupIdListSchema = v.pipe(
  v.pipe(v.array(StringSchema), v.maxLength(20)),
  v.metadata({ ref: 'ReplicationGroupIdList' }),
)

export type ReplicationGroupIdList = v.InferOutput<typeof ReplicationGroupIdListSchema>

export const CacheClusterIdListSchema = v.pipe(
  v.pipe(v.array(StringSchema), v.maxLength(20)),
  v.metadata({ ref: 'CacheClusterIdList' }),
)

export type CacheClusterIdList = v.InferOutput<typeof CacheClusterIdListSchema>

export const BatchApplyUpdateActionMessageSchema = v.pipe(
  v.object({
    ReplicationGroupIds: v.optional(
      v.intersect([
        ReplicationGroupIdListSchema,
        v.pipe(v.any(), v.description('The replication group IDs')),
      ]),
    ),
    CacheClusterIds: v.optional(
      v.intersect([
        CacheClusterIdListSchema,
        v.pipe(v.any(), v.description('The cache cluster IDs')),
      ]),
    ),
    ServiceUpdateName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique ID of the service update')),
    ]),
  }),
  v.metadata({ ref: 'BatchApplyUpdateActionMessage' }),
)

export type BatchApplyUpdateActionMessage = v.InferOutput<
  typeof BatchApplyUpdateActionMessageSchema
>

export const BatchStopUpdateActionMessageSchema = v.pipe(
  v.object({
    ReplicationGroupIds: v.optional(
      v.intersect([
        ReplicationGroupIdListSchema,
        v.pipe(v.any(), v.description('The replication group IDs')),
      ]),
    ),
    CacheClusterIds: v.optional(
      v.intersect([
        CacheClusterIdListSchema,
        v.pipe(v.any(), v.description('The cache cluster IDs')),
      ]),
    ),
    ServiceUpdateName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique ID of the service update')),
    ]),
  }),
  v.metadata({ ref: 'BatchStopUpdateActionMessage' }),
)

export type BatchStopUpdateActionMessage = v.InferOutput<typeof BatchStopUpdateActionMessageSchema>

export const CacheSecurityGroupNameListSchema = v.pipe(
  v.array(v.intersect([StringSchema, v.any()])),
  v.metadata({ ref: 'CacheSecurityGroupNameList' }),
)

export type CacheSecurityGroupNameList = v.InferOutput<typeof CacheSecurityGroupNameListSchema>

export const CompleteMigrationMessageSchema = v.pipe(
  v.object({
    ReplicationGroupId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the replication group to which data is being migrated.'),
      ),
    ]),
    Force: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Forces the migration to stop without ensuring that data is in sync. It is recommended to use this option only to abort the migration and not recommended when application wants to continue migration to ElastiCache.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CompleteMigrationMessage' }),
)

export type CompleteMigrationMessage = v.InferOutput<typeof CompleteMigrationMessageSchema>

export const CopySnapshotMessageSchema = v.pipe(
  v.pipe(
    v.object({
      SourceSnapshotName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of an existing snapshot from which to make a copy.'),
        ),
      ]),
      TargetSnapshotName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A name for the snapshot copy. ElastiCache does not permit overwriting a snapshot, therefore this name must be unique within its context - ElastiCache or an Amazon S3 bucket if exporting.',
          ),
        ),
      ]),
      TargetBucket: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Amazon S3 bucket to which the snapshot is exported. This parameter is used only when exporting a snapshot for external access.</p> <p>When using this parameter to export a snapshot, be sure Amazon ElastiCache has the needed permissions to this S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/backups-exporting.html#backups-exporting-grant-access">Step 2: Grant ElastiCache Access to Your Amazon S3 Bucket</a> in the <i>Amazon ElastiCache User Guide</i>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/backups-exporting.html">Exporting a Snapshot</a> in the <i>Amazon ElastiCache User Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      KmsKeyId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the KMS key used to encrypt the target snapshot.'),
          ),
        ]),
      ),
      Tags: v.optional(
        v.intersect([
          TagListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of tags to be added to this resource. A tag is a key-value pair. A tag key must be accompanied by a tag value, although null is accepted.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents the input of a <code>CopySnapshotMessage</code> operation.'),
  ),
  v.metadata({ ref: 'CopySnapshotMessage' }),
)

export type CopySnapshotMessage = v.InferOutput<typeof CopySnapshotMessageSchema>

export const SecurityGroupIdsListSchema = v.pipe(
  v.array(v.intersect([StringSchema, v.any()])),
  v.metadata({ ref: 'SecurityGroupIdsList' }),
)

export type SecurityGroupIdsList = v.InferOutput<typeof SecurityGroupIdsListSchema>

export const SnapshotArnsListSchema = v.pipe(
  v.array(v.intersect([StringSchema, v.any()])),
  v.metadata({ ref: 'SnapshotArnsList' }),
)

export type SnapshotArnsList = v.InferOutput<typeof SnapshotArnsListSchema>

export const OutpostModeSchema = v.pipe(
  v.picklist(['single-outpost', 'cross-outpost']),
  v.metadata({ ref: 'OutpostMode' }),
)

export type OutpostMode = v.InferOutput<typeof OutpostModeSchema>

export const LogDeliveryConfigurationRequestListSchema = v.pipe(
  v.array(v.intersect([LogDeliveryConfigurationRequestSchema, v.any()])),
  v.metadata({ ref: 'LogDeliveryConfigurationRequestList' }),
)

export type LogDeliveryConfigurationRequestList = v.InferOutput<
  typeof LogDeliveryConfigurationRequestListSchema
>

export const CreateCacheClusterMessageSchema = v.pipe(
  v.pipe(
    v.object({
      CacheClusterId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The node group (shard) identifier. This parameter is stored as a lowercase string.</p> <p> <b>Constraints:</b> </p> <ul> <li> <p>A name must contain from 1 to 50 alphanumeric characters or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>A name cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
          ),
        ),
      ]),
      ReplicationGroupId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The ID of the replication group to which this cluster should belong. If this parameter is specified, the cluster is added to the specified replication group as a read replica; otherwise, the cluster is a standalone primary that is not part of any replication group.</p> <p>If the specified replication group is Multi-AZ enabled and the Availability Zone is not specified, the cluster is created in Availability Zones that provide the best spread of read replicas across Availability Zones.</p> <note> <p>This parameter is only valid if the <code>Engine</code> parameter is <code>redis</code>.</p> </note>',
            ),
          ),
        ]),
      ),
      AZMode: v.optional(
        v.intersect([
          AZModeSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Specifies whether the nodes in this Memcached cluster are created in a single Availability Zone or created across multiple Availability Zones in the cluster's region.</p> <p>This parameter is only supported for Memcached clusters.</p> <p>If the <code>AZMode</code> and <code>PreferredAvailabilityZones</code> are not specified, ElastiCache assumes <code>single-az</code> mode.</p>",
            ),
          ),
        ]),
      ),
      PreferredAvailabilityZone: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The EC2 Availability Zone in which the cluster is created.</p> <p>All nodes belonging to this cluster are placed in the preferred Availability Zone. If you want to create your nodes across multiple Availability Zones, use <code>PreferredAvailabilityZones</code>.</p> <p>Default: System chosen Availability Zone.</p>',
            ),
          ),
        ]),
      ),
      PreferredAvailabilityZones: v.optional(
        v.intersect([
          PreferredAvailabilityZoneListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A list of the Availability Zones in which cache nodes are created. The order of the zones in the list is not important.</p> <p>This option is only supported on Memcached.</p> <note> <p>If you are creating your cluster in an Amazon VPC (recommended) you can only locate nodes in Availability Zones that are associated with the subnets in the selected subnet group.</p> <p>The number of Availability Zones listed must equal the value of <code>NumCacheNodes</code>.</p> </note> <p>If you want all the nodes in the same Availability Zone, use <code>PreferredAvailabilityZone</code> instead, or repeat the Availability Zone multiple times in the list.</p> <p>Default: System chosen Availability Zones.</p>',
            ),
          ),
        ]),
      ),
      NumCacheNodes: v.optional(
        v.intersect([
          IntegerOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The initial number of cache nodes that the cluster has.</p> <p>For clusters running Redis, this value must be 1. For clusters running Memcached, this value must be between 1 and 40.</p> <p>If you need more than 40 nodes for your Memcached cluster, please fill out the ElastiCache Limit Increase Request form at <a href="http://aws.amazon.com/contact-us/elasticache-node-limit-request/">http://aws.amazon.com/contact-us/elasticache-node-limit-request/</a>.</p>',
            ),
          ),
        ]),
      ),
      CacheNodeType: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The compute and memory capacity of the nodes in the node group (shard).</p> <p>The following node types are supported by ElastiCache. Generally speaking, the current generation types provide more memory and computational power at lower cost when compared to their equivalent previous generation counterparts.</p> <ul> <li> <p>General purpose:</p> <ul> <li> <p>Current generation: </p> <p> <b>M6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward): <code>cache.m6g.large</code>, <code>cache.m6g.xlarge</code>, <code>cache.m6g.2xlarge</code>, <code>cache.m6g.4xlarge</code>, <code>cache.m6g.8xlarge</code>, <code>cache.m6g.12xlarge</code>, <code>cache.m6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>M5 node types:</b> <code>cache.m5.large</code>, <code>cache.m5.xlarge</code>, <code>cache.m5.2xlarge</code>, <code>cache.m5.4xlarge</code>, <code>cache.m5.12xlarge</code>, <code>cache.m5.24xlarge</code> </p> <p> <b>M4 node types:</b> <code>cache.m4.large</code>, <code>cache.m4.xlarge</code>, <code>cache.m4.2xlarge</code>, <code>cache.m4.4xlarge</code>, <code>cache.m4.10xlarge</code> </p> <p> <b>T4g node types</b> (available only for Redis engine version 5.0.6 onward and Memcached engine version 1.5.16 onward): <code>cache.t4g.micro</code>, <code>cache.t4g.small</code>, <code>cache.t4g.medium</code> </p> <p> <b>T3 node types:</b> <code>cache.t3.micro</code>, <code>cache.t3.small</code>, <code>cache.t3.medium</code> </p> <p> <b>T2 node types:</b> <code>cache.t2.micro</code>, <code>cache.t2.small</code>, <code>cache.t2.medium</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>T1 node types:</b> <code>cache.t1.micro</code> </p> <p> <b>M1 node types:</b> <code>cache.m1.small</code>, <code>cache.m1.medium</code>, <code>cache.m1.large</code>, <code>cache.m1.xlarge</code> </p> <p> <b>M3 node types:</b> <code>cache.m3.medium</code>, <code>cache.m3.large</code>, <code>cache.m3.xlarge</code>, <code>cache.m3.2xlarge</code> </p> </li> </ul> </li> <li> <p>Compute optimized:</p> <ul> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>C1 node types:</b> <code>cache.c1.xlarge</code> </p> </li> </ul> </li> <li> <p>Memory optimized:</p> <ul> <li> <p>Current generation: </p> <p> <b>R6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward).</p> <p> <code>cache.r6g.large</code>, <code>cache.r6g.xlarge</code>, <code>cache.r6g.2xlarge</code>, <code>cache.r6g.4xlarge</code>, <code>cache.r6g.8xlarge</code>, <code>cache.r6g.12xlarge</code>, <code>cache.r6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>R5 node types:</b> <code>cache.r5.large</code>, <code>cache.r5.xlarge</code>, <code>cache.r5.2xlarge</code>, <code>cache.r5.4xlarge</code>, <code>cache.r5.12xlarge</code>, <code>cache.r5.24xlarge</code> </p> <p> <b>R4 node types:</b> <code>cache.r4.large</code>, <code>cache.r4.xlarge</code>, <code>cache.r4.2xlarge</code>, <code>cache.r4.4xlarge</code>, <code>cache.r4.8xlarge</code>, <code>cache.r4.16xlarge</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>M2 node types:</b> <code>cache.m2.xlarge</code>, <code>cache.m2.2xlarge</code>, <code>cache.m2.4xlarge</code> </p> <p> <b>R3 node types:</b> <code>cache.r3.large</code>, <code>cache.r3.xlarge</code>, <code>cache.r3.2xlarge</code>, <code>cache.r3.4xlarge</code>, <code>cache.r3.8xlarge</code> </p> </li> </ul> </li> </ul> <p> <b>Additional node type info</b> </p> <ul> <li> <p>All current generation instance types are created in Amazon VPC by default.</p> </li> <li> <p>Redis append-only files (AOF) are not supported for T1 or T2 instances.</p> </li> <li> <p>Redis Multi-AZ with automatic failover is not supported on T1 instances.</p> </li> <li> <p>Redis configuration variables <code>appendonly</code> and <code>appendfsync</code> are not supported on Redis version 2.8.22 and later.</p> </li> </ul>',
            ),
          ),
        ]),
      ),
      Engine: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the cache engine to be used for this cluster.</p> <p>Valid values for this parameter are: <code>memcached</code> | <code>redis</code> </p>',
            ),
          ),
        ]),
      ),
      EngineVersion: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The version number of the cache engine to be used for this cluster. To view the supported cache engine versions, use the DescribeCacheEngineVersions operation.</p> <p> <b>Important:</b> You can upgrade to a newer engine version (see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/SelectEngine.html#VersionManagement">Selecting a Cache Engine and Version</a>), but you cannot downgrade to an earlier engine version. If you want to use an earlier engine version, you must delete the existing cluster or replication group and create it anew with the earlier engine version. </p>',
            ),
          ),
        ]),
      ),
      CacheParameterGroupName: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The name of the parameter group to associate with this cluster. If this argument is omitted, the default parameter group for the specified engine is used. You cannot use any parameter group which has <code>cluster-enabled='yes'</code> when creating a cluster.",
            ),
          ),
        ]),
      ),
      CacheSubnetGroupName: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the subnet group to be used for the cluster.</p> <p>Use this parameter only when you are creating a cluster in an Amazon Virtual Private Cloud (Amazon VPC).</p> <important> <p>If you\'re going to launch your cluster in an Amazon VPC, you need to create a subnet group before you start creating a cluster. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/SubnetGroups.html">Subnets and Subnet Groups</a>.</p> </important>',
            ),
          ),
        ]),
      ),
      CacheSecurityGroupNames: v.optional(
        v.intersect([
          CacheSecurityGroupNameListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A list of security group names to associate with this cluster.</p> <p>Use this parameter only when you are creating a cluster outside of an Amazon Virtual Private Cloud (Amazon VPC).</p>',
            ),
          ),
        ]),
      ),
      SecurityGroupIds: v.optional(
        v.intersect([
          SecurityGroupIdsListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>One or more VPC security groups associated with the cluster.</p> <p>Use this parameter only when you are creating a cluster in an Amazon Virtual Private Cloud (Amazon VPC).</p>',
            ),
          ),
        ]),
      ),
      Tags: v.optional(
        v.intersect([
          TagListSchema,
          v.pipe(v.any(), v.description('A list of tags to be added to this resource.')),
        ]),
      ),
      SnapshotArns: v.optional(
        v.intersect([
          SnapshotArnsListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A single-element string list containing an Amazon Resource Name (ARN) that uniquely identifies a Redis RDB snapshot file stored in Amazon S3. The snapshot file is used to populate the node group (shard). The Amazon S3 object name in the ARN cannot contain any commas.</p> <note> <p>This parameter is only valid if the <code>Engine</code> parameter is <code>redis</code>.</p> </note> <p>Example of an Amazon S3 ARN: <code>arn:aws:s3:::my_bucket/snapshot1.rdb</code> </p>',
            ),
          ),
        ]),
      ),
      SnapshotName: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of a Redis snapshot from which to restore data into the new node group (shard). The snapshot status changes to <code>restoring</code> while the new node group (shard) is being created.</p> <note> <p>This parameter is only valid if the <code>Engine</code> parameter is <code>redis</code>.</p> </note>',
            ),
          ),
        ]),
      ),
      PreferredMaintenanceWindow: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the weekly time range during which maintenance on the cluster is performed. It is specified as a range in the format ddd:hh24:mi-ddd:hh24:mi (24H Clock UTC). The minimum maintenance window is a 60 minute period. ',
            ),
          ),
        ]),
      ),
      Port: v.optional(
        v.intersect([
          IntegerOptionalSchema,
          v.pipe(
            v.any(),
            v.description('The port number on which each of the cache nodes accepts connections.'),
          ),
        ]),
      ),
      NotificationTopicArn: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Amazon Resource Name (ARN) of the Amazon Simple Notification Service (SNS) topic to which notifications are sent.</p> <note> <p>The Amazon SNS topic owner must be the same as the cluster owner.</p> </note>',
            ),
          ),
        ]),
      ),
      AutoMinorVersionUpgrade: v.optional(
        v.intersect([
          BooleanOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              ' If you are running Redis engine version 6.0 or later, set this parameter to yes if you want to opt-in to the next auto minor version upgrade campaign. This parameter is disabled for previous versions.  ',
            ),
          ),
        ]),
      ),
      SnapshotRetentionLimit: v.optional(
        v.intersect([
          IntegerOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The number of days for which ElastiCache retains automatic snapshots before deleting them. For example, if you set <code>SnapshotRetentionLimit</code> to 5, a snapshot taken today is retained for 5 days before being deleted.</p> <note> <p>This parameter is only valid if the <code>Engine</code> parameter is <code>redis</code>.</p> </note> <p>Default: 0 (i.e., automatic backups are disabled for this cache cluster).</p>',
            ),
          ),
        ]),
      ),
      SnapshotWindow: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The daily time range (in UTC) during which ElastiCache begins taking a daily snapshot of your node group (shard).</p> <p>Example: <code>05:00-09:00</code> </p> <p>If you do not specify this parameter, ElastiCache automatically chooses an appropriate time range.</p> <note> <p>This parameter is only valid if the <code>Engine</code> parameter is <code>redis</code>.</p> </note>',
            ),
          ),
        ]),
      ),
      AuthToken: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> <b>Reserved parameter.</b> The password used to access a password protected server.</p> <p>Password constraints:</p> <ul> <li> <p>Must be only printable ASCII characters.</p> </li> <li> <p>Must be at least 16 characters and no more than 128 characters in length.</p> </li> <li> <p>The only permitted printable special characters are !, &amp;, #, $, ^, &lt;, &gt;, and -. Other printable special characters cannot be used in the AUTH token.</p> </li> </ul> <p>For more information, see <a href="http://redis.io/commands/AUTH">AUTH password</a> at http://redis.io/commands/AUTH.</p>',
            ),
          ),
        ]),
      ),
      OutpostMode: v.optional(
        v.intersect([
          OutpostModeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies whether the nodes in the cluster are created in a single outpost or across multiple outposts.',
            ),
          ),
        ]),
      ),
      PreferredOutpostArn: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The outpost ARN in which the cache cluster is created.')),
        ]),
      ),
      PreferredOutpostArns: v.optional(
        v.intersect([
          PreferredOutpostArnListSchema,
          v.pipe(v.any(), v.description('The outpost ARNs in which the cache cluster is created.')),
        ]),
      ),
      LogDeliveryConfigurations: v.optional(
        v.intersect([
          LogDeliveryConfigurationRequestListSchema,
          v.pipe(
            v.any(),
            v.description('Specifies the destination, format and type of the logs. '),
          ),
        ]),
      ),
      TransitEncryptionEnabled: v.optional(
        v.intersect([
          BooleanOptionalSchema,
          v.pipe(
            v.any(),
            v.description('A flag that enables in-transit encryption when set to true.'),
          ),
        ]),
      ),
      NetworkType: v.optional(
        v.intersect([
          NetworkTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Must be either <code>ipv4</code> | <code>ipv6</code> | <code>dual_stack</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>. ',
            ),
          ),
        ]),
      ),
      IpDiscovery: v.optional(
        v.intersect([
          IpDiscoverySchema,
          v.pipe(
            v.any(),
            v.description(
              'The network type you choose when modifying a cluster, either <code>ipv4</code> | <code>ipv6</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents the input of a CreateCacheCluster operation.'),
  ),
  v.metadata({ ref: 'CreateCacheClusterMessage' }),
)

export type CreateCacheClusterMessage = v.InferOutput<typeof CreateCacheClusterMessageSchema>

export const CreateCacheParameterGroupMessageSchema = v.pipe(
  v.pipe(
    v.object({
      CacheParameterGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A user-specified name for the cache parameter group.')),
      ]),
      CacheParameterGroupFamily: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the cache parameter group family that the cache parameter group can be used with.</p> <p>Valid values are: <code>memcached1.4</code> | <code>memcached1.5</code> | <code>memcached1.6</code> | <code>redis2.6</code> | <code>redis2.8</code> | <code>redis3.2</code> | <code>redis4.0</code> | <code>redis5.0</code> | <code>redis6.x</code> | <code>redis7</code> </p>',
          ),
        ),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A user-specified description for the cache parameter group.'),
        ),
      ]),
      Tags: v.optional(
        v.intersect([
          TagListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of tags to be added to this resource. A tag is a key-value pair. A tag key must be accompanied by a tag value, although null is accepted.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents the input of a <code>CreateCacheParameterGroup</code> operation.'),
  ),
  v.metadata({ ref: 'CreateCacheParameterGroupMessage' }),
)

export type CreateCacheParameterGroupMessage = v.InferOutput<
  typeof CreateCacheParameterGroupMessageSchema
>

export const CreateCacheSecurityGroupMessageSchema = v.pipe(
  v.pipe(
    v.object({
      CacheSecurityGroupName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A name for the cache security group. This value is stored as a lowercase string.</p> <p>Constraints: Must contain no more than 255 alphanumeric characters. Cannot be the word "Default".</p> <p>Example: <code>mysecuritygroup</code> </p>',
          ),
        ),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A description for the cache security group.')),
      ]),
      Tags: v.optional(
        v.intersect([
          TagListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of tags to be added to this resource. A tag is a key-value pair. A tag key must be accompanied by a tag value, although null is accepted.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents the input of a <code>CreateCacheSecurityGroup</code> operation.'),
  ),
  v.metadata({ ref: 'CreateCacheSecurityGroupMessage' }),
)

export type CreateCacheSecurityGroupMessage = v.InferOutput<
  typeof CreateCacheSecurityGroupMessageSchema
>

export const SubnetIdentifierListSchema = v.pipe(
  v.array(v.intersect([StringSchema, v.any()])),
  v.metadata({ ref: 'SubnetIdentifierList' }),
)

export type SubnetIdentifierList = v.InferOutput<typeof SubnetIdentifierListSchema>

export const CreateCacheSubnetGroupMessageSchema = v.pipe(
  v.pipe(
    v.object({
      CacheSubnetGroupName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A name for the cache subnet group. This value is stored as a lowercase string.</p> <p>Constraints: Must contain no more than 255 alphanumeric characters or hyphens.</p> <p>Example: <code>mysubnetgroup</code> </p>',
          ),
        ),
      ]),
      CacheSubnetGroupDescription: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A description for the cache subnet group.')),
      ]),
      SubnetIds: v.intersect([
        SubnetIdentifierListSchema,
        v.pipe(v.any(), v.description('A list of VPC subnet IDs for the cache subnet group.')),
      ]),
      Tags: v.optional(
        v.intersect([
          TagListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of tags to be added to this resource. A tag is a key-value pair. A tag key must be accompanied by a tag value, although null is accepted.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents the input of a <code>CreateCacheSubnetGroup</code> operation.'),
  ),
  v.metadata({ ref: 'CreateCacheSubnetGroupMessage' }),
)

export type CreateCacheSubnetGroupMessage = v.InferOutput<
  typeof CreateCacheSubnetGroupMessageSchema
>

export const CreateGlobalReplicationGroupMessageSchema = v.pipe(
  v.object({
    GlobalReplicationGroupIdSuffix: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The suffix name of a Global datastore. Amazon ElastiCache automatically applies a prefix to the Global datastore ID when it is created. Each Amazon Region has its own prefix. For instance, a Global datastore ID created in the US-West-1 region will begin with "dsdfu" along with the suffix name you provide. The suffix, combined with the auto-generated prefix, guarantees uniqueness of the Global datastore name across multiple regions. </p> <p>For a full list of Amazon Regions and their respective Global datastore iD prefixes, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Redis-Global-Datastores-CLI.html">Using the Amazon CLI with Global datastores </a>.</p>',
        ),
      ),
    ]),
    GlobalReplicationGroupDescription: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Provides details of the Global datastore')),
      ]),
    ),
    PrimaryReplicationGroupId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the primary cluster that accepts writes and will replicate updates to the secondary cluster.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateGlobalReplicationGroupMessage' }),
)

export type CreateGlobalReplicationGroupMessage = v.InferOutput<
  typeof CreateGlobalReplicationGroupMessageSchema
>

export const NodeGroupConfigurationListSchema = v.pipe(
  v.array(v.intersect([NodeGroupConfigurationSchema, v.any()])),
  v.metadata({ ref: 'NodeGroupConfigurationList' }),
)

export type NodeGroupConfigurationList = v.InferOutput<typeof NodeGroupConfigurationListSchema>

export const UserGroupIdListInputSchema = v.pipe(
  v.pipe(v.array(UserGroupIdSchema), v.minLength(1)),
  v.metadata({ ref: 'UserGroupIdListInput' }),
)

export type UserGroupIdListInput = v.InferOutput<typeof UserGroupIdListInputSchema>

export const CreateReplicationGroupMessageSchema = v.pipe(
  v.pipe(
    v.object({
      ReplicationGroupId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The replication group identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>A name must contain from 1 to 40 alphanumeric characters or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>A name cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
          ),
        ),
      ]),
      ReplicationGroupDescription: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A user-created description for the replication group.')),
      ]),
      GlobalReplicationGroupId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the Global datastore')),
        ]),
      ),
      PrimaryClusterId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The identifier of the cluster that serves as the primary for this replication group. This cluster must already exist and have a status of <code>available</code>.</p> <p>This parameter is not required if <code>NumCacheClusters</code>, <code>NumNodeGroups</code>, or <code>ReplicasPerNodeGroup</code> is specified.</p>',
            ),
          ),
        ]),
      ),
      AutomaticFailoverEnabled: v.optional(
        v.intersect([
          BooleanOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies whether a read-only replica is automatically promoted to read/write primary if the existing primary fails.</p> <p> <code>AutomaticFailoverEnabled</code> must be enabled for Redis (cluster mode enabled) replication groups.</p> <p>Default: false</p>',
            ),
          ),
        ]),
      ),
      MultiAZEnabled: v.optional(
        v.intersect([
          BooleanOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              'A flag indicating if you have Multi-AZ enabled to enhance fault tolerance. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/AutoFailover.html">Minimizing Downtime: Multi-AZ</a>.',
            ),
          ),
        ]),
      ),
      NumCacheClusters: v.optional(
        v.intersect([
          IntegerOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The number of clusters this replication group initially has.</p> <p>This parameter is not used if there is more than one node group (shard). You should use <code>ReplicasPerNodeGroup</code> instead.</p> <p>If <code>AutomaticFailoverEnabled</code> is <code>true</code>, the value of this parameter must be at least 2. If <code>AutomaticFailoverEnabled</code> is <code>false</code> you can omit this parameter (it will default to 1), or you can explicitly set it to a value between 2 and 6.</p> <p>The maximum permitted value for <code>NumCacheClusters</code> is 6 (1 primary plus 5 replicas).</p>',
            ),
          ),
        ]),
      ),
      PreferredCacheClusterAZs: v.optional(
        v.intersect([
          AvailabilityZonesListSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>A list of EC2 Availability Zones in which the replication group's clusters are created. The order of the Availability Zones in the list is the order in which clusters are allocated. The primary cluster is created in the first AZ in the list.</p> <p>This parameter is not used if there is more than one node group (shard). You should use <code>NodeGroupConfiguration</code> instead.</p> <note> <p>If you are creating your replication group in an Amazon VPC (recommended), you can only locate clusters in Availability Zones associated with the subnets in the selected subnet group.</p> <p>The number of Availability Zones listed must equal the value of <code>NumCacheClusters</code>.</p> </note> <p>Default: system chosen Availability Zones.</p>",
            ),
          ),
        ]),
      ),
      NumNodeGroups: v.optional(
        v.intersect([
          IntegerOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An optional parameter that specifies the number of node groups (shards) for this Redis (cluster mode enabled) replication group. For Redis (cluster mode disabled) either omit this parameter or set it to 1.</p> <p>Default: 1</p>',
            ),
          ),
        ]),
      ),
      ReplicasPerNodeGroup: v.optional(
        v.intersect([
          IntegerOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              'An optional parameter that specifies the number of replica nodes in each node group (shard). Valid values are 0 to 5.',
            ),
          ),
        ]),
      ),
      NodeGroupConfiguration: v.optional(
        v.intersect([
          NodeGroupConfigurationListSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>A list of node group (shard) configuration options. Each node group (shard) configuration has the following members: <code>PrimaryAvailabilityZone</code>, <code>ReplicaAvailabilityZones</code>, <code>ReplicaCount</code>, and <code>Slots</code>.</p> <p>If you're creating a Redis (cluster mode disabled) or a Redis (cluster mode enabled) replication group, you can use this parameter to individually configure each node group (shard), or you can omit this parameter. However, it is required when seeding a Redis (cluster mode enabled) cluster from a S3 rdb file. You must configure each node group (shard) using this parameter because you must specify the slots for each node group.</p>",
            ),
          ),
        ]),
      ),
      CacheNodeType: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The compute and memory capacity of the nodes in the node group (shard).</p> <p>The following node types are supported by ElastiCache. Generally speaking, the current generation types provide more memory and computational power at lower cost when compared to their equivalent previous generation counterparts.</p> <ul> <li> <p>General purpose:</p> <ul> <li> <p>Current generation: </p> <p> <b>M6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward): <code>cache.m6g.large</code>, <code>cache.m6g.xlarge</code>, <code>cache.m6g.2xlarge</code>, <code>cache.m6g.4xlarge</code>, <code>cache.m6g.8xlarge</code>, <code>cache.m6g.12xlarge</code>, <code>cache.m6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>M5 node types:</b> <code>cache.m5.large</code>, <code>cache.m5.xlarge</code>, <code>cache.m5.2xlarge</code>, <code>cache.m5.4xlarge</code>, <code>cache.m5.12xlarge</code>, <code>cache.m5.24xlarge</code> </p> <p> <b>M4 node types:</b> <code>cache.m4.large</code>, <code>cache.m4.xlarge</code>, <code>cache.m4.2xlarge</code>, <code>cache.m4.4xlarge</code>, <code>cache.m4.10xlarge</code> </p> <p> <b>T4g node types</b> (available only for Redis engine version 5.0.6 onward and Memcached engine version 1.5.16 onward): <code>cache.t4g.micro</code>, <code>cache.t4g.small</code>, <code>cache.t4g.medium</code> </p> <p> <b>T3 node types:</b> <code>cache.t3.micro</code>, <code>cache.t3.small</code>, <code>cache.t3.medium</code> </p> <p> <b>T2 node types:</b> <code>cache.t2.micro</code>, <code>cache.t2.small</code>, <code>cache.t2.medium</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>T1 node types:</b> <code>cache.t1.micro</code> </p> <p> <b>M1 node types:</b> <code>cache.m1.small</code>, <code>cache.m1.medium</code>, <code>cache.m1.large</code>, <code>cache.m1.xlarge</code> </p> <p> <b>M3 node types:</b> <code>cache.m3.medium</code>, <code>cache.m3.large</code>, <code>cache.m3.xlarge</code>, <code>cache.m3.2xlarge</code> </p> </li> </ul> </li> <li> <p>Compute optimized:</p> <ul> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>C1 node types:</b> <code>cache.c1.xlarge</code> </p> </li> </ul> </li> <li> <p>Memory optimized:</p> <ul> <li> <p>Current generation: </p> <p> <b>R6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward).</p> <p> <code>cache.r6g.large</code>, <code>cache.r6g.xlarge</code>, <code>cache.r6g.2xlarge</code>, <code>cache.r6g.4xlarge</code>, <code>cache.r6g.8xlarge</code>, <code>cache.r6g.12xlarge</code>, <code>cache.r6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>R5 node types:</b> <code>cache.r5.large</code>, <code>cache.r5.xlarge</code>, <code>cache.r5.2xlarge</code>, <code>cache.r5.4xlarge</code>, <code>cache.r5.12xlarge</code>, <code>cache.r5.24xlarge</code> </p> <p> <b>R4 node types:</b> <code>cache.r4.large</code>, <code>cache.r4.xlarge</code>, <code>cache.r4.2xlarge</code>, <code>cache.r4.4xlarge</code>, <code>cache.r4.8xlarge</code>, <code>cache.r4.16xlarge</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>M2 node types:</b> <code>cache.m2.xlarge</code>, <code>cache.m2.2xlarge</code>, <code>cache.m2.4xlarge</code> </p> <p> <b>R3 node types:</b> <code>cache.r3.large</code>, <code>cache.r3.xlarge</code>, <code>cache.r3.2xlarge</code>, <code>cache.r3.4xlarge</code>, <code>cache.r3.8xlarge</code> </p> </li> </ul> </li> </ul> <p> <b>Additional node type info</b> </p> <ul> <li> <p>All current generation instance types are created in Amazon VPC by default.</p> </li> <li> <p>Redis append-only files (AOF) are not supported for T1 or T2 instances.</p> </li> <li> <p>Redis Multi-AZ with automatic failover is not supported on T1 instances.</p> </li> <li> <p>Redis configuration variables <code>appendonly</code> and <code>appendfsync</code> are not supported on Redis version 2.8.22 and later.</p> </li> </ul>',
            ),
          ),
        ]),
      ),
      Engine: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the cache engine to be used for the clusters in this replication group. The value must be set to <code>Redis</code>.',
            ),
          ),
        ]),
      ),
      EngineVersion: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The version number of the cache engine to be used for the clusters in this replication group. To view the supported cache engine versions, use the <code>DescribeCacheEngineVersions</code> operation.</p> <p> <b>Important:</b> You can upgrade to a newer engine version (see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/SelectEngine.html#VersionManagement">Selecting a Cache Engine and Version</a>) in the <i>ElastiCache User Guide</i>, but you cannot downgrade to an earlier engine version. If you want to use an earlier engine version, you must delete the existing cluster or replication group and create it anew with the earlier engine version. </p>',
            ),
          ),
        ]),
      ),
      CacheParameterGroupName: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the parameter group to associate with this replication group. If this argument is omitted, the default cache parameter group for the specified engine is used.</p> <p>If you are running Redis version 3.2.4 or later, only one node group (shard), and want to use a default parameter group, we recommend that you specify the parameter group by name. </p> <ul> <li> <p>To create a Redis (cluster mode disabled) replication group, use <code>CacheParameterGroupName=default.redis3.2</code>.</p> </li> <li> <p>To create a Redis (cluster mode enabled) replication group, use <code>CacheParameterGroupName=default.redis3.2.cluster.on</code>.</p> </li> </ul>',
            ),
          ),
        ]),
      ),
      CacheSubnetGroupName: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the cache subnet group to be used for the replication group.</p> <important> <p>If you\'re going to launch your cluster in an Amazon VPC, you need to create a subnet group before you start creating a cluster. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/SubnetGroups.html">Subnets and Subnet Groups</a>.</p> </important>',
            ),
          ),
        ]),
      ),
      CacheSecurityGroupNames: v.optional(
        v.intersect([
          CacheSecurityGroupNameListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of cache security group names to associate with this replication group.',
            ),
          ),
        ]),
      ),
      SecurityGroupIds: v.optional(
        v.intersect([
          SecurityGroupIdsListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>One or more Amazon VPC security groups associated with this replication group.</p> <p>Use this parameter only when you are creating a replication group in an Amazon Virtual Private Cloud (Amazon VPC).</p>',
            ),
          ),
        ]),
      ),
      Tags: v.optional(
        v.intersect([
          TagListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of tags to be added to this resource. Tags are comma-separated key,value pairs (e.g. Key=<code>myKey</code>, Value=<code>myKeyValue</code>. You can include multiple tags as shown following: Key=<code>myKey</code>, Value=<code>myKeyValue</code> Key=<code>mySecondKey</code>, Value=<code>mySecondKeyValue</code>. Tags on replication groups will be replicated to all nodes.',
            ),
          ),
        ]),
      ),
      SnapshotArns: v.optional(
        v.intersect([
          SnapshotArnsListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A list of Amazon Resource Names (ARN) that uniquely identify the Redis RDB snapshot files stored in Amazon S3. The snapshot files are used to populate the new replication group. The Amazon S3 object name in the ARN cannot contain any commas. The new replication group will have the number of node groups (console: shards) specified by the parameter <i>NumNodeGroups</i> or the number of node groups configured by <i>NodeGroupConfiguration</i> regardless of the number of ARNs specified here.</p> <p>Example of an Amazon S3 ARN: <code>arn:aws:s3:::my_bucket/snapshot1.rdb</code> </p>',
            ),
          ),
        ]),
      ),
      SnapshotName: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of a snapshot from which to restore data into the new replication group. The snapshot status changes to <code>restoring</code> while the new replication group is being created.',
            ),
          ),
        ]),
      ),
      PreferredMaintenanceWindow: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the weekly time range during which maintenance on the cluster is performed. It is specified as a range in the format ddd:hh24:mi-ddd:hh24:mi (24H Clock UTC). The minimum maintenance window is a 60 minute period. Valid values for <code>ddd</code> are:</p> <p>Specifies the weekly time range during which maintenance on the cluster is performed. It is specified as a range in the format ddd:hh24:mi-ddd:hh24:mi (24H Clock UTC). The minimum maintenance window is a 60 minute period.</p> <p>Valid values for <code>ddd</code> are:</p> <ul> <li> <p> <code>sun</code> </p> </li> <li> <p> <code>mon</code> </p> </li> <li> <p> <code>tue</code> </p> </li> <li> <p> <code>wed</code> </p> </li> <li> <p> <code>thu</code> </p> </li> <li> <p> <code>fri</code> </p> </li> <li> <p> <code>sat</code> </p> </li> </ul> <p>Example: <code>sun:23:00-mon:01:30</code> </p>',
            ),
          ),
        ]),
      ),
      Port: v.optional(
        v.intersect([
          IntegerOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              'The port number on which each member of the replication group accepts connections.',
            ),
          ),
        ]),
      ),
      NotificationTopicArn: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Amazon Resource Name (ARN) of the Amazon Simple Notification Service (SNS) topic to which notifications are sent.</p> <note> <p>The Amazon SNS topic owner must be the same as the cluster owner.</p> </note>',
            ),
          ),
        ]),
      ),
      AutoMinorVersionUpgrade: v.optional(
        v.intersect([
          BooleanOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              ' If you are running Redis engine version 6.0 or later, set this parameter to yes if you want to opt-in to the next auto minor version upgrade campaign. This parameter is disabled for previous versions.  ',
            ),
          ),
        ]),
      ),
      SnapshotRetentionLimit: v.optional(
        v.intersect([
          IntegerOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The number of days for which ElastiCache retains automatic snapshots before deleting them. For example, if you set <code>SnapshotRetentionLimit</code> to 5, a snapshot that was taken today is retained for 5 days before being deleted.</p> <p>Default: 0 (i.e., automatic backups are disabled for this cluster).</p>',
            ),
          ),
        ]),
      ),
      SnapshotWindow: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The daily time range (in UTC) during which ElastiCache begins taking a daily snapshot of your node group (shard).</p> <p>Example: <code>05:00-09:00</code> </p> <p>If you do not specify this parameter, ElastiCache automatically chooses an appropriate time range.</p>',
            ),
          ),
        ]),
      ),
      AuthToken: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> <b>Reserved parameter.</b> The password used to access a password protected server.</p> <p> <code>AuthToken</code> can be specified only on replication groups where <code>TransitEncryptionEnabled</code> is <code>true</code>.</p> <important> <p>For HIPAA compliance, you must specify <code>TransitEncryptionEnabled</code> as <code>true</code>, an <code>AuthToken</code>, and a <code>CacheSubnetGroup</code>.</p> </important> <p>Password constraints:</p> <ul> <li> <p>Must be only printable ASCII characters.</p> </li> <li> <p>Must be at least 16 characters and no more than 128 characters in length.</p> </li> <li> <p>The only permitted printable special characters are !, &amp;, #, $, ^, &lt;, &gt;, and -. Other printable special characters cannot be used in the AUTH token.</p> </li> </ul> <p>For more information, see <a href="http://redis.io/commands/AUTH">AUTH password</a> at http://redis.io/commands/AUTH.</p>',
            ),
          ),
        ]),
      ),
      TransitEncryptionEnabled: v.optional(
        v.intersect([
          BooleanOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A flag that enables in-transit encryption when set to <code>true</code>.</p> <p>This parameter is valid only if the <code>Engine</code> parameter is <code>redis</code>, the <code>EngineVersion</code> parameter is <code>3.2.6</code>, <code>4.x</code> or later, and the cluster is being created in an Amazon VPC.</p> <p>If you enable in-transit encryption, you must also specify a value for <code>CacheSubnetGroup</code>.</p> <p> <b>Required:</b> Only available when creating a replication group in an Amazon VPC using redis version <code>3.2.6</code>, <code>4.x</code> or later.</p> <p>Default: <code>false</code> </p> <important> <p>For HIPAA compliance, you must specify <code>TransitEncryptionEnabled</code> as <code>true</code>, an <code>AuthToken</code>, and a <code>CacheSubnetGroup</code>.</p> </important>',
            ),
          ),
        ]),
      ),
      AtRestEncryptionEnabled: v.optional(
        v.intersect([
          BooleanOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A flag that enables encryption at rest when set to <code>true</code>.</p> <p>You cannot modify the value of <code>AtRestEncryptionEnabled</code> after the replication group is created. To enable encryption at rest on a replication group you must set <code>AtRestEncryptionEnabled</code> to <code>true</code> when you create the replication group. </p> <p> <b>Required:</b> Only available when creating a replication group in an Amazon VPC using redis version <code>3.2.6</code>, <code>4.x</code> or later.</p> <p>Default: <code>false</code> </p>',
            ),
          ),
        ]),
      ),
      KmsKeyId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the KMS key used to encrypt the disk in the cluster.'),
          ),
        ]),
      ),
      UserGroupIds: v.optional(
        v.intersect([
          UserGroupIdListInputSchema,
          v.pipe(v.any(), v.description('The user group to associate with the replication group.')),
        ]),
      ),
      LogDeliveryConfigurations: v.optional(
        v.intersect([
          LogDeliveryConfigurationRequestListSchema,
          v.pipe(v.any(), v.description('Specifies the destination, format and type of the logs.')),
        ]),
      ),
      DataTieringEnabled: v.optional(
        v.intersect([
          BooleanOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              'Enables data tiering. Data tiering is only supported for replication groups using the r6gd node type. This parameter must be set to true when using r6gd nodes. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/data-tiering.html">Data tiering</a>.',
            ),
          ),
        ]),
      ),
      NetworkType: v.optional(
        v.intersect([
          NetworkTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Must be either <code>ipv4</code> | <code>ipv6</code> | <code>dual_stack</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
            ),
          ),
        ]),
      ),
      IpDiscovery: v.optional(
        v.intersect([
          IpDiscoverySchema,
          v.pipe(
            v.any(),
            v.description(
              'The network type you choose when creating a replication group, either <code>ipv4</code> | <code>ipv6</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
            ),
          ),
        ]),
      ),
      TransitEncryptionMode: v.optional(
        v.intersect([
          TransitEncryptionModeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A setting that allows you to migrate your clients to use in-transit encryption, with no downtime.</p> <p>When setting <code>TransitEncryptionEnabled</code> to <code>true</code>, you can set your <code>TransitEncryptionMode</code> to <code>preferred</code> in the same request, to allow both encrypted and unencrypted connections at the same time. Once you migrate all your Redis clients to use encrypted connections you can modify the value to <code>required</code> to allow encrypted connections only.</p> <p>Setting <code>TransitEncryptionMode</code> to <code>required</code> is a two-step process that requires you to first set the <code>TransitEncryptionMode</code> to <code>preferred</code>, after that you can set <code>TransitEncryptionMode</code> to <code>required</code>.</p> <p>This process will not trigger the replacement of the replication group.</p>',
            ),
          ),
        ]),
      ),
      ClusterMode: v.optional(
        v.intersect([
          ClusterModeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Enabled or Disabled. To modify cluster mode from Disabled to Enabled, you must first set the cluster mode to Compatible. Compatible mode allows your Redis clients to connect using both cluster mode enabled and cluster mode disabled. After you migrate all Redis clients to use cluster mode enabled, you can then complete cluster mode configuration and set the cluster mode to Enabled.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents the input of a <code>CreateReplicationGroup</code> operation.'),
  ),
  v.metadata({ ref: 'CreateReplicationGroupMessage' }),
)

export type CreateReplicationGroupMessage = v.InferOutput<
  typeof CreateReplicationGroupMessageSchema
>

export const CreateSnapshotMessageSchema = v.pipe(
  v.pipe(
    v.object({
      ReplicationGroupId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of an existing replication group. The snapshot is created from this replication group.',
            ),
          ),
        ]),
      ),
      CacheClusterId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of an existing cluster. The snapshot is created from this cluster.',
            ),
          ),
        ]),
      ),
      SnapshotName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A name for the snapshot being created.')),
      ]),
      KmsKeyId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ID of the KMS key used to encrypt the snapshot.')),
        ]),
      ),
      Tags: v.optional(
        v.intersect([
          TagListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of tags to be added to this resource. A tag is a key-value pair. A tag key must be accompanied by a tag value, although null is accepted.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents the input of a <code>CreateSnapshot</code> operation.'),
  ),
  v.metadata({ ref: 'CreateSnapshotMessage' }),
)

export type CreateSnapshotMessage = v.InferOutput<typeof CreateSnapshotMessageSchema>

export const UserIdListInputSchema = v.pipe(
  v.pipe(v.array(UserIdSchema), v.minLength(1)),
  v.metadata({ ref: 'UserIdListInput' }),
)

export type UserIdListInput = v.InferOutput<typeof UserIdListInputSchema>

export const CreateUserGroupMessageSchema = v.pipe(
  v.object({
    UserGroupId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ID of the user group.')),
    ]),
    Engine: v.intersect([
      EngineTypeSchema,
      v.pipe(v.any(), v.description('The current supported value is Redis. ')),
    ]),
    UserIds: v.optional(
      v.intersect([
        UserIdListInputSchema,
        v.pipe(v.any(), v.description('The list of user IDs that belong to the user group.')),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of tags to be added to this resource. A tag is a key-value pair. A tag key must be accompanied by a tag value, although null is accepted.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateUserGroupMessage' }),
)

export type CreateUserGroupMessage = v.InferOutput<typeof CreateUserGroupMessageSchema>

export const UserNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.metadata({ ref: 'UserName' }),
)

export type UserName = v.InferOutput<typeof UserNameSchema>

export const CreateUserMessageSchema = v.pipe(
  v.object({
    UserId: v.intersect([UserIdSchema, v.pipe(v.any(), v.description('The ID of the user.'))]),
    UserName: v.intersect([
      UserNameSchema,
      v.pipe(v.any(), v.description('The username of the user.')),
    ]),
    Engine: v.intersect([
      EngineTypeSchema,
      v.pipe(v.any(), v.description('The current supported value is Redis. ')),
    ]),
    Passwords: v.optional(
      v.intersect([
        PasswordListInputSchema,
        v.pipe(
          v.any(),
          v.description(
            'Passwords used for this user. You can create up to two passwords for each user.',
          ),
        ),
      ]),
    ),
    AccessString: v.intersect([
      AccessStringSchema,
      v.pipe(v.any(), v.description('Access permissions string used for this user.')),
    ]),
    NoPasswordRequired: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(v.any(), v.description('Indicates a password is not required for this user.')),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of tags to be added to this resource. A tag is a key-value pair. A tag key must be accompanied by a tag value, although null is accepted.',
          ),
        ),
      ]),
    ),
    AuthenticationMode: v.optional(
      v.intersect([
        AuthenticationModeSchema,
        v.pipe(v.any(), v.description('Specifies how to authenticate the user.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateUserMessage' }),
)

export type CreateUserMessage = v.InferOutput<typeof CreateUserMessageSchema>

export const CustomerNodeEndpointListSchema = v.pipe(
  v.array(CustomerNodeEndpointSchema),
  v.metadata({ ref: 'CustomerNodeEndpointList' }),
)

export type CustomerNodeEndpointList = v.InferOutput<typeof CustomerNodeEndpointListSchema>

export const GlobalNodeGroupIdListSchema = v.pipe(
  v.array(v.intersect([StringSchema, v.any()])),
  v.metadata({ ref: 'GlobalNodeGroupIdList' }),
)

export type GlobalNodeGroupIdList = v.InferOutput<typeof GlobalNodeGroupIdListSchema>

export const DecreaseNodeGroupsInGlobalReplicationGroupMessageSchema = v.pipe(
  v.object({
    GlobalReplicationGroupId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the Global datastore')),
    ]),
    NodeGroupCount: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of node groups (shards) that results from the modification of the shard configuration',
        ),
      ),
    ]),
    GlobalNodeGroupsToRemove: v.optional(
      v.intersect([
        GlobalNodeGroupIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the value of NodeGroupCount is less than the current number of node groups (shards), then either NodeGroupsToRemove or NodeGroupsToRetain is required. GlobalNodeGroupsToRemove is a list of NodeGroupIds to remove from the cluster. ElastiCache for Redis will attempt to remove all node groups listed by GlobalNodeGroupsToRemove from the cluster. ',
          ),
        ),
      ]),
    ),
    GlobalNodeGroupsToRetain: v.optional(
      v.intersect([
        GlobalNodeGroupIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the value of NodeGroupCount is less than the current number of node groups (shards), then either NodeGroupsToRemove or NodeGroupsToRetain is required. GlobalNodeGroupsToRetain is a list of NodeGroupIds to retain from the cluster. ElastiCache for Redis will attempt to retain all node groups listed by GlobalNodeGroupsToRetain from the cluster. ',
          ),
        ),
      ]),
    ),
    ApplyImmediately: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates that the shard reconfiguration process begins immediately. At present, the only permitted value for this parameter is true. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DecreaseNodeGroupsInGlobalReplicationGroupMessage' }),
)

export type DecreaseNodeGroupsInGlobalReplicationGroupMessage = v.InferOutput<
  typeof DecreaseNodeGroupsInGlobalReplicationGroupMessageSchema
>

export const ReplicaConfigurationListSchema = v.pipe(
  v.array(v.intersect([ConfigureShardSchema, v.any()])),
  v.metadata({ ref: 'ReplicaConfigurationList' }),
)

export type ReplicaConfigurationList = v.InferOutput<typeof ReplicaConfigurationListSchema>

export const RemoveReplicasListSchema = v.pipe(
  v.array(StringSchema),
  v.metadata({ ref: 'RemoveReplicasList' }),
)

export type RemoveReplicasList = v.InferOutput<typeof RemoveReplicasListSchema>

export const DecreaseReplicaCountMessageSchema = v.pipe(
  v.object({
    ReplicationGroupId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The id of the replication group from which you want to remove replica nodes.',
        ),
      ),
    ]),
    NewReplicaCount: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The number of read replica nodes you want at the completion of this operation. For Redis (cluster mode disabled) replication groups, this is the number of replica nodes in the replication group. For Redis (cluster mode enabled) replication groups, this is the number of replica nodes in each of the replication group's node groups.</p> <p>The minimum number of replicas in a shard or replication group is:</p> <ul> <li> <p>Redis (cluster mode disabled)</p> <ul> <li> <p>If Multi-AZ is enabled: 1</p> </li> <li> <p>If Multi-AZ is not enabled: 0</p> </li> </ul> </li> <li> <p>Redis (cluster mode enabled): 0 (though you will not be able to failover to a replica if your primary node fails)</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    ReplicaConfiguration: v.optional(
      v.intersect([
        ReplicaConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>ConfigureShard</code> objects that can be used to configure each shard in a Redis (cluster mode enabled) replication group. The <code>ConfigureShard</code> has three members: <code>NewReplicaCount</code>, <code>NodeGroupId</code>, and <code>PreferredAvailabilityZones</code>.',
          ),
        ),
      ]),
    ),
    ReplicasToRemove: v.optional(
      v.intersect([
        RemoveReplicasListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the node ids to remove from the replication group or node group (shard).',
          ),
        ),
      ]),
    ),
    ApplyImmediately: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'If <code>True</code>, the number of replica nodes is decreased immediately. <code>ApplyImmediately=False</code> is not currently supported.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DecreaseReplicaCountMessage' }),
)

export type DecreaseReplicaCountMessage = v.InferOutput<typeof DecreaseReplicaCountMessageSchema>

export const DeleteCacheClusterMessageSchema = v.pipe(
  v.pipe(
    v.object({
      CacheClusterId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The cluster identifier for the cluster to be deleted. This parameter is not case sensitive.',
          ),
        ),
      ]),
      FinalSnapshotIdentifier: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The user-supplied name of a final cluster snapshot. This is the unique name that identifies the snapshot. ElastiCache creates the snapshot, and then deletes the cluster immediately afterward.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents the input of a <code>DeleteCacheCluster</code> operation.'),
  ),
  v.metadata({ ref: 'DeleteCacheClusterMessage' }),
)

export type DeleteCacheClusterMessage = v.InferOutput<typeof DeleteCacheClusterMessageSchema>

export const DeleteCacheParameterGroupMessageSchema = v.pipe(
  v.pipe(
    v.object({
      CacheParameterGroupName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the cache parameter group to delete.</p> <note> <p>The specified cache security group must not be associated with any clusters.</p> </note>',
          ),
        ),
      ]),
    }),
    v.description('Represents the input of a <code>DeleteCacheParameterGroup</code> operation.'),
  ),
  v.metadata({ ref: 'DeleteCacheParameterGroupMessage' }),
)

export type DeleteCacheParameterGroupMessage = v.InferOutput<
  typeof DeleteCacheParameterGroupMessageSchema
>

export const DeleteCacheSecurityGroupMessageSchema = v.pipe(
  v.pipe(
    v.object({
      CacheSecurityGroupName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the cache security group to delete.</p> <note> <p>You cannot delete the default security group.</p> </note>',
          ),
        ),
      ]),
    }),
    v.description('Represents the input of a <code>DeleteCacheSecurityGroup</code> operation.'),
  ),
  v.metadata({ ref: 'DeleteCacheSecurityGroupMessage' }),
)

export type DeleteCacheSecurityGroupMessage = v.InferOutput<
  typeof DeleteCacheSecurityGroupMessageSchema
>

export const DeleteCacheSubnetGroupMessageSchema = v.pipe(
  v.pipe(
    v.object({
      CacheSubnetGroupName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the cache subnet group to delete.</p> <p>Constraints: Must contain no more than 255 alphanumeric characters or hyphens.</p>',
          ),
        ),
      ]),
    }),
    v.description('Represents the input of a <code>DeleteCacheSubnetGroup</code> operation.'),
  ),
  v.metadata({ ref: 'DeleteCacheSubnetGroupMessage' }),
)

export type DeleteCacheSubnetGroupMessage = v.InferOutput<
  typeof DeleteCacheSubnetGroupMessageSchema
>

export const DeleteGlobalReplicationGroupMessageSchema = v.pipe(
  v.object({
    GlobalReplicationGroupId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the Global datastore')),
    ]),
    RetainPrimaryReplicationGroup: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'The primary replication group is retained as a standalone replication group. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteGlobalReplicationGroupMessage' }),
)

export type DeleteGlobalReplicationGroupMessage = v.InferOutput<
  typeof DeleteGlobalReplicationGroupMessageSchema
>

export const DeleteReplicationGroupMessageSchema = v.pipe(
  v.pipe(
    v.object({
      ReplicationGroupId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the cluster to be deleted. This parameter is not case sensitive.',
          ),
        ),
      ]),
      RetainPrimaryCluster: v.optional(
        v.intersect([
          BooleanOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              'If set to <code>true</code>, all of the read replicas are deleted, but the primary node is retained.',
            ),
          ),
        ]),
      ),
      FinalSnapshotIdentifier: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of a final node group (shard) snapshot. ElastiCache creates the snapshot from the primary node in the cluster, rather than one of the replicas; this is to ensure that it captures the freshest data. After the final snapshot is taken, the replication group is immediately deleted.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents the input of a <code>DeleteReplicationGroup</code> operation.'),
  ),
  v.metadata({ ref: 'DeleteReplicationGroupMessage' }),
)

export type DeleteReplicationGroupMessage = v.InferOutput<
  typeof DeleteReplicationGroupMessageSchema
>

export const DeleteSnapshotMessageSchema = v.pipe(
  v.pipe(
    v.object({
      SnapshotName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the snapshot to be deleted.')),
      ]),
    }),
    v.description('Represents the input of a <code>DeleteSnapshot</code> operation.'),
  ),
  v.metadata({ ref: 'DeleteSnapshotMessage' }),
)

export type DeleteSnapshotMessage = v.InferOutput<typeof DeleteSnapshotMessageSchema>

export const DeleteUserGroupMessageSchema = v.pipe(
  v.object({
    UserGroupId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ID of the user group.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteUserGroupMessage' }),
)

export type DeleteUserGroupMessage = v.InferOutput<typeof DeleteUserGroupMessageSchema>

export const DeleteUserMessageSchema = v.pipe(
  v.object({
    UserId: v.intersect([UserIdSchema, v.pipe(v.any(), v.description('The ID of the user.'))]),
  }),
  v.metadata({ ref: 'DeleteUserMessage' }),
)

export type DeleteUserMessage = v.InferOutput<typeof DeleteUserMessageSchema>

export const DescribeCacheClustersMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CacheClusterId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The user-supplied cluster identifier. If this parameter is specified, only information about that specific cluster is returned. This parameter isn't case sensitive.",
            ),
          ),
        ]),
        MaxRecords: v.intersect([
          IntegerOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
            ),
          ),
        ]),
        Marker: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
            ),
          ),
        ]),
        ShowCacheNodeInfo: v.intersect([
          BooleanOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              'An optional flag that can be included in the <code>DescribeCacheCluster</code> request to retrieve information about the individual cache nodes.',
            ),
          ),
        ]),
        ShowCacheClustersNotInReplicationGroups: v.intersect([
          BooleanOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              'An optional flag that can be included in the <code>DescribeCacheCluster</code> request to show only nodes (API/CLI: clusters) that are not members of a replication group. In practice, this mean Memcached and single node Redis clusters.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the input of a <code>DescribeCacheClusters</code> operation.'),
  ),
  v.metadata({ ref: 'DescribeCacheClustersMessage' }),
)

export type DescribeCacheClustersMessage = v.InferOutput<typeof DescribeCacheClustersMessageSchema>

export const DescribeCacheEngineVersionsMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Engine: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The cache engine to return. Valid values: <code>memcached</code> | <code>redis</code> ',
            ),
          ),
        ]),
        EngineVersion: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The cache engine version to return.</p> <p>Example: <code>1.4.14</code> </p>',
            ),
          ),
        ]),
        CacheParameterGroupFamily: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of a specific cache parameter group family to return details for.</p> <p>Valid values are: <code>memcached1.4</code> | <code>memcached1.5</code> | <code>memcached1.6</code> | <code>redis2.6</code> | <code>redis2.8</code> | <code>redis3.2</code> | <code>redis4.0</code> | <code>redis5.0</code> | <code>redis6.x</code> | <code>redis6.2</code> | <code>redis7</code> </p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 alphanumeric characters</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul>',
            ),
          ),
        ]),
        MaxRecords: v.intersect([
          IntegerOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
            ),
          ),
        ]),
        Marker: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
            ),
          ),
        ]),
        DefaultOnly: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'If <code>true</code>, specifies that only the default version of the specified engine or engine and major version combination is to be returned.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the input of a <code>DescribeCacheEngineVersions</code> operation.'),
  ),
  v.metadata({ ref: 'DescribeCacheEngineVersionsMessage' }),
)

export type DescribeCacheEngineVersionsMessage = v.InferOutput<
  typeof DescribeCacheEngineVersionsMessageSchema
>

export const DescribeCacheParameterGroupsMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CacheParameterGroupName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The name of a specific cache parameter group to return details for.'),
          ),
        ]),
        MaxRecords: v.intersect([
          IntegerOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
            ),
          ),
        ]),
        Marker: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the input of a <code>DescribeCacheParameterGroups</code> operation.'),
  ),
  v.metadata({ ref: 'DescribeCacheParameterGroupsMessage' }),
)

export type DescribeCacheParameterGroupsMessage = v.InferOutput<
  typeof DescribeCacheParameterGroupsMessageSchema
>

export const DescribeCacheParametersMessageSchema = v.pipe(
  v.pipe(
    v.object({
      CacheParameterGroupName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of a specific cache parameter group to return details for.'),
        ),
      ]),
      Source: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The parameter types to return.</p> <p>Valid values: <code>user</code> | <code>system</code> | <code>engine-default</code> </p>',
            ),
          ),
        ]),
      ),
      MaxRecords: v.optional(
        v.intersect([
          IntegerOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
            ),
          ),
        ]),
      ),
      Marker: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents the input of a <code>DescribeCacheParameters</code> operation.'),
  ),
  v.metadata({ ref: 'DescribeCacheParametersMessage' }),
)

export type DescribeCacheParametersMessage = v.InferOutput<
  typeof DescribeCacheParametersMessageSchema
>

export const DescribeCacheSecurityGroupsMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CacheSecurityGroupName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The name of the cache security group to return details for.'),
          ),
        ]),
        MaxRecords: v.intersect([
          IntegerOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
            ),
          ),
        ]),
        Marker: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the input of a <code>DescribeCacheSecurityGroups</code> operation.'),
  ),
  v.metadata({ ref: 'DescribeCacheSecurityGroupsMessage' }),
)

export type DescribeCacheSecurityGroupsMessage = v.InferOutput<
  typeof DescribeCacheSecurityGroupsMessageSchema
>

export const DescribeCacheSubnetGroupsMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CacheSubnetGroupName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The name of the cache subnet group to return details for.'),
          ),
        ]),
        MaxRecords: v.intersect([
          IntegerOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
            ),
          ),
        ]),
        Marker: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the input of a <code>DescribeCacheSubnetGroups</code> operation.'),
  ),
  v.metadata({ ref: 'DescribeCacheSubnetGroupsMessage' }),
)

export type DescribeCacheSubnetGroupsMessage = v.InferOutput<
  typeof DescribeCacheSubnetGroupsMessageSchema
>

export const DescribeEngineDefaultParametersMessageSchema = v.pipe(
  v.pipe(
    v.object({
      CacheParameterGroupFamily: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the cache parameter group family.</p> <p>Valid values are: <code>memcached1.4</code> | <code>memcached1.5</code> | <code>memcached1.6</code> | <code>redis2.6</code> | <code>redis2.8</code> | <code>redis3.2</code> | <code>redis4.0</code> | <code>redis5.0</code> | <code>redis6.x</code> | <code>redis6.2</code> | <code>redis7</code> </p>',
          ),
        ),
      ]),
      MaxRecords: v.optional(
        v.intersect([
          IntegerOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
            ),
          ),
        ]),
      ),
      Marker: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Represents the input of a <code>DescribeEngineDefaultParameters</code> operation.',
    ),
  ),
  v.metadata({ ref: 'DescribeEngineDefaultParametersMessage' }),
)

export type DescribeEngineDefaultParametersMessage = v.InferOutput<
  typeof DescribeEngineDefaultParametersMessageSchema
>

export const DescribeEventsMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SourceIdentifier: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of the event source for which events are returned. If not specified, all sources are included in the response.',
            ),
          ),
        ]),
        SourceType: v.intersect([
          SourceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The event source to retrieve events for. If no value is specified, all events are returned.',
            ),
          ),
        ]),
        StartTime: v.intersect([
          TStampSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The beginning of the time interval to retrieve events for, specified in ISO 8601 format.</p> <p> <b>Example:</b> 2017-03-30T07:03:49.555Z</p>',
            ),
          ),
        ]),
        EndTime: v.intersect([
          TStampSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The end of the time interval for which to retrieve events, specified in ISO 8601 format.</p> <p> <b>Example:</b> 2017-03-30T07:03:49.555Z</p>',
            ),
          ),
        ]),
        Duration: v.intersect([
          IntegerOptionalSchema,
          v.pipe(v.any(), v.description('The number of minutes worth of events to retrieve.')),
        ]),
        MaxRecords: v.intersect([
          IntegerOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
            ),
          ),
        ]),
        Marker: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the input of a <code>DescribeEvents</code> operation.'),
  ),
  v.metadata({ ref: 'DescribeEventsMessage' }),
)

export type DescribeEventsMessage = v.InferOutput<typeof DescribeEventsMessageSchema>

export const DescribeGlobalReplicationGroupsMessageSchema = v.pipe(
  v.partial(
    v.object({
      GlobalReplicationGroupId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the Global datastore')),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of records to include in the response. If more records exist than the specified MaxRecords value, a marker is included in the response so that the remaining results can be retrieved. ',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          ),
        ),
      ]),
      ShowMemberInfo: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description('Returns the list of members that comprise the Global datastore.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeGlobalReplicationGroupsMessage' }),
)

export type DescribeGlobalReplicationGroupsMessage = v.InferOutput<
  typeof DescribeGlobalReplicationGroupsMessageSchema
>

export const DescribeReplicationGroupsMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ReplicationGroupId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The identifier for the replication group to be described. This parameter is not case sensitive.</p> <p>If you do not specify this parameter, information about all replication groups is returned.</p>',
            ),
          ),
        ]),
        MaxRecords: v.intersect([
          IntegerOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
            ),
          ),
        ]),
        Marker: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the input of a <code>DescribeReplicationGroups</code> operation.'),
  ),
  v.metadata({ ref: 'DescribeReplicationGroupsMessage' }),
)

export type DescribeReplicationGroupsMessage = v.InferOutput<
  typeof DescribeReplicationGroupsMessageSchema
>

export const DescribeReservedCacheNodesMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ReservedCacheNodeId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The reserved cache node identifier filter value. Use this parameter to show only the reservation that matches the specified reservation ID.',
            ),
          ),
        ]),
        ReservedCacheNodesOfferingId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The offering identifier filter value. Use this parameter to show only purchased reservations matching the specified offering identifier.',
            ),
          ),
        ]),
        CacheNodeType: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The cache node type filter value. Use this parameter to show only those reservations matching the specified cache node type.</p> <p>The following node types are supported by ElastiCache. Generally speaking, the current generation types provide more memory and computational power at lower cost when compared to their equivalent previous generation counterparts.</p> <ul> <li> <p>General purpose:</p> <ul> <li> <p>Current generation: </p> <p> <b>M6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward): <code>cache.m6g.large</code>, <code>cache.m6g.xlarge</code>, <code>cache.m6g.2xlarge</code>, <code>cache.m6g.4xlarge</code>, <code>cache.m6g.8xlarge</code>, <code>cache.m6g.12xlarge</code>, <code>cache.m6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>M5 node types:</b> <code>cache.m5.large</code>, <code>cache.m5.xlarge</code>, <code>cache.m5.2xlarge</code>, <code>cache.m5.4xlarge</code>, <code>cache.m5.12xlarge</code>, <code>cache.m5.24xlarge</code> </p> <p> <b>M4 node types:</b> <code>cache.m4.large</code>, <code>cache.m4.xlarge</code>, <code>cache.m4.2xlarge</code>, <code>cache.m4.4xlarge</code>, <code>cache.m4.10xlarge</code> </p> <p> <b>T4g node types</b> (available only for Redis engine version 5.0.6 onward and Memcached engine version 1.5.16 onward): <code>cache.t4g.micro</code>, <code>cache.t4g.small</code>, <code>cache.t4g.medium</code> </p> <p> <b>T3 node types:</b> <code>cache.t3.micro</code>, <code>cache.t3.small</code>, <code>cache.t3.medium</code> </p> <p> <b>T2 node types:</b> <code>cache.t2.micro</code>, <code>cache.t2.small</code>, <code>cache.t2.medium</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>T1 node types:</b> <code>cache.t1.micro</code> </p> <p> <b>M1 node types:</b> <code>cache.m1.small</code>, <code>cache.m1.medium</code>, <code>cache.m1.large</code>, <code>cache.m1.xlarge</code> </p> <p> <b>M3 node types:</b> <code>cache.m3.medium</code>, <code>cache.m3.large</code>, <code>cache.m3.xlarge</code>, <code>cache.m3.2xlarge</code> </p> </li> </ul> </li> <li> <p>Compute optimized:</p> <ul> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>C1 node types:</b> <code>cache.c1.xlarge</code> </p> </li> </ul> </li> <li> <p>Memory optimized:</p> <ul> <li> <p>Current generation: </p> <p> <b>R6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward).</p> <p> <code>cache.r6g.large</code>, <code>cache.r6g.xlarge</code>, <code>cache.r6g.2xlarge</code>, <code>cache.r6g.4xlarge</code>, <code>cache.r6g.8xlarge</code>, <code>cache.r6g.12xlarge</code>, <code>cache.r6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>R5 node types:</b> <code>cache.r5.large</code>, <code>cache.r5.xlarge</code>, <code>cache.r5.2xlarge</code>, <code>cache.r5.4xlarge</code>, <code>cache.r5.12xlarge</code>, <code>cache.r5.24xlarge</code> </p> <p> <b>R4 node types:</b> <code>cache.r4.large</code>, <code>cache.r4.xlarge</code>, <code>cache.r4.2xlarge</code>, <code>cache.r4.4xlarge</code>, <code>cache.r4.8xlarge</code>, <code>cache.r4.16xlarge</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>M2 node types:</b> <code>cache.m2.xlarge</code>, <code>cache.m2.2xlarge</code>, <code>cache.m2.4xlarge</code> </p> <p> <b>R3 node types:</b> <code>cache.r3.large</code>, <code>cache.r3.xlarge</code>, <code>cache.r3.2xlarge</code>, <code>cache.r3.4xlarge</code>, <code>cache.r3.8xlarge</code> </p> </li> </ul> </li> </ul> <p> <b>Additional node type info</b> </p> <ul> <li> <p>All current generation instance types are created in Amazon VPC by default.</p> </li> <li> <p>Redis append-only files (AOF) are not supported for T1 or T2 instances.</p> </li> <li> <p>Redis Multi-AZ with automatic failover is not supported on T1 instances.</p> </li> <li> <p>Redis configuration variables <code>appendonly</code> and <code>appendfsync</code> are not supported on Redis version 2.8.22 and later.</p> </li> </ul>',
            ),
          ),
        ]),
        Duration: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The duration filter value, specified in years or seconds. Use this parameter to show only reservations for this duration.</p> <p>Valid Values: <code>1 | 3 | 31536000 | 94608000</code> </p>',
            ),
          ),
        ]),
        ProductDescription: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The product description filter value. Use this parameter to show only those reservations matching the specified product description.',
            ),
          ),
        ]),
        OfferingType: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The offering type filter value. Use this parameter to show only the available offerings matching the specified offering type.</p> <p>Valid values: <code>"Light Utilization"|"Medium Utilization"|"Heavy Utilization"|"All Upfront"|"Partial Upfront"| "No Upfront"</code> </p>',
            ),
          ),
        ]),
        MaxRecords: v.intersect([
          IntegerOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
            ),
          ),
        ]),
        Marker: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the input of a <code>DescribeReservedCacheNodes</code> operation.'),
  ),
  v.metadata({ ref: 'DescribeReservedCacheNodesMessage' }),
)

export type DescribeReservedCacheNodesMessage = v.InferOutput<
  typeof DescribeReservedCacheNodesMessageSchema
>

export const DescribeReservedCacheNodesOfferingsMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ReservedCacheNodesOfferingId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The offering identifier filter value. Use this parameter to show only the available offering that matches the specified reservation identifier.</p> <p>Example: <code>438012d3-4052-4cc7-b2e3-8d3372e0e706</code> </p>',
            ),
          ),
        ]),
        CacheNodeType: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The cache node type filter value. Use this parameter to show only the available offerings matching the specified cache node type.</p> <p>The following node types are supported by ElastiCache. Generally speaking, the current generation types provide more memory and computational power at lower cost when compared to their equivalent previous generation counterparts.</p> <ul> <li> <p>General purpose:</p> <ul> <li> <p>Current generation: </p> <p> <b>M6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward): <code>cache.m6g.large</code>, <code>cache.m6g.xlarge</code>, <code>cache.m6g.2xlarge</code>, <code>cache.m6g.4xlarge</code>, <code>cache.m6g.8xlarge</code>, <code>cache.m6g.12xlarge</code>, <code>cache.m6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>M5 node types:</b> <code>cache.m5.large</code>, <code>cache.m5.xlarge</code>, <code>cache.m5.2xlarge</code>, <code>cache.m5.4xlarge</code>, <code>cache.m5.12xlarge</code>, <code>cache.m5.24xlarge</code> </p> <p> <b>M4 node types:</b> <code>cache.m4.large</code>, <code>cache.m4.xlarge</code>, <code>cache.m4.2xlarge</code>, <code>cache.m4.4xlarge</code>, <code>cache.m4.10xlarge</code> </p> <p> <b>T4g node types</b> (available only for Redis engine version 5.0.6 onward and Memcached engine version 1.5.16 onward): <code>cache.t4g.micro</code>, <code>cache.t4g.small</code>, <code>cache.t4g.medium</code> </p> <p> <b>T3 node types:</b> <code>cache.t3.micro</code>, <code>cache.t3.small</code>, <code>cache.t3.medium</code> </p> <p> <b>T2 node types:</b> <code>cache.t2.micro</code>, <code>cache.t2.small</code>, <code>cache.t2.medium</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>T1 node types:</b> <code>cache.t1.micro</code> </p> <p> <b>M1 node types:</b> <code>cache.m1.small</code>, <code>cache.m1.medium</code>, <code>cache.m1.large</code>, <code>cache.m1.xlarge</code> </p> <p> <b>M3 node types:</b> <code>cache.m3.medium</code>, <code>cache.m3.large</code>, <code>cache.m3.xlarge</code>, <code>cache.m3.2xlarge</code> </p> </li> </ul> </li> <li> <p>Compute optimized:</p> <ul> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>C1 node types:</b> <code>cache.c1.xlarge</code> </p> </li> </ul> </li> <li> <p>Memory optimized:</p> <ul> <li> <p>Current generation: </p> <p> <b>R6g node types</b> (available only for Redis engine version 5.0.6 onward and for Memcached engine version 1.5.16 onward).</p> <p> <code>cache.r6g.large</code>, <code>cache.r6g.xlarge</code>, <code>cache.r6g.2xlarge</code>, <code>cache.r6g.4xlarge</code>, <code>cache.r6g.8xlarge</code>, <code>cache.r6g.12xlarge</code>, <code>cache.r6g.16xlarge</code> </p> <note> <p>For region availability, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/CacheNodes.SupportedTypes.html#CacheNodes.SupportedTypesByRegion">Supported Node Types</a> </p> </note> <p> <b>R5 node types:</b> <code>cache.r5.large</code>, <code>cache.r5.xlarge</code>, <code>cache.r5.2xlarge</code>, <code>cache.r5.4xlarge</code>, <code>cache.r5.12xlarge</code>, <code>cache.r5.24xlarge</code> </p> <p> <b>R4 node types:</b> <code>cache.r4.large</code>, <code>cache.r4.xlarge</code>, <code>cache.r4.2xlarge</code>, <code>cache.r4.4xlarge</code>, <code>cache.r4.8xlarge</code>, <code>cache.r4.16xlarge</code> </p> </li> <li> <p>Previous generation: (not recommended. Existing clusters are still supported but creation of new clusters is not supported for these types.)</p> <p> <b>M2 node types:</b> <code>cache.m2.xlarge</code>, <code>cache.m2.2xlarge</code>, <code>cache.m2.4xlarge</code> </p> <p> <b>R3 node types:</b> <code>cache.r3.large</code>, <code>cache.r3.xlarge</code>, <code>cache.r3.2xlarge</code>, <code>cache.r3.4xlarge</code>, <code>cache.r3.8xlarge</code> </p> </li> </ul> </li> </ul> <p> <b>Additional node type info</b> </p> <ul> <li> <p>All current generation instance types are created in Amazon VPC by default.</p> </li> <li> <p>Redis append-only files (AOF) are not supported for T1 or T2 instances.</p> </li> <li> <p>Redis Multi-AZ with automatic failover is not supported on T1 instances.</p> </li> <li> <p>Redis configuration variables <code>appendonly</code> and <code>appendfsync</code> are not supported on Redis version 2.8.22 and later.</p> </li> </ul>',
            ),
          ),
        ]),
        Duration: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Duration filter value, specified in years or seconds. Use this parameter to show only reservations for a given duration.</p> <p>Valid Values: <code>1 | 3 | 31536000 | 94608000</code> </p>',
            ),
          ),
        ]),
        ProductDescription: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The product description filter value. Use this parameter to show only the available offerings matching the specified product description.',
            ),
          ),
        ]),
        OfferingType: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The offering type filter value. Use this parameter to show only the available offerings matching the specified offering type.</p> <p>Valid Values: <code>"Light Utilization"|"Medium Utilization"|"Heavy Utilization" |"All Upfront"|"Partial Upfront"| "No Upfront"</code> </p>',
            ),
          ),
        ]),
        MaxRecords: v.intersect([
          IntegerOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: minimum 20; maximum 100.</p>',
            ),
          ),
        ]),
        Marker: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Represents the input of a <code>DescribeReservedCacheNodesOfferings</code> operation.',
    ),
  ),
  v.metadata({ ref: 'DescribeReservedCacheNodesOfferingsMessage' }),
)

export type DescribeReservedCacheNodesOfferingsMessage = v.InferOutput<
  typeof DescribeReservedCacheNodesOfferingsMessageSchema
>

export const ServiceUpdateStatusListSchema = v.pipe(
  v.pipe(v.array(ServiceUpdateStatusSchema), v.maxLength(3)),
  v.metadata({ ref: 'ServiceUpdateStatusList' }),
)

export type ServiceUpdateStatusList = v.InferOutput<typeof ServiceUpdateStatusListSchema>

export const DescribeServiceUpdatesMessageSchema = v.pipe(
  v.partial(
    v.object({
      ServiceUpdateName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique ID of the service update')),
      ]),
      ServiceUpdateStatus: v.intersect([
        ServiceUpdateStatusListSchema,
        v.pipe(v.any(), v.description('The status of the service update')),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('The maximum number of records to include in the response')),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeServiceUpdatesMessage' }),
)

export type DescribeServiceUpdatesMessage = v.InferOutput<
  typeof DescribeServiceUpdatesMessageSchema
>

export const DescribeSnapshotsMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ReplicationGroupId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A user-supplied replication group identifier. If this parameter is specified, only snapshots associated with that specific replication group are described.',
            ),
          ),
        ]),
        CacheClusterId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A user-supplied cluster identifier. If this parameter is specified, only snapshots associated with that specific cluster are described.',
            ),
          ),
        ]),
        SnapshotName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A user-supplied name of the snapshot. If this parameter is specified, only this snapshot are described.',
            ),
          ),
        ]),
        SnapshotSource: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'If set to <code>system</code>, the output shows snapshots that were automatically created by ElastiCache. If set to <code>user</code> the output shows snapshots that were manually created. If omitted, the output shows both automatically and manually created snapshots.',
            ),
          ),
        ]),
        Marker: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
            ),
          ),
        ]),
        MaxRecords: v.intersect([
          IntegerOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 50</p> <p>Constraints: minimum 20; maximum 50.</p>',
            ),
          ),
        ]),
        ShowNodeGroupConfig: v.intersect([
          BooleanOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              'A Boolean value which if true, the node group (shard) configuration is included in the snapshot description.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the input of a <code>DescribeSnapshotsMessage</code> operation.'),
  ),
  v.metadata({ ref: 'DescribeSnapshotsMessage' }),
)

export type DescribeSnapshotsMessage = v.InferOutput<typeof DescribeSnapshotsMessageSchema>

export const TimeRangeFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StartTime: v.intersect([
          TStampSchema,
          v.pipe(v.any(), v.description('The start time of the time range filter')),
        ]),
        EndTime: v.intersect([
          TStampSchema,
          v.pipe(v.any(), v.description('The end time of the time range filter')),
        ]),
      }),
    ),
    v.description(
      'Filters update actions from the service updates that are in available status during the time range.',
    ),
  ),
  v.metadata({ ref: 'TimeRangeFilter' }),
)

export type TimeRangeFilter = v.InferOutput<typeof TimeRangeFilterSchema>

export const UpdateActionStatusListSchema = v.pipe(
  v.pipe(v.array(UpdateActionStatusSchema), v.maxLength(9)),
  v.metadata({ ref: 'UpdateActionStatusList' }),
)

export type UpdateActionStatusList = v.InferOutput<typeof UpdateActionStatusListSchema>

export const DescribeUpdateActionsMessageSchema = v.pipe(
  v.partial(
    v.object({
      ServiceUpdateName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique ID of the service update')),
      ]),
      ReplicationGroupIds: v.intersect([
        ReplicationGroupIdListSchema,
        v.pipe(v.any(), v.description('The replication group IDs')),
      ]),
      CacheClusterIds: v.intersect([
        CacheClusterIdListSchema,
        v.pipe(v.any(), v.description('The cache cluster IDs')),
      ]),
      Engine: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Elasticache engine to which the update applies. Either Redis or Memcached ',
          ),
        ),
      ]),
      ServiceUpdateStatus: v.intersect([
        ServiceUpdateStatusListSchema,
        v.pipe(v.any(), v.description('The status of the service update')),
      ]),
      ServiceUpdateTimeRange: v.intersect([
        TimeRangeFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            'The range of time specified to search for service updates that are in available status',
          ),
        ),
      ]),
      UpdateActionStatus: v.intersect([
        UpdateActionStatusListSchema,
        v.pipe(v.any(), v.description('The status of the update action.')),
      ]),
      ShowNodeLevelUpdateStatus: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description('Dictates whether to include node level update status in the response '),
        ),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('The maximum number of records to include in the response')),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeUpdateActionsMessage' }),
)

export type DescribeUpdateActionsMessage = v.InferOutput<typeof DescribeUpdateActionsMessageSchema>

export const DescribeUserGroupsMessageSchema = v.pipe(
  v.partial(
    v.object({
      UserGroupId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the user group.')),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of records to include in the response. If more records exist than the specified MaxRecords value, a marker is included in the response so that the remaining results can be retrieved. ',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by MaxRecords. &gt;',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeUserGroupsMessage' }),
)

export type DescribeUserGroupsMessage = v.InferOutput<typeof DescribeUserGroupsMessageSchema>

export const FilterListSchema = v.pipe(v.array(FilterSchema), v.metadata({ ref: 'FilterList' }))

export type FilterList = v.InferOutput<typeof FilterListSchema>

export const DescribeUsersMessageSchema = v.pipe(
  v.partial(
    v.object({
      Engine: v.intersect([EngineTypeSchema, v.pipe(v.any(), v.description('The Redis engine. '))]),
      UserId: v.intersect([UserIdSchema, v.pipe(v.any(), v.description('The ID of the user.'))]),
      Filters: v.intersect([
        FilterListSchema,
        v.pipe(v.any(), v.description('Filter to determine the list of User IDs to return.')),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of records to include in the response. If more records exist than the specified MaxRecords value, a marker is included in the response so that the remaining results can be retrieved. ',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional marker returned from a prior request. Use this marker for pagination of results from this operation. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by MaxRecords. &gt;',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeUsersMessage' }),
)

export type DescribeUsersMessage = v.InferOutput<typeof DescribeUsersMessageSchema>

export const DisassociateGlobalReplicationGroupMessageSchema = v.pipe(
  v.object({
    GlobalReplicationGroupId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the Global datastore')),
    ]),
    ReplicationGroupId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the secondary cluster you wish to remove from the Global datastore',
        ),
      ),
    ]),
    ReplicationGroupRegion: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon region of secondary cluster you wish to remove from the Global datastore',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DisassociateGlobalReplicationGroupMessage' }),
)

export type DisassociateGlobalReplicationGroupMessage = v.InferOutput<
  typeof DisassociateGlobalReplicationGroupMessageSchema
>

export const FailoverGlobalReplicationGroupMessageSchema = v.pipe(
  v.object({
    GlobalReplicationGroupId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the Global datastore')),
    ]),
    PrimaryRegion: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon region of the primary cluster of the Global datastore'),
      ),
    ]),
    PrimaryReplicationGroupId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the primary replication group')),
    ]),
  }),
  v.metadata({ ref: 'FailoverGlobalReplicationGroupMessage' }),
)

export type FailoverGlobalReplicationGroupMessage = v.InferOutput<
  typeof FailoverGlobalReplicationGroupMessageSchema
>

export const RegionalConfigurationListSchema = v.pipe(
  v.array(v.intersect([RegionalConfigurationSchema, v.any()])),
  v.metadata({ ref: 'RegionalConfigurationList' }),
)

export type RegionalConfigurationList = v.InferOutput<typeof RegionalConfigurationListSchema>

export const IncreaseNodeGroupsInGlobalReplicationGroupMessageSchema = v.pipe(
  v.object({
    GlobalReplicationGroupId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the Global datastore')),
    ]),
    NodeGroupCount: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('The number of node groups you wish to add')),
    ]),
    RegionalConfigurations: v.optional(
      v.intersect([
        RegionalConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the replication group IDs, the Amazon regions where they are stored and the shard configuration for each that comprise the Global datastore',
          ),
        ),
      ]),
    ),
    ApplyImmediately: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates that the process begins immediately. At present, the only permitted value for this parameter is true.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'IncreaseNodeGroupsInGlobalReplicationGroupMessage' }),
)

export type IncreaseNodeGroupsInGlobalReplicationGroupMessage = v.InferOutput<
  typeof IncreaseNodeGroupsInGlobalReplicationGroupMessageSchema
>

export const IncreaseReplicaCountMessageSchema = v.pipe(
  v.object({
    ReplicationGroupId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The id of the replication group to which you want to add replica nodes.'),
      ),
    ]),
    NewReplicaCount: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "The number of read replica nodes you want at the completion of this operation. For Redis (cluster mode disabled) replication groups, this is the number of replica nodes in the replication group. For Redis (cluster mode enabled) replication groups, this is the number of replica nodes in each of the replication group's node groups.",
          ),
        ),
      ]),
    ),
    ReplicaConfiguration: v.optional(
      v.intersect([
        ReplicaConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>ConfigureShard</code> objects that can be used to configure each shard in a Redis (cluster mode enabled) replication group. The <code>ConfigureShard</code> has three members: <code>NewReplicaCount</code>, <code>NodeGroupId</code>, and <code>PreferredAvailabilityZones</code>.',
          ),
        ),
      ]),
    ),
    ApplyImmediately: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'If <code>True</code>, the number of replica nodes is increased immediately. <code>ApplyImmediately=False</code> is not currently supported.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'IncreaseReplicaCountMessage' }),
)

export type IncreaseReplicaCountMessage = v.InferOutput<typeof IncreaseReplicaCountMessageSchema>

export const KeyListSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'KeyList' }))

export type KeyList = v.InferOutput<typeof KeyListSchema>

export const ListAllowedNodeTypeModificationsMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CacheClusterId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the cluster you want to scale up to a larger node instanced type. ElastiCache uses the cluster id to identify the current node type of this cluster and from that to create a list of node types you can scale up to.</p> <important> <p>You must provide a value for either the <code>CacheClusterId</code> or the <code>ReplicationGroupId</code>.</p> </important>',
            ),
          ),
        ]),
        ReplicationGroupId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the replication group want to scale up to a larger node type. ElastiCache uses the replication group id to identify the current node type being used by this replication group, and from that to create a list of node types you can scale up to.</p> <important> <p>You must provide a value for either the <code>CacheClusterId</code> or the <code>ReplicationGroupId</code>.</p> </important>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The input parameters for the <code>ListAllowedNodeTypeModifications</code> operation.',
    ),
  ),
  v.metadata({ ref: 'ListAllowedNodeTypeModificationsMessage' }),
)

export type ListAllowedNodeTypeModificationsMessage = v.InferOutput<
  typeof ListAllowedNodeTypeModificationsMessageSchema
>

export const ListTagsForResourceMessageSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the resource for which you want the list of tags, for example <code>arn:aws:elasticache:us-west-2:0123456789:cluster:myCluster</code> or <code>arn:aws:elasticache:us-west-2:0123456789:snapshot:mySnapshot</code>.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.</p>',
          ),
        ),
      ]),
    }),
    v.description('The input parameters for the <code>ListTagsForResource</code> operation.'),
  ),
  v.metadata({ ref: 'ListTagsForResourceMessage' }),
)

export type ListTagsForResourceMessage = v.InferOutput<typeof ListTagsForResourceMessageSchema>

export const ModifyCacheClusterMessageSchema = v.pipe(
  v.pipe(
    v.object({
      CacheClusterId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The cluster identifier. This value is stored as a lowercase string.'),
        ),
      ]),
      NumCacheNodes: v.optional(
        v.intersect([
          IntegerOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The number of cache nodes that the cluster should have. If the value for <code>NumCacheNodes</code> is greater than the sum of the number of current cache nodes and the number of cache nodes pending creation (which may be zero), more nodes are added. If the value is less than the number of existing cache nodes, nodes are removed. If the value is equal to the number of current cache nodes, any pending add or remove requests are canceled.</p> <p>If you are removing cache nodes, you must use the <code>CacheNodeIdsToRemove</code> parameter to provide the IDs of the specific cache nodes to remove.</p> <p>For clusters running Redis, this value must be 1. For clusters running Memcached, this value must be between 1 and 40.</p> <note> <p>Adding or removing Memcached cache nodes can be applied immediately or as a pending operation (see <code>ApplyImmediately</code>).</p> <p>A pending operation to modify the number of cache nodes in a cluster during its maintenance window, whether by adding or removing nodes in accordance with the scale out architecture, is not queued. The customer's latest request to add or remove nodes to the cluster overrides any previous pending operations to modify the number of cache nodes in the cluster. For example, a request to remove 2 nodes would override a previous pending operation to remove 3 nodes. Similarly, a request to add 2 nodes would override a previous pending operation to remove 3 nodes and vice versa. As Memcached cache nodes may now be provisioned in different Availability Zones with flexible cache node placement, a request to add nodes does not automatically override a previous pending operation to add nodes. The customer can modify the previous pending operation to add more nodes or explicitly cancel the pending request and retry the new request. To cancel pending operations to modify the number of cache nodes in a cluster, use the <code>ModifyCacheCluster</code> request and set <code>NumCacheNodes</code> equal to the number of cache nodes currently in the cluster.</p> </note>",
            ),
          ),
        ]),
      ),
      CacheNodeIdsToRemove: v.optional(
        v.intersect([
          CacheNodeIdsListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A list of cache node IDs to be removed. A node ID is a numeric identifier (0001, 0002, etc.). This parameter is only valid when <code>NumCacheNodes</code> is less than the existing number of cache nodes. The number of cache node IDs supplied in this parameter must match the difference between the existing number of cache nodes in the cluster or pending cache nodes, whichever is greater, and the value of <code>NumCacheNodes</code> in the request.</p> <p>For example: If you have 3 active cache nodes, 7 pending cache nodes, and the number of cache nodes in this <code>ModifyCacheCluster</code> call is 5, you must list 2 (7 - 5) cache node IDs to remove.</p>',
            ),
          ),
        ]),
      ),
      AZMode: v.optional(
        v.intersect([
          AZModeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies whether the new nodes in this Memcached cluster are all created in a single Availability Zone or created across multiple Availability Zones.</p> <p>Valid values: <code>single-az</code> | <code>cross-az</code>.</p> <p>This option is only supported for Memcached clusters.</p> <note> <p>You cannot specify <code>single-az</code> if the Memcached cluster already has cache nodes in different Availability Zones. If <code>cross-az</code> is specified, existing Memcached nodes remain in their current Availability Zone.</p> <p>Only newly created nodes are located in different Availability Zones. </p> </note>',
            ),
          ),
        ]),
      ),
      NewAvailabilityZones: v.optional(
        v.intersect([
          PreferredAvailabilityZoneListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<note> <p>This option is only supported on Memcached clusters.</p> </note> <p>The list of Availability Zones where the new Memcached cache nodes are created.</p> <p>This parameter is only valid when <code>NumCacheNodes</code> in the request is greater than the sum of the number of active cache nodes and the number of cache nodes pending creation (which may be zero). The number of Availability Zones supplied in this list must match the cache nodes being added in this request.</p> <p>Scenarios:</p> <ul> <li> <p> <b>Scenario 1:</b> You have 3 active nodes and wish to add 2 nodes. Specify <code>NumCacheNodes=5</code> (3 + 2) and optionally specify two Availability Zones for the two new nodes.</p> </li> <li> <p> <b>Scenario 2:</b> You have 3 active nodes and 2 nodes pending creation (from the scenario 1 call) and want to add 1 more node. Specify <code>NumCacheNodes=6</code> ((3 + 2) + 1) and optionally specify an Availability Zone for the new node.</p> </li> <li> <p> <b>Scenario 3:</b> You want to cancel all pending operations. Specify <code>NumCacheNodes=3</code> to cancel all pending operations.</p> </li> </ul> <p>The Availability Zone placement of nodes pending creation cannot be modified. If you wish to cancel any nodes pending creation, add 0 nodes by setting <code>NumCacheNodes</code> to the number of current nodes.</p> <p>If <code>cross-az</code> is specified, existing Memcached nodes remain in their current Availability Zone. Only newly created nodes can be located in different Availability Zones. For guidance on how to move existing Memcached nodes to different Availability Zones, see the <b>Availability Zone Considerations</b> section of <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/mem-ug/CacheNodes.SupportedTypes.html">Cache Node Considerations for Memcached</a>.</p> <p> <b>Impact of new add/remove requests upon pending requests</b> </p> <ul> <li> <p>Scenario-1</p> <ul> <li> <p>Pending Action: Delete</p> </li> <li> <p>New Request: Delete</p> </li> <li> <p>Result: The new delete, pending or immediate, replaces the pending delete.</p> </li> </ul> </li> <li> <p>Scenario-2</p> <ul> <li> <p>Pending Action: Delete</p> </li> <li> <p>New Request: Create</p> </li> <li> <p>Result: The new create, pending or immediate, replaces the pending delete.</p> </li> </ul> </li> <li> <p>Scenario-3</p> <ul> <li> <p>Pending Action: Create</p> </li> <li> <p>New Request: Delete</p> </li> <li> <p>Result: The new delete, pending or immediate, replaces the pending create.</p> </li> </ul> </li> <li> <p>Scenario-4</p> <ul> <li> <p>Pending Action: Create</p> </li> <li> <p>New Request: Create</p> </li> <li> <p>Result: The new create is added to the pending create.</p> <important> <p> <b>Important:</b> If the new create request is <b>Apply Immediately - Yes</b>, all creates are performed immediately. If the new create request is <b>Apply Immediately - No</b>, all creates are pending.</p> </important> </li> </ul> </li> </ul>',
            ),
          ),
        ]),
      ),
      CacheSecurityGroupNames: v.optional(
        v.intersect([
          CacheSecurityGroupNameListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A list of cache security group names to authorize on this cluster. This change is asynchronously applied as soon as possible.</p> <p>You can use this parameter only with clusters that are created outside of an Amazon Virtual Private Cloud (Amazon VPC).</p> <p>Constraints: Must contain no more than 255 alphanumeric characters. Must not be "Default".</p>',
            ),
          ),
        ]),
      ),
      SecurityGroupIds: v.optional(
        v.intersect([
          SecurityGroupIdsListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the VPC Security Groups associated with the cluster.</p> <p>This parameter can be used only with clusters that are created in an Amazon Virtual Private Cloud (Amazon VPC).</p>',
            ),
          ),
        ]),
      ),
      PreferredMaintenanceWindow: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the weekly time range during which maintenance on the cluster is performed. It is specified as a range in the format ddd:hh24:mi-ddd:hh24:mi (24H Clock UTC). The minimum maintenance window is a 60 minute period.</p> <p>Valid values for <code>ddd</code> are:</p> <ul> <li> <p> <code>sun</code> </p> </li> <li> <p> <code>mon</code> </p> </li> <li> <p> <code>tue</code> </p> </li> <li> <p> <code>wed</code> </p> </li> <li> <p> <code>thu</code> </p> </li> <li> <p> <code>fri</code> </p> </li> <li> <p> <code>sat</code> </p> </li> </ul> <p>Example: <code>sun:23:00-mon:01:30</code> </p>',
            ),
          ),
        ]),
      ),
      NotificationTopicArn: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Amazon Resource Name (ARN) of the Amazon SNS topic to which notifications are sent.</p> <note> <p>The Amazon SNS topic owner must be same as the cluster owner.</p> </note>',
            ),
          ),
        ]),
      ),
      CacheParameterGroupName: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the cache parameter group to apply to this cluster. This change is asynchronously applied as soon as possible for parameters when the <code>ApplyImmediately</code> parameter is specified as <code>true</code> for this request.',
            ),
          ),
        ]),
      ),
      NotificationTopicStatus: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the Amazon SNS notification topic. Notifications are sent only if the status is <code>active</code>.</p> <p>Valid values: <code>active</code> | <code>inactive</code> </p>',
            ),
          ),
        ]),
      ),
      ApplyImmediately: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>If <code>true</code>, this parameter causes the modifications in this request and any pending modifications to be applied, asynchronously and as soon as possible, regardless of the <code>PreferredMaintenanceWindow</code> setting for the cluster.</p> <p>If <code>false</code>, changes to the cluster are applied on the next maintenance reboot, or the next failure reboot, whichever occurs first.</p> <important> <p>If you perform a <code>ModifyCacheCluster</code> before a pending modification is applied, the pending modification is replaced by the newer modification.</p> </important> <p>Valid values: <code>true</code> | <code>false</code> </p> <p>Default: <code>false</code> </p>',
            ),
          ),
        ]),
      ),
      EngineVersion: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The upgraded version of the cache engine to be run on the cache nodes.</p> <p> <b>Important:</b> You can upgrade to a newer engine version (see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/SelectEngine.html#VersionManagement">Selecting a Cache Engine and Version</a>), but you cannot downgrade to an earlier engine version. If you want to use an earlier engine version, you must delete the existing cluster and create it anew with the earlier engine version. </p>',
            ),
          ),
        ]),
      ),
      AutoMinorVersionUpgrade: v.optional(
        v.intersect([
          BooleanOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              ' If you are running Redis engine version 6.0 or later, set this parameter to yes if you want to opt-in to the next auto minor version upgrade campaign. This parameter is disabled for previous versions.  ',
            ),
          ),
        ]),
      ),
      SnapshotRetentionLimit: v.optional(
        v.intersect([
          IntegerOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The number of days for which ElastiCache retains automatic cluster snapshots before deleting them. For example, if you set <code>SnapshotRetentionLimit</code> to 5, a snapshot that was taken today is retained for 5 days before being deleted.</p> <note> <p>If the value of <code>SnapshotRetentionLimit</code> is set to zero (0), backups are turned off.</p> </note>',
            ),
          ),
        ]),
      ),
      SnapshotWindow: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The daily time range (in UTC) during which ElastiCache begins taking a daily snapshot of your cluster. ',
            ),
          ),
        ]),
      ),
      CacheNodeType: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('A valid cache node type that you want to scale this cluster up to.'),
          ),
        ]),
      ),
      AuthToken: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Reserved parameter. The password used to access a password protected server. This parameter must be specified with the <code>auth-token-update</code> parameter. Password constraints:</p> <ul> <li> <p>Must be only printable ASCII characters</p> </li> <li> <p>Must be at least 16 characters and no more than 128 characters in length</p> </li> <li> <p>Cannot contain any of the following characters: '/', '\"', or '@', '%'</p> </li> </ul> <p> For more information, see AUTH password at <a href=\"http://redis.io/commands/AUTH\">AUTH</a>.</p>",
            ),
          ),
        ]),
      ),
      AuthTokenUpdateStrategy: v.optional(
        v.intersect([
          AuthTokenUpdateStrategyTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the strategy to use to update the AUTH token. This parameter must be specified with the <code>auth-token</code> parameter. Possible values:</p> <ul> <li> <p>Rotate</p> </li> <li> <p>Set</p> </li> </ul> <p> For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/auth.html">Authenticating Users with Redis AUTH</a> </p>',
            ),
          ),
        ]),
      ),
      LogDeliveryConfigurations: v.optional(
        v.intersect([
          LogDeliveryConfigurationRequestListSchema,
          v.pipe(v.any(), v.description('Specifies the destination, format and type of the logs.')),
        ]),
      ),
      IpDiscovery: v.optional(
        v.intersect([
          IpDiscoverySchema,
          v.pipe(
            v.any(),
            v.description(
              'The network type you choose when modifying a cluster, either <code>ipv4</code> | <code>ipv6</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents the input of a <code>ModifyCacheCluster</code> operation.'),
  ),
  v.metadata({ ref: 'ModifyCacheClusterMessage' }),
)

export type ModifyCacheClusterMessage = v.InferOutput<typeof ModifyCacheClusterMessageSchema>

export const ParameterNameValueListSchema = v.pipe(
  v.array(v.intersect([ParameterNameValueSchema, v.any()])),
  v.metadata({ ref: 'ParameterNameValueList' }),
)

export type ParameterNameValueList = v.InferOutput<typeof ParameterNameValueListSchema>

export const ModifyCacheParameterGroupMessageSchema = v.pipe(
  v.pipe(
    v.object({
      CacheParameterGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the cache parameter group to modify.')),
      ]),
      ParameterNameValues: v.intersect([
        ParameterNameValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of parameter names and values for the parameter update. You must supply at least one parameter name and value; subsequent arguments are optional. A maximum of 20 parameters may be modified per request.',
          ),
        ),
      ]),
    }),
    v.description('Represents the input of a <code>ModifyCacheParameterGroup</code> operation.'),
  ),
  v.metadata({ ref: 'ModifyCacheParameterGroupMessage' }),
)

export type ModifyCacheParameterGroupMessage = v.InferOutput<
  typeof ModifyCacheParameterGroupMessageSchema
>

export const ModifyCacheSubnetGroupMessageSchema = v.pipe(
  v.pipe(
    v.object({
      CacheSubnetGroupName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name for the cache subnet group. This value is stored as a lowercase string.</p> <p>Constraints: Must contain no more than 255 alphanumeric characters or hyphens.</p> <p>Example: <code>mysubnetgroup</code> </p>',
          ),
        ),
      ]),
      CacheSubnetGroupDescription: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('A description of the cache subnet group.')),
        ]),
      ),
      SubnetIds: v.optional(
        v.intersect([
          SubnetIdentifierListSchema,
          v.pipe(v.any(), v.description('The EC2 subnet IDs for the cache subnet group.')),
        ]),
      ),
    }),
    v.description('Represents the input of a <code>ModifyCacheSubnetGroup</code> operation.'),
  ),
  v.metadata({ ref: 'ModifyCacheSubnetGroupMessage' }),
)

export type ModifyCacheSubnetGroupMessage = v.InferOutput<
  typeof ModifyCacheSubnetGroupMessageSchema
>

export const ModifyGlobalReplicationGroupMessageSchema = v.pipe(
  v.object({
    GlobalReplicationGroupId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the Global datastore')),
    ]),
    ApplyImmediately: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'This parameter causes the modifications in this request and any pending modifications to be applied, asynchronously and as soon as possible. Modifications to Global Replication Groups cannot be requested to be applied in PreferredMaintenceWindow. ',
        ),
      ),
    ]),
    CacheNodeType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A valid cache node type that you want to scale this Global datastore to.'),
        ),
      ]),
    ),
    EngineVersion: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The upgraded version of the cache engine to be run on the clusters in the Global datastore. ',
          ),
        ),
      ]),
    ),
    CacheParameterGroupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the cache parameter group to use with the Global datastore. It must be compatible with the major engine version used by the Global datastore.',
          ),
        ),
      ]),
    ),
    GlobalReplicationGroupDescription: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A description of the Global datastore')),
      ]),
    ),
    AutomaticFailoverEnabled: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines whether a read replica is automatically promoted to read/write primary if the existing primary encounters a failure. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ModifyGlobalReplicationGroupMessage' }),
)

export type ModifyGlobalReplicationGroupMessage = v.InferOutput<
  typeof ModifyGlobalReplicationGroupMessageSchema
>

export const ModifyReplicationGroupMessageSchema = v.pipe(
  v.pipe(
    v.object({
      ReplicationGroupId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier of the replication group to modify.')),
      ]),
      ReplicationGroupDescription: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A description for the replication group. Maximum length is 255 characters.',
            ),
          ),
        ]),
      ),
      PrimaryClusterId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'For replication groups with a single primary, if this parameter is specified, ElastiCache promotes the specified cluster in the specified replication group to the primary role. The nodes of all other clusters in the replication group are read replicas.',
            ),
          ),
        ]),
      ),
      SnapshottingClusterId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The cluster ID that is used as the daily snapshot source for the replication group. This parameter cannot be set for Redis (cluster mode enabled) replication groups.',
            ),
          ),
        ]),
      ),
      AutomaticFailoverEnabled: v.optional(
        v.intersect([
          BooleanOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Determines whether a read replica is automatically promoted to read/write primary if the existing primary encounters a failure.</p> <p>Valid values: <code>true</code> | <code>false</code> </p>',
            ),
          ),
        ]),
      ),
      MultiAZEnabled: v.optional(
        v.intersect([
          BooleanOptionalSchema,
          v.pipe(v.any(), v.description('A flag to indicate MultiAZ is enabled.')),
        ]),
      ),
      NodeGroupId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('Deprecated. This parameter is not used.'),
            v.metadata({ deprecated: true }),
          ),
        ]),
      ),
      CacheSecurityGroupNames: v.optional(
        v.intersect([
          CacheSecurityGroupNameListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A list of cache security group names to authorize for the clusters in this replication group. This change is asynchronously applied as soon as possible.</p> <p>This parameter can be used only with replication group containing clusters running outside of an Amazon Virtual Private Cloud (Amazon VPC).</p> <p>Constraints: Must contain no more than 255 alphanumeric characters. Must not be <code>Default</code>.</p>',
            ),
          ),
        ]),
      ),
      SecurityGroupIds: v.optional(
        v.intersect([
          SecurityGroupIdsListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the VPC Security Groups associated with the clusters in the replication group.</p> <p>This parameter can be used only with replication group containing clusters running in an Amazon Virtual Private Cloud (Amazon VPC).</p>',
            ),
          ),
        ]),
      ),
      PreferredMaintenanceWindow: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the weekly time range during which maintenance on the cluster is performed. It is specified as a range in the format ddd:hh24:mi-ddd:hh24:mi (24H Clock UTC). The minimum maintenance window is a 60 minute period.</p> <p>Valid values for <code>ddd</code> are:</p> <ul> <li> <p> <code>sun</code> </p> </li> <li> <p> <code>mon</code> </p> </li> <li> <p> <code>tue</code> </p> </li> <li> <p> <code>wed</code> </p> </li> <li> <p> <code>thu</code> </p> </li> <li> <p> <code>fri</code> </p> </li> <li> <p> <code>sat</code> </p> </li> </ul> <p>Example: <code>sun:23:00-mon:01:30</code> </p>',
            ),
          ),
        ]),
      ),
      NotificationTopicArn: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Amazon Resource Name (ARN) of the Amazon SNS topic to which notifications are sent.</p> <note> <p>The Amazon SNS topic owner must be same as the replication group owner. </p> </note>',
            ),
          ),
        ]),
      ),
      CacheParameterGroupName: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the cache parameter group to apply to all of the clusters in this replication group. This change is asynchronously applied as soon as possible for parameters when the <code>ApplyImmediately</code> parameter is specified as <code>true</code> for this request.',
            ),
          ),
        ]),
      ),
      NotificationTopicStatus: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the Amazon SNS notification topic for the replication group. Notifications are sent only if the status is <code>active</code>.</p> <p>Valid values: <code>active</code> | <code>inactive</code> </p>',
            ),
          ),
        ]),
      ),
      ApplyImmediately: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>If <code>true</code>, this parameter causes the modifications in this request and any pending modifications to be applied, asynchronously and as soon as possible, regardless of the <code>PreferredMaintenanceWindow</code> setting for the replication group.</p> <p>If <code>false</code>, changes to the nodes in the replication group are applied on the next maintenance reboot, or the next failure reboot, whichever occurs first.</p> <p>Valid values: <code>true</code> | <code>false</code> </p> <p>Default: <code>false</code> </p>',
            ),
          ),
        ]),
      ),
      EngineVersion: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The upgraded version of the cache engine to be run on the clusters in the replication group.</p> <p> <b>Important:</b> You can upgrade to a newer engine version (see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/SelectEngine.html#VersionManagement">Selecting a Cache Engine and Version</a>), but you cannot downgrade to an earlier engine version. If you want to use an earlier engine version, you must delete the existing replication group and create it anew with the earlier engine version. </p>',
            ),
          ),
        ]),
      ),
      AutoMinorVersionUpgrade: v.optional(
        v.intersect([
          BooleanOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              ' If you are running Redis engine version 6.0 or later, set this parameter to yes if you want to opt-in to the next auto minor version upgrade campaign. This parameter is disabled for previous versions.  ',
            ),
          ),
        ]),
      ),
      SnapshotRetentionLimit: v.optional(
        v.intersect([
          IntegerOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The number of days for which ElastiCache retains automatic node group (shard) snapshots before deleting them. For example, if you set <code>SnapshotRetentionLimit</code> to 5, a snapshot that was taken today is retained for 5 days before being deleted.</p> <p> <b>Important</b> If the value of SnapshotRetentionLimit is set to zero (0), backups are turned off.</p>',
            ),
          ),
        ]),
      ),
      SnapshotWindow: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The daily time range (in UTC) during which ElastiCache begins taking a daily snapshot of the node group (shard) specified by <code>SnapshottingClusterId</code>.</p> <p>Example: <code>05:00-09:00</code> </p> <p>If you do not specify this parameter, ElastiCache automatically chooses an appropriate time range.</p>',
            ),
          ),
        ]),
      ),
      CacheNodeType: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A valid cache node type that you want to scale this replication group to.',
            ),
          ),
        ]),
      ),
      AuthToken: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Reserved parameter. The password used to access a password protected server. This parameter must be specified with the <code>auth-token-update-strategy </code> parameter. Password constraints:</p> <ul> <li> <p>Must be only printable ASCII characters</p> </li> <li> <p>Must be at least 16 characters and no more than 128 characters in length</p> </li> <li> <p>Cannot contain any of the following characters: '/', '\"', or '@', '%'</p> </li> </ul> <p> For more information, see AUTH password at <a href=\"http://redis.io/commands/AUTH\">AUTH</a>.</p>",
            ),
          ),
        ]),
      ),
      AuthTokenUpdateStrategy: v.optional(
        v.intersect([
          AuthTokenUpdateStrategyTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the strategy to use to update the AUTH token. This parameter must be specified with the <code>auth-token</code> parameter. Possible values:</p> <ul> <li> <p>Rotate</p> </li> <li> <p>Set</p> </li> </ul> <p> For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/auth.html">Authenticating Users with Redis AUTH</a> </p>',
            ),
          ),
        ]),
      ),
      UserGroupIdsToAdd: v.optional(
        v.intersect([
          UserGroupIdListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the user group you are associating with the replication group.',
            ),
          ),
        ]),
      ),
      UserGroupIdsToRemove: v.optional(
        v.intersect([
          UserGroupIdListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the user group to disassociate from the replication group, meaning the users in the group no longer can access the replication group.',
            ),
          ),
        ]),
      ),
      RemoveUserGroups: v.optional(
        v.intersect([
          BooleanOptionalSchema,
          v.pipe(
            v.any(),
            v.description('Removes the user group associated with this replication group.'),
          ),
        ]),
      ),
      LogDeliveryConfigurations: v.optional(
        v.intersect([
          LogDeliveryConfigurationRequestListSchema,
          v.pipe(v.any(), v.description('Specifies the destination, format and type of the logs.')),
        ]),
      ),
      IpDiscovery: v.optional(
        v.intersect([
          IpDiscoverySchema,
          v.pipe(
            v.any(),
            v.description(
              'The network type you choose when modifying a cluster, either <code>ipv4</code> | <code>ipv6</code>. IPv6 is supported for workloads using Redis engine version 6.2 onward or Memcached engine version 1.6.6 on all instances built on the <a href="http://aws.amazon.com/ec2/nitro/">Nitro system</a>.',
            ),
          ),
        ]),
      ),
      TransitEncryptionEnabled: v.optional(
        v.intersect([
          BooleanOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              'A flag that enables in-transit encryption when set to true. If you are enabling in-transit encryption for an existing cluster, you must also set <code>TransitEncryptionMode</code> to <code>preferred</code>.',
            ),
          ),
        ]),
      ),
      TransitEncryptionMode: v.optional(
        v.intersect([
          TransitEncryptionModeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A setting that allows you to migrate your clients to use in-transit encryption, with no downtime.</p> <p>You must set <code>TransitEncryptionEnabled</code> to <code>true</code>, for your existing cluster, and set <code>TransitEncryptionMode</code> to <code>preferred</code> in the same request to allow both encrypted and unencrypted connections at the same time. Once you migrate all your Redis clients to use encrypted connections you can set the value to <code>required</code> to allow encrypted connections only.</p> <p>Setting <code>TransitEncryptionMode</code> to <code>required</code> is a two-step process that requires you to first set the <code>TransitEncryptionMode</code> to <code>preferred</code>, after that you can set <code>TransitEncryptionMode</code> to <code>required</code>. </p>',
            ),
          ),
        ]),
      ),
      ClusterMode: v.optional(
        v.intersect([
          ClusterModeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Enabled or Disabled. To modify cluster mode from Disabled to Enabled, you must first set the cluster mode to Compatible. Compatible mode allows your Redis clients to connect using both cluster mode enabled and cluster mode disabled. After you migrate all Redis clients to use cluster mode enabled, you can then complete cluster mode configuration and set the cluster mode to Enabled.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents the input of a <code>ModifyReplicationGroups</code> operation.'),
  ),
  v.metadata({ ref: 'ModifyReplicationGroupMessage' }),
)

export type ModifyReplicationGroupMessage = v.InferOutput<
  typeof ModifyReplicationGroupMessageSchema
>

export const NodeGroupsToRemoveListSchema = v.pipe(
  v.array(v.intersect([AllowedNodeGroupIdSchema, v.any()])),
  v.metadata({ ref: 'NodeGroupsToRemoveList' }),
)

export type NodeGroupsToRemoveList = v.InferOutput<typeof NodeGroupsToRemoveListSchema>

export const NodeGroupsToRetainListSchema = v.pipe(
  v.array(v.intersect([AllowedNodeGroupIdSchema, v.any()])),
  v.metadata({ ref: 'NodeGroupsToRetainList' }),
)

export type NodeGroupsToRetainList = v.InferOutput<typeof NodeGroupsToRetainListSchema>

export const ModifyReplicationGroupShardConfigurationMessageSchema = v.pipe(
  v.pipe(
    v.object({
      ReplicationGroupId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the Redis (cluster mode enabled) cluster (replication group) on which the shards are to be configured.',
          ),
        ),
      ]),
      NodeGroupCount: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of node groups (shards) that results from the modification of the shard configuration.',
          ),
        ),
      ]),
      ApplyImmediately: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates that the shard reconfiguration process begins immediately. At present, the only permitted value for this parameter is <code>true</code>.</p> <p>Value: true</p>',
          ),
        ),
      ]),
      ReshardingConfiguration: v.optional(
        v.intersect([
          ReshardingConfigurationListSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Specifies the preferred availability zones for each node group in the cluster. If the value of <code>NodeGroupCount</code> is greater than the current number of node groups (shards), you can use this parameter to specify the preferred availability zones of the cluster's shards. If you omit this parameter ElastiCache selects availability zones for you.</p> <p>You can specify this parameter only if the value of <code>NodeGroupCount</code> is greater than the current number of node groups (shards).</p>",
            ),
          ),
        ]),
      ),
      NodeGroupsToRemove: v.optional(
        v.intersect([
          NodeGroupsToRemoveListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>If the value of <code>NodeGroupCount</code> is less than the current number of node groups (shards), then either <code>NodeGroupsToRemove</code> or <code>NodeGroupsToRetain</code> is required. <code>NodeGroupsToRemove</code> is a list of <code>NodeGroupId</code>s to remove from the cluster.</p> <p>ElastiCache for Redis will attempt to remove all node groups listed by <code>NodeGroupsToRemove</code> from the cluster.</p>',
            ),
          ),
        ]),
      ),
      NodeGroupsToRetain: v.optional(
        v.intersect([
          NodeGroupsToRetainListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>If the value of <code>NodeGroupCount</code> is less than the current number of node groups (shards), then either <code>NodeGroupsToRemove</code> or <code>NodeGroupsToRetain</code> is required. <code>NodeGroupsToRetain</code> is a list of <code>NodeGroupId</code>s to retain in the cluster.</p> <p>ElastiCache for Redis will attempt to remove all node groups except those listed by <code>NodeGroupsToRetain</code> from the cluster.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Represents the input for a <code>ModifyReplicationGroupShardConfiguration</code> operation.',
    ),
  ),
  v.metadata({ ref: 'ModifyReplicationGroupShardConfigurationMessage' }),
)

export type ModifyReplicationGroupShardConfigurationMessage = v.InferOutput<
  typeof ModifyReplicationGroupShardConfigurationMessageSchema
>

export const ModifyUserGroupMessageSchema = v.pipe(
  v.object({
    UserGroupId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ID of the user group.')),
    ]),
    UserIdsToAdd: v.optional(
      v.intersect([
        UserIdListInputSchema,
        v.pipe(v.any(), v.description('The list of user IDs to add to the user group.')),
      ]),
    ),
    UserIdsToRemove: v.optional(
      v.intersect([
        UserIdListInputSchema,
        v.pipe(v.any(), v.description('The list of user IDs to remove from the user group.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'ModifyUserGroupMessage' }),
)

export type ModifyUserGroupMessage = v.InferOutput<typeof ModifyUserGroupMessageSchema>

export const ModifyUserMessageSchema = v.pipe(
  v.object({
    UserId: v.intersect([UserIdSchema, v.pipe(v.any(), v.description('The ID of the user.'))]),
    AccessString: v.optional(
      v.intersect([
        AccessStringSchema,
        v.pipe(v.any(), v.description('Access permissions string used for this user.')),
      ]),
    ),
    AppendAccessString: v.optional(
      v.intersect([
        AccessStringSchema,
        v.pipe(v.any(), v.description('Adds additional user permissions to the access string.')),
      ]),
    ),
    Passwords: v.optional(
      v.intersect([
        PasswordListInputSchema,
        v.pipe(
          v.any(),
          v.description('The passwords belonging to the user. You are allowed up to two.'),
        ),
      ]),
    ),
    NoPasswordRequired: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(v.any(), v.description('Indicates no password is required for the user.')),
      ]),
    ),
    AuthenticationMode: v.optional(
      v.intersect([
        AuthenticationModeSchema,
        v.pipe(v.any(), v.description('Specifies how to authenticate the user.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'ModifyUserMessage' }),
)

export type ModifyUserMessage = v.InferOutput<typeof ModifyUserMessageSchema>

export const PurchaseReservedCacheNodesOfferingMessageSchema = v.pipe(
  v.pipe(
    v.object({
      ReservedCacheNodesOfferingId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ID of the reserved cache node offering to purchase.</p> <p>Example: <code>438012d3-4052-4cc7-b2e3-8d3372e0e706</code> </p>',
          ),
        ),
      ]),
      ReservedCacheNodeId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A customer-specified identifier to track this reservation.</p> <note> <p>The Reserved Cache Node ID is an unique customer-specified identifier to track this reservation. If this parameter is not specified, ElastiCache automatically generates an identifier for the reservation.</p> </note> <p>Example: myreservationID</p>',
            ),
          ),
        ]),
      ),
      CacheNodeCount: v.optional(
        v.intersect([
          IntegerOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The number of cache node instances to reserve.</p> <p>Default: <code>1</code> </p>',
            ),
          ),
        ]),
      ),
      Tags: v.optional(
        v.intersect([
          TagListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of tags to be added to this resource. A tag is a key-value pair. A tag key must be accompanied by a tag value, although null is accepted.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Represents the input of a <code>PurchaseReservedCacheNodesOffering</code> operation.',
    ),
  ),
  v.metadata({ ref: 'PurchaseReservedCacheNodesOfferingMessage' }),
)

export type PurchaseReservedCacheNodesOfferingMessage = v.InferOutput<
  typeof PurchaseReservedCacheNodesOfferingMessageSchema
>

export const RebalanceSlotsInGlobalReplicationGroupMessageSchema = v.pipe(
  v.object({
    GlobalReplicationGroupId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the Global datastore')),
    ]),
    ApplyImmediately: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description('If <code>True</code>, redistribution is applied immediately.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'RebalanceSlotsInGlobalReplicationGroupMessage' }),
)

export type RebalanceSlotsInGlobalReplicationGroupMessage = v.InferOutput<
  typeof RebalanceSlotsInGlobalReplicationGroupMessageSchema
>

export const RebootCacheClusterMessageSchema = v.pipe(
  v.pipe(
    v.object({
      CacheClusterId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The cluster identifier. This parameter is stored as a lowercase string.'),
        ),
      ]),
      CacheNodeIdsToReboot: v.intersect([
        CacheNodeIdsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of cache node IDs to reboot. A node ID is a numeric identifier (0001, 0002, etc.). To reboot an entire cluster, specify all of the cache node IDs.',
          ),
        ),
      ]),
    }),
    v.description('Represents the input of a <code>RebootCacheCluster</code> operation.'),
  ),
  v.metadata({ ref: 'RebootCacheClusterMessage' }),
)

export type RebootCacheClusterMessage = v.InferOutput<typeof RebootCacheClusterMessageSchema>

export const RemoveTagsFromResourceMessageSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the resource from which you want the tags removed, for example <code>arn:aws:elasticache:us-west-2:0123456789:cluster:myCluster</code> or <code>arn:aws:elasticache:us-west-2:0123456789:snapshot:mySnapshot</code>.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Service Namespaces</a>.</p>',
          ),
        ),
      ]),
      TagKeys: v.intersect([
        KeyListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>TagKeys</code> identifying the tags you want removed from the named resource.',
          ),
        ),
      ]),
    }),
    v.description('Represents the input of a <code>RemoveTagsFromResource</code> operation.'),
  ),
  v.metadata({ ref: 'RemoveTagsFromResourceMessage' }),
)

export type RemoveTagsFromResourceMessage = v.InferOutput<
  typeof RemoveTagsFromResourceMessageSchema
>

export const ResetCacheParameterGroupMessageSchema = v.pipe(
  v.pipe(
    v.object({
      CacheParameterGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the cache parameter group to reset.')),
      ]),
      ResetAllParameters: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>If <code>true</code>, all parameters in the cache parameter group are reset to their default values. If <code>false</code>, only the parameters listed by <code>ParameterNameValues</code> are reset to their default values.</p> <p>Valid values: <code>true</code> | <code>false</code> </p>',
            ),
          ),
        ]),
      ),
      ParameterNameValues: v.optional(
        v.intersect([
          ParameterNameValueListSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of parameter names to reset to their default values. If <code>ResetAllParameters</code> is <code>true</code>, do not use <code>ParameterNameValues</code>. If <code>ResetAllParameters</code> is <code>false</code>, you must specify the name of at least one parameter to reset.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents the input of a <code>ResetCacheParameterGroup</code> operation.'),
  ),
  v.metadata({ ref: 'ResetCacheParameterGroupMessage' }),
)

export type ResetCacheParameterGroupMessage = v.InferOutput<
  typeof ResetCacheParameterGroupMessageSchema
>

export const RevokeCacheSecurityGroupIngressMessageSchema = v.pipe(
  v.pipe(
    v.object({
      CacheSecurityGroupName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the cache security group to revoke ingress from.'),
        ),
      ]),
      EC2SecurityGroupName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the Amazon EC2 security group to revoke access from.'),
        ),
      ]),
      EC2SecurityGroupOwnerId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon account number of the Amazon EC2 security group owner. Note that this is not the same thing as an Amazon access key ID - you must provide a valid Amazon account number for this parameter.',
          ),
        ),
      ]),
    }),
    v.description(
      'Represents the input of a <code>RevokeCacheSecurityGroupIngress</code> operation.',
    ),
  ),
  v.metadata({ ref: 'RevokeCacheSecurityGroupIngressMessage' }),
)

export type RevokeCacheSecurityGroupIngressMessage = v.InferOutput<
  typeof RevokeCacheSecurityGroupIngressMessageSchema
>

export const StartMigrationMessageSchema = v.pipe(
  v.object({
    ReplicationGroupId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the replication group to which data should be migrated.'),
      ),
    ]),
    CustomerNodeEndpointList: v.intersect([
      CustomerNodeEndpointListSchema,
      v.pipe(
        v.any(),
        v.description(
          'List of endpoints from which data should be migrated. For Redis (cluster mode disabled), list should have only one element.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'StartMigrationMessage' }),
)

export type StartMigrationMessage = v.InferOutput<typeof StartMigrationMessageSchema>

export const TestFailoverMessageSchema = v.pipe(
  v.object({
    ReplicationGroupId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the replication group (console: cluster) whose automatic failover is being tested by this operation.',
        ),
      ),
    ]),
    NodeGroupId: v.intersect([
      AllowedNodeGroupIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the node group (called shard in the console) in this replication group on which automatic failover is to be tested. You may test automatic failover on up to 5 node groups in any rolling 24-hour period.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'TestFailoverMessage' }),
)

export type TestFailoverMessage = v.InferOutput<typeof TestFailoverMessageSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

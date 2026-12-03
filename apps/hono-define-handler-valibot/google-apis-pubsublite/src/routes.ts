import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CancelOperationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The request message for Operations.CancelOperation.'),
)

export type CancelOperationRequest = v.InferOutput<typeof CancelOperationRequestSchema>

export const CapacitySchema = v.pipe(
  v.partial(
    v.object({
      publishMibPerSec: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Publish throughput capacity per partition in MiB/s. Must be >= 4 and <= 16.',
        ),
      ),
      subscribeMibPerSec: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Subscribe throughput capacity per partition in MiB/s. Must be >= 4 and <= 32.',
        ),
      ),
    }),
  ),
  v.description('The throughput capacity configuration for each partition.'),
)

export type Capacity = v.InferOutput<typeof CapacitySchema>

export const CursorSchema = v.pipe(
  v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.description(
          'The offset of a message within a topic partition. Must be greater than or equal 0.',
        ),
      ),
    }),
  ),
  v.description('A cursor that describes the position of a message within a topic partition.'),
)

export type Cursor = v.InferOutput<typeof CursorSchema>

export const CommitCursorRequestSchema = v.pipe(
  v.partial(
    v.object({
      cursor: v.pipe(CursorSchema, v.description('The new value for the committed cursor.')),
      partition: v.pipe(
        v.string(),
        v.description(
          'The partition for which to update the cursor. Partitions are zero indexed, so `partition` must be in the range [0, topic.num_partitions).',
        ),
      ),
    }),
  ),
  v.description('Request for CommitCursor.'),
)

export type CommitCursorRequest = v.InferOutput<typeof CommitCursorRequestSchema>

export const CommitCursorResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Response for CommitCursor.'),
)

export type CommitCursorResponse = v.InferOutput<typeof CommitCursorResponseSchema>

export const ComputeHeadCursorRequestSchema = v.pipe(
  v.partial(
    v.object({
      partition: v.pipe(
        v.string(),
        v.description('Required. The partition for which we should compute the head cursor.'),
      ),
    }),
  ),
  v.description('Compute the current head cursor for a partition.'),
)

export type ComputeHeadCursorRequest = v.InferOutput<typeof ComputeHeadCursorRequestSchema>

export const ComputeHeadCursorResponseSchema = v.pipe(
  v.partial(v.object({ headCursor: v.pipe(CursorSchema, v.description('The head cursor.')) })),
  v.description('Response containing the head cursor for the requested topic and partition.'),
)

export type ComputeHeadCursorResponse = v.InferOutput<typeof ComputeHeadCursorResponseSchema>

export const ComputeMessageStatsRequestSchema = v.pipe(
  v.partial(
    v.object({
      endCursor: v.pipe(
        CursorSchema,
        v.description(
          'The exclusive end of the range. The range is empty if end_cursor <= start_cursor. Specifying a start_cursor before the first message and an end_cursor after the last message will retrieve all messages.',
        ),
      ),
      partition: v.pipe(
        v.string(),
        v.description('Required. The partition for which we should compute message stats.'),
      ),
      startCursor: v.pipe(CursorSchema, v.description('The inclusive start of the range.')),
    }),
  ),
  v.description('Compute statistics about a range of messages in a given topic and partition.'),
)

export type ComputeMessageStatsRequest = v.InferOutput<typeof ComputeMessageStatsRequestSchema>

export const ComputeMessageStatsResponseSchema = v.pipe(
  v.partial(
    v.object({
      messageBytes: v.pipe(
        v.string(),
        v.description('The number of quota bytes accounted to these messages.'),
      ),
      messageCount: v.pipe(v.string(), v.description('The count of messages.')),
      minimumEventTime: v.pipe(
        v.string(),
        v.description(
          'The minimum event timestamp across these messages. For the purposes of this computation, if a message does not have an event time, we use the publish time. The timestamp will be unset if there are no messages.',
        ),
      ),
      minimumPublishTime: v.pipe(
        v.string(),
        v.description(
          'The minimum publish timestamp across these messages. Note that publish timestamps within a partition are not guaranteed to be non-decreasing. The timestamp will be unset if there are no messages.',
        ),
      ),
    }),
  ),
  v.description('Response containing stats for messages in the requested topic and partition.'),
)

export type ComputeMessageStatsResponse = v.InferOutput<typeof ComputeMessageStatsResponseSchema>

export const TimeTargetSchema = v.pipe(
  v.partial(
    v.object({
      eventTime: v.pipe(
        v.string(),
        v.description(
          'Request the cursor of the first message with event time greater than or equal to `event_time`. If messages are missing an event time, the publish time is used as a fallback. As event times are user supplied, subsequent messages may have event times less than `event_time` and should be filtered by the client, if necessary.',
        ),
      ),
      publishTime: v.pipe(
        v.string(),
        v.description(
          'Request the cursor of the first message with publish time greater than or equal to `publish_time`. All messages thereafter are guaranteed to have publish times >= `publish_time`.',
        ),
      ),
    }),
  ),
  v.description(
    'A target publish or event time. Can be used for seeking to or retrieving the corresponding cursor.',
  ),
)

export type TimeTarget = v.InferOutput<typeof TimeTargetSchema>

export const ComputeTimeCursorRequestSchema = v.pipe(
  v.partial(
    v.object({
      partition: v.pipe(
        v.string(),
        v.description('Required. The partition for which we should compute the cursor.'),
      ),
      target: v.pipe(
        TimeTargetSchema,
        v.description(
          'Required. The target publish or event time. Specifying a future time will return an unset cursor.',
        ),
      ),
    }),
  ),
  v.description(
    'Compute the corresponding cursor for a publish or event time in a topic partition.',
  ),
)

export type ComputeTimeCursorRequest = v.InferOutput<typeof ComputeTimeCursorRequestSchema>

export const ComputeTimeCursorResponseSchema = v.pipe(
  v.partial(
    v.object({
      cursor: v.pipe(
        CursorSchema,
        v.description(
          'If present, the cursor references the first message with time greater than or equal to the specified target time. If such a message cannot be found, the cursor will be unset (i.e. `cursor` is not present).',
        ),
      ),
    }),
  ),
  v.description(
    'Response containing the cursor corresponding to a publish or event time in a topic partition.',
  ),
)

export type ComputeTimeCursorResponse = v.InferOutput<typeof ComputeTimeCursorResponseSchema>

export const DeliveryConfigSchema = v.pipe(
  v.partial(
    v.object({
      deliveryRequirement: v.pipe(
        v.picklist([
          'DELIVERY_REQUIREMENT_UNSPECIFIED',
          'DELIVER_IMMEDIATELY',
          'DELIVER_AFTER_STORED',
        ]),
        v.description('The DeliveryRequirement for this subscription.'),
      ),
    }),
  ),
  v.description("The settings for a subscription's message delivery."),
)

export type DeliveryConfig = v.InferOutput<typeof DeliveryConfigSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const PubSubConfigSchema = v.pipe(
  v.partial(
    v.object({
      topic: v.pipe(
        v.string(),
        v.description(
          'The name of the Pub/Sub topic. Structured like: projects/{project_number}/topics/{topic_id}. The topic may be changed.',
        ),
      ),
    }),
  ),
  v.description('Configuration for exporting to a Pub/Sub topic.'),
)

export type PubSubConfig = v.InferOutput<typeof PubSubConfigSchema>

export const ExportConfigSchema = v.pipe(
  v.partial(
    v.object({
      currentState: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'PAUSED', 'PERMISSION_DENIED', 'NOT_FOUND']),
        v.description(
          'Output only. The current state of the export, which may be different to the desired state due to errors. This field is output only.',
        ),
        v.metadata({ readOnly: true }),
      ),
      deadLetterTopic: v.pipe(
        v.string(),
        v.description(
          'Optional. The name of an optional Pub/Sub Lite topic to publish messages that can not be exported to the destination. For example, the message can not be published to the Pub/Sub service because it does not satisfy the constraints documented at https://cloud.google.com/pubsub/docs/publisher. Structured like: projects/{project_number}/locations/{location}/topics/{topic_id}. Must be within the same project and location as the subscription. The topic may be changed or removed.',
        ),
      ),
      desiredState: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'PAUSED', 'PERMISSION_DENIED', 'NOT_FOUND']),
        v.description(
          'The desired state of this export. Setting this to values other than `ACTIVE` and `PAUSED` will result in an error.',
        ),
      ),
      pubsubConfig: v.pipe(
        PubSubConfigSchema,
        v.description(
          'Messages are automatically written from the Pub/Sub Lite topic associated with this subscription to a Pub/Sub topic.',
        ),
      ),
    }),
  ),
  v.description(
    'Configuration for a Pub/Sub Lite subscription that writes messages to a destination. User subscriber clients must not connect to this subscription.',
  ),
)

export type ExportConfig = v.InferOutput<typeof ExportConfigSchema>

export const StatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The status code, which should be an enum value of google.rpc.Code.'),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const OperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
        ),
      ),
      error: v.pipe(
        StatusSchema,
        v.description('The error result of the operation in case of failure or cancellation.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
        ),
      ),
      response: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        ),
      ),
    }),
  ),
  v.description(
    'This resource represents a long-running operation that is the result of a network API call.',
  ),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const ListOperationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
      operations: v.pipe(
        v.array(OperationSchema),
        v.description('A list of operations that matches the specified filter in the request.'),
      ),
    }),
  ),
  v.description('The response message for Operations.ListOperations.'),
)

export type ListOperationsResponse = v.InferOutput<typeof ListOperationsResponseSchema>

export const PartitionCursorSchema = v.pipe(
  v.partial(
    v.object({
      cursor: v.pipe(CursorSchema, v.description('The value of the cursor.')),
      partition: v.pipe(v.string(), v.description('The partition this is for.')),
    }),
  ),
  v.description('A pair of a Cursor and the partition it is for.'),
)

export type PartitionCursor = v.InferOutput<typeof PartitionCursorSchema>

export const ListPartitionCursorsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      partitionCursors: v.pipe(
        v.array(PartitionCursorSchema),
        v.description('The partition cursors from this request.'),
      ),
    }),
  ),
  v.description('Response for ListPartitionCursors'),
)

export type ListPartitionCursorsResponse = v.InferOutput<typeof ListPartitionCursorsResponseSchema>

export const ListReservationTopicsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token that can be sent as `page_token` to retrieve the next page of results. If this field is omitted, there are no more results.',
        ),
      ),
      topics: v.pipe(
        v.array(v.string()),
        v.description(
          'The names of topics attached to the reservation. The order of the topics is unspecified.',
        ),
      ),
    }),
  ),
  v.description('Response for ListReservationTopics.'),
)

export type ListReservationTopicsResponse = v.InferOutput<
  typeof ListReservationTopicsResponseSchema
>

export const ReservationSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the reservation. Structured like: projects/{project_number}/locations/{location}/reservations/{reservation_id}',
        ),
      ),
      throughputCapacity: v.pipe(
        v.string(),
        v.description(
          'The reserved throughput capacity. Every unit of throughput capacity is equivalent to 1 MiB/s of published messages or 2 MiB/s of subscribed messages. Any topics which are declared as using capacity from a Reservation will consume resources from this reservation instead of being charged individually.',
        ),
      ),
    }),
  ),
  v.description('Metadata about a reservation resource.'),
)

export type Reservation = v.InferOutput<typeof ReservationSchema>

export const ListReservationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token that can be sent as `page_token` to retrieve the next page of results. If this field is omitted, there are no more results.',
        ),
      ),
      reservations: v.pipe(
        v.array(ReservationSchema),
        v.description(
          'The list of reservation in the requested parent. The order of the reservations is unspecified.',
        ),
      ),
    }),
  ),
  v.description('Response for ListReservations.'),
)

export type ListReservationsResponse = v.InferOutput<typeof ListReservationsResponseSchema>

export const SubscriptionSchema = v.pipe(
  v.partial(
    v.object({
      deliveryConfig: v.pipe(
        DeliveryConfigSchema,
        v.description("The settings for this subscription's message delivery."),
      ),
      exportConfig: v.pipe(
        ExportConfigSchema,
        v.description(
          'If present, messages are automatically written from the Pub/Sub Lite topic associated with this subscription to a destination.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the subscription. Structured like: projects/{project_number}/locations/{location}/subscriptions/{subscription_id}',
        ),
      ),
      topic: v.pipe(
        v.string(),
        v.description(
          'The name of the topic this subscription is attached to. Structured like: projects/{project_number}/locations/{location}/topics/{topic_id}',
        ),
      ),
    }),
  ),
  v.description('Metadata about a subscription resource.'),
)

export type Subscription = v.InferOutput<typeof SubscriptionSchema>

export const ListSubscriptionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token that can be sent as `page_token` to retrieve the next page of results. If this field is omitted, there are no more results.',
        ),
      ),
      subscriptions: v.pipe(
        v.array(SubscriptionSchema),
        v.description(
          'The list of subscriptions in the requested parent. The order of the subscriptions is unspecified.',
        ),
      ),
    }),
  ),
  v.description('Response for ListSubscriptions.'),
)

export type ListSubscriptionsResponse = v.InferOutput<typeof ListSubscriptionsResponseSchema>

export const ListTopicSubscriptionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token that can be sent as `page_token` to retrieve the next page of results. If this field is omitted, there are no more results.',
        ),
      ),
      subscriptions: v.pipe(
        v.array(v.string()),
        v.description(
          'The names of subscriptions attached to the topic. The order of the subscriptions is unspecified.',
        ),
      ),
    }),
  ),
  v.description('Response for ListTopicSubscriptions.'),
)

export type ListTopicSubscriptionsResponse = v.InferOutput<
  typeof ListTopicSubscriptionsResponseSchema
>

export const PartitionConfigSchema = v.pipe(
  v.partial(
    v.object({
      capacity: v.pipe(CapacitySchema, v.description('The capacity configuration.')),
      count: v.pipe(
        v.string(),
        v.description(
          'The number of partitions in the topic. Must be at least 1. Once a topic has been created the number of partitions can be increased but not decreased. Message ordering is not guaranteed across a topic resize. For more information see https://cloud.google.com/pubsub/lite/docs/topics#scaling_capacity',
        ),
      ),
      scale: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'DEPRECATED: Use capacity instead which can express a superset of configurations. Every partition in the topic is allocated throughput equivalent to `scale` times the standard partition throughput (4 MiB/s). This is also reflected in the cost of this topic; a topic with `scale` of 2 and count of 10 is charged for 20 partitions. This value must be in the range [1,4].',
        ),
      ),
    }),
  ),
  v.description("The settings for a topic's partitions."),
)

export type PartitionConfig = v.InferOutput<typeof PartitionConfigSchema>

export const ReservationConfigSchema = v.pipe(
  v.partial(
    v.object({
      throughputReservation: v.pipe(
        v.string(),
        v.description(
          "The Reservation to use for this topic's throughput capacity. Structured like: projects/{project_number}/locations/{location}/reservations/{reservation_id}",
        ),
      ),
    }),
  ),
  v.description("The settings for this topic's Reservation usage."),
)

export type ReservationConfig = v.InferOutput<typeof ReservationConfigSchema>

export const RetentionConfigSchema = v.pipe(
  v.partial(
    v.object({
      perPartitionBytes: v.pipe(
        v.string(),
        v.description(
          "The provisioned storage, in bytes, per partition. If the number of bytes stored in any of the topic's partitions grows beyond this value, older messages will be dropped to make room for newer ones, regardless of the value of `period`.",
        ),
      ),
      period: v.pipe(
        v.string(),
        v.description(
          'How long a published message is retained. If unset, messages will be retained as long as the bytes retained for each partition is below `per_partition_bytes`.',
        ),
      ),
    }),
  ),
  v.description("The settings for a topic's message retention."),
)

export type RetentionConfig = v.InferOutput<typeof RetentionConfigSchema>

export const TopicSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the topic. Structured like: projects/{project_number}/locations/{location}/topics/{topic_id}',
        ),
      ),
      partitionConfig: v.pipe(
        PartitionConfigSchema,
        v.description("The settings for this topic's partitions."),
      ),
      reservationConfig: v.pipe(
        ReservationConfigSchema,
        v.description("The settings for this topic's Reservation usage."),
      ),
      retentionConfig: v.pipe(
        RetentionConfigSchema,
        v.description("The settings for this topic's message retention."),
      ),
    }),
  ),
  v.description('Metadata about a topic resource.'),
)

export type Topic = v.InferOutput<typeof TopicSchema>

export const ListTopicsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token that can be sent as `page_token` to retrieve the next page of results. If this field is omitted, there are no more results.',
        ),
      ),
      topics: v.pipe(
        v.array(TopicSchema),
        v.description(
          'The list of topic in the requested parent. The order of the topics is unspecified.',
        ),
      ),
    }),
  ),
  v.description('Response for ListTopics.'),
)

export type ListTopicsResponse = v.InferOutput<typeof ListTopicsResponseSchema>

export const OperationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(v.string(), v.description('The time the operation was created.')),
      endTime: v.pipe(
        v.string(),
        v.description(
          'The time the operation finished running. Not set if the operation has not completed.',
        ),
      ),
      target: v.pipe(
        v.string(),
        v.description(
          'Resource path for the target of the operation. For example, targets of seeks are subscription resources, structured like: projects/{project_number}/locations/{location}/subscriptions/{subscription_id}',
        ),
      ),
      verb: v.pipe(v.string(), v.description('Name of the verb executed by the operation.')),
    }),
  ),
  v.description('Metadata for long running operations.'),
)

export type OperationMetadata = v.InferOutput<typeof OperationMetadataSchema>

export const SeekSubscriptionRequestSchema = v.pipe(
  v.partial(
    v.object({
      namedTarget: v.pipe(
        v.picklist(['NAMED_TARGET_UNSPECIFIED', 'TAIL', 'HEAD']),
        v.description('Seek to a named position with respect to the message backlog.'),
      ),
      timeTarget: v.pipe(
        TimeTargetSchema,
        v.description(
          'Seek to the first message whose publish or event time is greater than or equal to the specified query time. If no such message can be located, will seek to the end of the message backlog.',
        ),
      ),
    }),
  ),
  v.description('Request for SeekSubscription.'),
)

export type SeekSubscriptionRequest = v.InferOutput<typeof SeekSubscriptionRequestSchema>

export const SeekSubscriptionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Response for SeekSubscription long running operation.'),
)

export type SeekSubscriptionResponse = v.InferOutput<typeof SeekSubscriptionResponseSchema>

export const TopicPartitionsSchema = v.pipe(
  v.partial(
    v.object({
      partitionCount: v.pipe(v.string(), v.description('The number of partitions in the topic.')),
    }),
  ),
  v.description('Response for GetTopicPartitions.'),
)

export type TopicPartitions = v.InferOutput<typeof TopicPartitionsSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1AdminNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: TopicSchema,
})

export const deleteV1AdminNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const patchV1AdminNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: TopicSchema,
  response: TopicSchema,
})

export const getV1AdminNameOperationsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListOperationsResponseSchema,
})

export const getV1AdminNamePartitionsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: TopicPartitionsSchema,
})

export const getV1AdminNameSubscriptionsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListTopicSubscriptionsResponseSchema,
})

export const getV1AdminNameTopicsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListReservationTopicsResponseSchema,
})

export const postV1AdminNameCancelHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CancelOperationRequestSchema,
  response: EmptySchema,
})

export const postV1AdminNameSeekHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SeekSubscriptionRequestSchema,
  response: OperationSchema,
})

export const getV1AdminParentReservationsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListReservationsResponseSchema,
})

export const postV1AdminParentReservationsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      reservationId: v.string(),
    }),
  ),
  json: ReservationSchema,
  response: ReservationSchema,
})

export const getV1AdminParentSubscriptionsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListSubscriptionsResponseSchema,
})

export const postV1AdminParentSubscriptionsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      skipBacklog: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      subscriptionId: v.string(),
    }),
  ),
  json: SubscriptionSchema,
  response: SubscriptionSchema,
})

export const getV1AdminParentTopicsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListTopicsResponseSchema,
})

export const postV1AdminParentTopicsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      topicId: v.string(),
    }),
  ),
  json: TopicSchema,
  response: TopicSchema,
})

export const getV1CursorParentCursorsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListPartitionCursorsResponseSchema,
})

export const postV1CursorSubscriptionCommitCursorHandler = defineHandler({
  param: v.object({ subscription: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CommitCursorRequestSchema,
  response: CommitCursorResponseSchema,
})

export const postV1TopicStatsTopicComputeHeadCursorHandler = defineHandler({
  param: v.object({ topic: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ComputeHeadCursorRequestSchema,
  response: ComputeHeadCursorResponseSchema,
})

export const postV1TopicStatsTopicComputeMessageStatsHandler = defineHandler({
  param: v.object({ topic: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ComputeMessageStatsRequestSchema,
  response: ComputeMessageStatsResponseSchema,
})

export const postV1TopicStatsTopicComputeTimeCursorHandler = defineHandler({
  param: v.object({ topic: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ComputeTimeCursorRequestSchema,
  response: ComputeTimeCursorResponseSchema,
})

import { t } from 'elysia'

export const CancelOperationRequestSchema = t.Object(
  {},
  { description: 'The request message for Operations.CancelOperation.' },
)

export const CapacitySchema = t.Object(
  {
    publishMibPerSec: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Publish throughput capacity per partition in MiB/s. Must be >= 4 and <= 16.',
      }),
    ),
    subscribeMibPerSec: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Subscribe throughput capacity per partition in MiB/s. Must be >= 4 and <= 32.',
      }),
    ),
  },
  { description: 'The throughput capacity configuration for each partition.' },
)

export const CursorSchema = t.Object(
  {
    offset: t.Optional(
      t.String({
        description:
          'The offset of a message within a topic partition. Must be greater than or equal 0.',
      }),
    ),
  },
  { description: 'A cursor that describes the position of a message within a topic partition.' },
)

export const CommitCursorRequestSchema = t.Object(
  {
    cursor: t.Optional(CursorSchema),
    partition: t.Optional(
      t.String({
        description:
          'The partition for which to update the cursor. Partitions are zero indexed, so `partition` must be in the range [0, topic.num_partitions).',
      }),
    ),
  },
  { description: 'Request for CommitCursor.' },
)

export const CommitCursorResponseSchema = t.Object(
  {},
  { description: 'Response for CommitCursor.' },
)

export const ComputeHeadCursorRequestSchema = t.Object(
  {
    partition: t.Optional(
      t.String({
        description: 'Required. The partition for which we should compute the head cursor.',
      }),
    ),
  },
  { description: 'Compute the current head cursor for a partition.' },
)

export const ComputeHeadCursorResponseSchema = t.Object(
  { headCursor: t.Optional(CursorSchema) },
  { description: 'Response containing the head cursor for the requested topic and partition.' },
)

export const ComputeMessageStatsRequestSchema = t.Object(
  {
    endCursor: t.Optional(CursorSchema),
    partition: t.Optional(
      t.String({
        description: 'Required. The partition for which we should compute message stats.',
      }),
    ),
    startCursor: t.Optional(CursorSchema),
  },
  { description: 'Compute statistics about a range of messages in a given topic and partition.' },
)

export const ComputeMessageStatsResponseSchema = t.Object(
  {
    messageBytes: t.Optional(
      t.String({ description: 'The number of quota bytes accounted to these messages.' }),
    ),
    messageCount: t.Optional(t.String({ description: 'The count of messages.' })),
    minimumEventTime: t.Optional(
      t.String({
        description:
          'The minimum event timestamp across these messages. For the purposes of this computation, if a message does not have an event time, we use the publish time. The timestamp will be unset if there are no messages.',
      }),
    ),
    minimumPublishTime: t.Optional(
      t.String({
        description:
          'The minimum publish timestamp across these messages. Note that publish timestamps within a partition are not guaranteed to be non-decreasing. The timestamp will be unset if there are no messages.',
      }),
    ),
  },
  { description: 'Response containing stats for messages in the requested topic and partition.' },
)

export const TimeTargetSchema = t.Object(
  {
    eventTime: t.Optional(
      t.String({
        description:
          'Request the cursor of the first message with event time greater than or equal to `event_time`. If messages are missing an event time, the publish time is used as a fallback. As event times are user supplied, subsequent messages may have event times less than `event_time` and should be filtered by the client, if necessary.',
      }),
    ),
    publishTime: t.Optional(
      t.String({
        description:
          'Request the cursor of the first message with publish time greater than or equal to `publish_time`. All messages thereafter are guaranteed to have publish times >= `publish_time`.',
      }),
    ),
  },
  {
    description:
      'A target publish or event time. Can be used for seeking to or retrieving the corresponding cursor.',
  },
)

export const ComputeTimeCursorRequestSchema = t.Object(
  {
    partition: t.Optional(
      t.String({ description: 'Required. The partition for which we should compute the cursor.' }),
    ),
    target: t.Optional(TimeTargetSchema),
  },
  {
    description:
      'Compute the corresponding cursor for a publish or event time in a topic partition.',
  },
)

export const ComputeTimeCursorResponseSchema = t.Object(
  { cursor: t.Optional(CursorSchema) },
  {
    description:
      'Response containing the cursor corresponding to a publish or event time in a topic partition.',
  },
)

export const DeliveryConfigSchema = t.Object(
  {
    deliveryRequirement: t.Optional(
      t.UnionEnum(
        ['DELIVERY_REQUIREMENT_UNSPECIFIED', 'DELIVER_IMMEDIATELY', 'DELIVER_AFTER_STORED'],
        { description: 'The DeliveryRequirement for this subscription.', default: undefined },
      ),
    ),
  },
  { description: "The settings for a subscription's message delivery." },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const PubSubConfigSchema = t.Object(
  {
    topic: t.Optional(
      t.String({
        description:
          'The name of the Pub/Sub topic. Structured like: projects/{project_number}/topics/{topic_id}. The topic may be changed.',
      }),
    ),
  },
  { description: 'Configuration for exporting to a Pub/Sub topic.' },
)

export const ExportConfigSchema = t.Object(
  {
    currentState: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'ACTIVE', 'PAUSED', 'PERMISSION_DENIED', 'NOT_FOUND'], {
        description:
          'Output only. The current state of the export, which may be different to the desired state due to errors. This field is output only.',
        readOnly: true,
        default: undefined,
      }),
    ),
    deadLetterTopic: t.Optional(
      t.String({
        description:
          'Optional. The name of an optional Pub/Sub Lite topic to publish messages that can not be exported to the destination. For example, the message can not be published to the Pub/Sub service because it does not satisfy the constraints documented at https://cloud.google.com/pubsub/docs/publisher. Structured like: projects/{project_number}/locations/{location}/topics/{topic_id}. Must be within the same project and location as the subscription. The topic may be changed or removed.',
      }),
    ),
    desiredState: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'ACTIVE', 'PAUSED', 'PERMISSION_DENIED', 'NOT_FOUND'], {
        description:
          'The desired state of this export. Setting this to values other than `ACTIVE` and `PAUSED` will result in an error.',
        default: undefined,
      }),
    ),
    pubsubConfig: t.Optional(PubSubConfigSchema),
  },
  {
    description:
      'Configuration for a Pub/Sub Lite subscription that writes messages to a destination. User subscriber clients must not connect to this subscription.',
  },
)

export const StatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const OperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(StatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const ListOperationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
    operations: t.Optional(
      t.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  { description: 'The response message for Operations.ListOperations.' },
)

export const PartitionCursorSchema = t.Object(
  {
    cursor: t.Optional(CursorSchema),
    partition: t.Optional(t.String({ description: 'The partition this is for.' })),
  },
  { description: 'A pair of a Cursor and the partition it is for.' },
)

export const ListPartitionCursorsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    partitionCursors: t.Optional(
      t.Array(PartitionCursorSchema, { description: 'The partition cursors from this request.' }),
    ),
  },
  { description: 'Response for ListPartitionCursors' },
)

export const ListReservationTopicsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token that can be sent as `page_token` to retrieve the next page of results. If this field is omitted, there are no more results.',
      }),
    ),
    topics: t.Optional(
      t.Array(t.String(), {
        description:
          'The names of topics attached to the reservation. The order of the topics is unspecified.',
      }),
    ),
  },
  { description: 'Response for ListReservationTopics.' },
)

export const ReservationSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'The name of the reservation. Structured like: projects/{project_number}/locations/{location}/reservations/{reservation_id}',
      }),
    ),
    throughputCapacity: t.Optional(
      t.String({
        description:
          'The reserved throughput capacity. Every unit of throughput capacity is equivalent to 1 MiB/s of published messages or 2 MiB/s of subscribed messages. Any topics which are declared as using capacity from a Reservation will consume resources from this reservation instead of being charged individually.',
      }),
    ),
  },
  { description: 'Metadata about a reservation resource.' },
)

export const ListReservationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token that can be sent as `page_token` to retrieve the next page of results. If this field is omitted, there are no more results.',
      }),
    ),
    reservations: t.Optional(
      t.Array(ReservationSchema, {
        description:
          'The list of reservation in the requested parent. The order of the reservations is unspecified.',
      }),
    ),
  },
  { description: 'Response for ListReservations.' },
)

export const SubscriptionSchema = t.Object(
  {
    deliveryConfig: t.Optional(DeliveryConfigSchema),
    exportConfig: t.Optional(ExportConfigSchema),
    name: t.Optional(
      t.String({
        description:
          'The name of the subscription. Structured like: projects/{project_number}/locations/{location}/subscriptions/{subscription_id}',
      }),
    ),
    topic: t.Optional(
      t.String({
        description:
          'The name of the topic this subscription is attached to. Structured like: projects/{project_number}/locations/{location}/topics/{topic_id}',
      }),
    ),
  },
  { description: 'Metadata about a subscription resource.' },
)

export const ListSubscriptionsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token that can be sent as `page_token` to retrieve the next page of results. If this field is omitted, there are no more results.',
      }),
    ),
    subscriptions: t.Optional(
      t.Array(SubscriptionSchema, {
        description:
          'The list of subscriptions in the requested parent. The order of the subscriptions is unspecified.',
      }),
    ),
  },
  { description: 'Response for ListSubscriptions.' },
)

export const ListTopicSubscriptionsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token that can be sent as `page_token` to retrieve the next page of results. If this field is omitted, there are no more results.',
      }),
    ),
    subscriptions: t.Optional(
      t.Array(t.String(), {
        description:
          'The names of subscriptions attached to the topic. The order of the subscriptions is unspecified.',
      }),
    ),
  },
  { description: 'Response for ListTopicSubscriptions.' },
)

export const PartitionConfigSchema = t.Object(
  {
    capacity: t.Optional(CapacitySchema),
    count: t.Optional(
      t.String({
        description:
          'The number of partitions in the topic. Must be at least 1. Once a topic has been created the number of partitions can be increased but not decreased. Message ordering is not guaranteed across a topic resize. For more information see https://cloud.google.com/pubsub/lite/docs/topics#scaling_capacity',
      }),
    ),
    scale: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'DEPRECATED: Use capacity instead which can express a superset of configurations. Every partition in the topic is allocated throughput equivalent to `scale` times the standard partition throughput (4 MiB/s). This is also reflected in the cost of this topic; a topic with `scale` of 2 and count of 10 is charged for 20 partitions. This value must be in the range [1,4].',
      }),
    ),
  },
  { description: "The settings for a topic's partitions." },
)

export const ReservationConfigSchema = t.Object(
  {
    throughputReservation: t.Optional(
      t.String({
        description:
          "The Reservation to use for this topic's throughput capacity. Structured like: projects/{project_number}/locations/{location}/reservations/{reservation_id}",
      }),
    ),
  },
  { description: "The settings for this topic's Reservation usage." },
)

export const RetentionConfigSchema = t.Object(
  {
    perPartitionBytes: t.Optional(
      t.String({
        description:
          "The provisioned storage, in bytes, per partition. If the number of bytes stored in any of the topic's partitions grows beyond this value, older messages will be dropped to make room for newer ones, regardless of the value of `period`.",
      }),
    ),
    period: t.Optional(
      t.String({
        description:
          'How long a published message is retained. If unset, messages will be retained as long as the bytes retained for each partition is below `per_partition_bytes`.',
      }),
    ),
  },
  { description: "The settings for a topic's message retention." },
)

export const TopicSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'The name of the topic. Structured like: projects/{project_number}/locations/{location}/topics/{topic_id}',
      }),
    ),
    partitionConfig: t.Optional(PartitionConfigSchema),
    reservationConfig: t.Optional(ReservationConfigSchema),
    retentionConfig: t.Optional(RetentionConfigSchema),
  },
  { description: 'Metadata about a topic resource.' },
)

export const ListTopicsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token that can be sent as `page_token` to retrieve the next page of results. If this field is omitted, there are no more results.',
      }),
    ),
    topics: t.Optional(
      t.Array(TopicSchema, {
        description:
          'The list of topic in the requested parent. The order of the topics is unspecified.',
      }),
    ),
  },
  { description: 'Response for ListTopics.' },
)

export const OperationMetadataSchema = t.Object(
  {
    createTime: t.Optional(t.String({ description: 'The time the operation was created.' })),
    endTime: t.Optional(
      t.String({
        description:
          'The time the operation finished running. Not set if the operation has not completed.',
      }),
    ),
    target: t.Optional(
      t.String({
        description:
          'Resource path for the target of the operation. For example, targets of seeks are subscription resources, structured like: projects/{project_number}/locations/{location}/subscriptions/{subscription_id}',
      }),
    ),
    verb: t.Optional(t.String({ description: 'Name of the verb executed by the operation.' })),
  },
  { description: 'Metadata for long running operations.' },
)

export const SeekSubscriptionRequestSchema = t.Object(
  {
    namedTarget: t.Optional(
      t.UnionEnum(['NAMED_TARGET_UNSPECIFIED', 'TAIL', 'HEAD'], {
        description: 'Seek to a named position with respect to the message backlog.',
        default: undefined,
      }),
    ),
    timeTarget: t.Optional(TimeTargetSchema),
  },
  { description: 'Request for SeekSubscription.' },
)

export const SeekSubscriptionResponseSchema = t.Object(
  {},
  { description: 'Response for SeekSubscription long running operation.' },
)

export const TopicPartitionsSchema = t.Object(
  {
    partitionCount: t.Optional(t.String({ description: 'The number of partitions in the topic.' })),
  },
  { description: 'Response for GetTopicPartitions.' },
)

import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const CancelOperationRequestSchema = Type.Object(
  {},
  {
    ref: 'CancelOperationRequest',
    description: 'The request message for Operations.CancelOperation.',
  },
)

export type CancelOperationRequest = Static<typeof CancelOperationRequestSchema>

export const CapacitySchema = Type.Object(
  {
    publishMibPerSec: Type.Optional(
      Type.Integer({
        description: 'Publish throughput capacity per partition in MiB/s. Must be >= 4 and <= 16.',
      }),
    ),
    subscribeMibPerSec: Type.Optional(
      Type.Integer({
        description:
          'Subscribe throughput capacity per partition in MiB/s. Must be >= 4 and <= 32.',
      }),
    ),
  },
  { ref: 'Capacity', description: 'The throughput capacity configuration for each partition.' },
)

export type Capacity = Static<typeof CapacitySchema>

export const CursorSchema = Type.Object(
  {
    offset: Type.Optional(
      Type.String({
        description:
          'The offset of a message within a topic partition. Must be greater than or equal 0.',
      }),
    ),
  },
  {
    ref: 'Cursor',
    description: 'A cursor that describes the position of a message within a topic partition.',
  },
)

export type Cursor = Static<typeof CursorSchema>

export const CommitCursorRequestSchema = Type.Object(
  {
    cursor: Type.Optional(CursorSchema),
    partition: Type.Optional(
      Type.String({
        description:
          'The partition for which to update the cursor. Partitions are zero indexed, so `partition` must be in the range [0, topic.num_partitions).',
      }),
    ),
  },
  { ref: 'CommitCursorRequest', description: 'Request for CommitCursor.' },
)

export type CommitCursorRequest = Static<typeof CommitCursorRequestSchema>

export const CommitCursorResponseSchema = Type.Object(
  {},
  { ref: 'CommitCursorResponse', description: 'Response for CommitCursor.' },
)

export type CommitCursorResponse = Static<typeof CommitCursorResponseSchema>

export const ComputeHeadCursorRequestSchema = Type.Object(
  {
    partition: Type.Optional(
      Type.String({
        description: 'Required. The partition for which we should compute the head cursor.',
      }),
    ),
  },
  {
    ref: 'ComputeHeadCursorRequest',
    description: 'Compute the current head cursor for a partition.',
  },
)

export type ComputeHeadCursorRequest = Static<typeof ComputeHeadCursorRequestSchema>

export const ComputeHeadCursorResponseSchema = Type.Object(
  { headCursor: Type.Optional(CursorSchema) },
  {
    ref: 'ComputeHeadCursorResponse',
    description: 'Response containing the head cursor for the requested topic and partition.',
  },
)

export type ComputeHeadCursorResponse = Static<typeof ComputeHeadCursorResponseSchema>

export const ComputeMessageStatsRequestSchema = Type.Object(
  {
    endCursor: Type.Optional(CursorSchema),
    partition: Type.Optional(
      Type.String({
        description: 'Required. The partition for which we should compute message stats.',
      }),
    ),
    startCursor: Type.Optional(CursorSchema),
  },
  {
    ref: 'ComputeMessageStatsRequest',
    description: 'Compute statistics about a range of messages in a given topic and partition.',
  },
)

export type ComputeMessageStatsRequest = Static<typeof ComputeMessageStatsRequestSchema>

export const ComputeMessageStatsResponseSchema = Type.Object(
  {
    messageBytes: Type.Optional(
      Type.String({ description: 'The number of quota bytes accounted to these messages.' }),
    ),
    messageCount: Type.Optional(Type.String({ description: 'The count of messages.' })),
    minimumEventTime: Type.Optional(
      Type.String({
        description:
          'The minimum event timestamp across these messages. For the purposes of this computation, if a message does not have an event time, we use the publish time. The timestamp will be unset if there are no messages.',
      }),
    ),
    minimumPublishTime: Type.Optional(
      Type.String({
        description:
          'The minimum publish timestamp across these messages. Note that publish timestamps within a partition are not guaranteed to be non-decreasing. The timestamp will be unset if there are no messages.',
      }),
    ),
  },
  {
    ref: 'ComputeMessageStatsResponse',
    description: 'Response containing stats for messages in the requested topic and partition.',
  },
)

export type ComputeMessageStatsResponse = Static<typeof ComputeMessageStatsResponseSchema>

export const TimeTargetSchema = Type.Object(
  {
    eventTime: Type.Optional(
      Type.String({
        description:
          'Request the cursor of the first message with event time greater than or equal to `event_time`. If messages are missing an event time, the publish time is used as a fallback. As event times are user supplied, subsequent messages may have event times less than `event_time` and should be filtered by the client, if necessary.',
      }),
    ),
    publishTime: Type.Optional(
      Type.String({
        description:
          'Request the cursor of the first message with publish time greater than or equal to `publish_time`. All messages thereafter are guaranteed to have publish times >= `publish_time`.',
      }),
    ),
  },
  {
    ref: 'TimeTarget',
    description:
      'A target publish or event time. Can be used for seeking to or retrieving the corresponding cursor.',
  },
)

export type TimeTarget = Static<typeof TimeTargetSchema>

export const ComputeTimeCursorRequestSchema = Type.Object(
  {
    partition: Type.Optional(
      Type.String({
        description: 'Required. The partition for which we should compute the cursor.',
      }),
    ),
    target: Type.Optional(TimeTargetSchema),
  },
  {
    ref: 'ComputeTimeCursorRequest',
    description:
      'Compute the corresponding cursor for a publish or event time in a topic partition.',
  },
)

export type ComputeTimeCursorRequest = Static<typeof ComputeTimeCursorRequestSchema>

export const ComputeTimeCursorResponseSchema = Type.Object(
  { cursor: Type.Optional(CursorSchema) },
  {
    ref: 'ComputeTimeCursorResponse',
    description:
      'Response containing the cursor corresponding to a publish or event time in a topic partition.',
  },
)

export type ComputeTimeCursorResponse = Static<typeof ComputeTimeCursorResponseSchema>

export const DeliveryConfigSchema = Type.Object(
  {
    deliveryRequirement: Type.Optional(
      Type.Union(
        [
          Type.Literal('DELIVERY_REQUIREMENT_UNSPECIFIED'),
          Type.Literal('DELIVER_IMMEDIATELY'),
          Type.Literal('DELIVER_AFTER_STORED'),
        ],
        { description: 'The DeliveryRequirement for this subscription.' },
      ),
    ),
  },
  { ref: 'DeliveryConfig', description: "The settings for a subscription's message delivery." },
)

export type DeliveryConfig = Static<typeof DeliveryConfigSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const PubSubConfigSchema = Type.Object(
  {
    topic: Type.Optional(
      Type.String({
        description:
          'The name of the Pub/Sub topic. Structured like: projects/{project_number}/topics/{topic_id}. The topic may be changed.',
      }),
    ),
  },
  { ref: 'PubSubConfig', description: 'Configuration for exporting to a Pub/Sub topic.' },
)

export type PubSubConfig = Static<typeof PubSubConfigSchema>

export const ExportConfigSchema = Type.Object(
  {
    currentState: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('ACTIVE'),
          Type.Literal('PAUSED'),
          Type.Literal('PERMISSION_DENIED'),
          Type.Literal('NOT_FOUND'),
        ],
        {
          description:
            'Output only. The current state of the export, which may be different to the desired state due to errors. This field is output only.',
          readOnly: true,
        },
      ),
    ),
    deadLetterTopic: Type.Optional(
      Type.String({
        description:
          'Optional. The name of an optional Pub/Sub Lite topic to publish messages that can not be exported to the destination. For example, the message can not be published to the Pub/Sub service because it does not satisfy the constraints documented at https://cloud.google.com/pubsub/docs/publisher. Structured like: projects/{project_number}/locations/{location}/topics/{topic_id}. Must be within the same project and location as the subscription. The topic may be changed or removed.',
      }),
    ),
    desiredState: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('ACTIVE'),
          Type.Literal('PAUSED'),
          Type.Literal('PERMISSION_DENIED'),
          Type.Literal('NOT_FOUND'),
        ],
        {
          description:
            'The desired state of this export. Setting this to values other than `ACTIVE` and `PAUSED` will result in an error.',
        },
      ),
    ),
    pubsubConfig: Type.Optional(PubSubConfigSchema),
  },
  {
    ref: 'ExportConfig',
    description:
      'Configuration for a Pub/Sub Lite subscription that writes messages to a destination. User subscriber clients must not connect to this subscription.',
  },
)

export type ExportConfig = Static<typeof ExportConfigSchema>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(StatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const ListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'ListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type ListOperationsResponse = Static<typeof ListOperationsResponseSchema>

export const PartitionCursorSchema = Type.Object(
  {
    cursor: Type.Optional(CursorSchema),
    partition: Type.Optional(Type.String({ description: 'The partition this is for.' })),
  },
  { ref: 'PartitionCursor', description: 'A pair of a Cursor and the partition it is for.' },
)

export type PartitionCursor = Static<typeof PartitionCursorSchema>

export const ListPartitionCursorsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    partitionCursors: Type.Optional(
      Type.Array(PartitionCursorSchema, {
        description: 'The partition cursors from this request.',
      }),
    ),
  },
  { ref: 'ListPartitionCursorsResponse', description: 'Response for ListPartitionCursors' },
)

export type ListPartitionCursorsResponse = Static<typeof ListPartitionCursorsResponseSchema>

export const ListReservationTopicsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token that can be sent as `page_token` to retrieve the next page of results. If this field is omitted, there are no more results.',
      }),
    ),
    topics: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The names of topics attached to the reservation. The order of the topics is unspecified.',
      }),
    ),
  },
  { ref: 'ListReservationTopicsResponse', description: 'Response for ListReservationTopics.' },
)

export type ListReservationTopicsResponse = Static<typeof ListReservationTopicsResponseSchema>

export const ReservationSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The name of the reservation. Structured like: projects/{project_number}/locations/{location}/reservations/{reservation_id}',
      }),
    ),
    throughputCapacity: Type.Optional(
      Type.String({
        description:
          'The reserved throughput capacity. Every unit of throughput capacity is equivalent to 1 MiB/s of published messages or 2 MiB/s of subscribed messages. Any topics which are declared as using capacity from a Reservation will consume resources from this reservation instead of being charged individually.',
      }),
    ),
  },
  { ref: 'Reservation', description: 'Metadata about a reservation resource.' },
)

export type Reservation = Static<typeof ReservationSchema>

export const ListReservationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token that can be sent as `page_token` to retrieve the next page of results. If this field is omitted, there are no more results.',
      }),
    ),
    reservations: Type.Optional(
      Type.Array(ReservationSchema, {
        description:
          'The list of reservation in the requested parent. The order of the reservations is unspecified.',
      }),
    ),
  },
  { ref: 'ListReservationsResponse', description: 'Response for ListReservations.' },
)

export type ListReservationsResponse = Static<typeof ListReservationsResponseSchema>

export const SubscriptionSchema = Type.Object(
  {
    deliveryConfig: Type.Optional(DeliveryConfigSchema),
    exportConfig: Type.Optional(ExportConfigSchema),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the subscription. Structured like: projects/{project_number}/locations/{location}/subscriptions/{subscription_id}',
      }),
    ),
    topic: Type.Optional(
      Type.String({
        description:
          'The name of the topic this subscription is attached to. Structured like: projects/{project_number}/locations/{location}/topics/{topic_id}',
      }),
    ),
  },
  { ref: 'Subscription', description: 'Metadata about a subscription resource.' },
)

export type Subscription = Static<typeof SubscriptionSchema>

export const ListSubscriptionsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token that can be sent as `page_token` to retrieve the next page of results. If this field is omitted, there are no more results.',
      }),
    ),
    subscriptions: Type.Optional(
      Type.Array(SubscriptionSchema, {
        description:
          'The list of subscriptions in the requested parent. The order of the subscriptions is unspecified.',
      }),
    ),
  },
  { ref: 'ListSubscriptionsResponse', description: 'Response for ListSubscriptions.' },
)

export type ListSubscriptionsResponse = Static<typeof ListSubscriptionsResponseSchema>

export const ListTopicSubscriptionsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token that can be sent as `page_token` to retrieve the next page of results. If this field is omitted, there are no more results.',
      }),
    ),
    subscriptions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The names of subscriptions attached to the topic. The order of the subscriptions is unspecified.',
      }),
    ),
  },
  { ref: 'ListTopicSubscriptionsResponse', description: 'Response for ListTopicSubscriptions.' },
)

export type ListTopicSubscriptionsResponse = Static<typeof ListTopicSubscriptionsResponseSchema>

export const PartitionConfigSchema = Type.Object(
  {
    capacity: Type.Optional(CapacitySchema),
    count: Type.Optional(
      Type.String({
        description:
          'The number of partitions in the topic. Must be at least 1. Once a topic has been created the number of partitions can be increased but not decreased. Message ordering is not guaranteed across a topic resize. For more information see https://cloud.google.com/pubsub/lite/docs/topics#scaling_capacity',
      }),
    ),
    scale: Type.Optional(
      Type.Integer({
        description:
          'DEPRECATED: Use capacity instead which can express a superset of configurations. Every partition in the topic is allocated throughput equivalent to `scale` times the standard partition throughput (4 MiB/s). This is also reflected in the cost of this topic; a topic with `scale` of 2 and count of 10 is charged for 20 partitions. This value must be in the range [1,4].',
      }),
    ),
  },
  { ref: 'PartitionConfig', description: "The settings for a topic's partitions." },
)

export type PartitionConfig = Static<typeof PartitionConfigSchema>

export const ReservationConfigSchema = Type.Object(
  {
    throughputReservation: Type.Optional(
      Type.String({
        description:
          "The Reservation to use for this topic's throughput capacity. Structured like: projects/{project_number}/locations/{location}/reservations/{reservation_id}",
      }),
    ),
  },
  { ref: 'ReservationConfig', description: "The settings for this topic's Reservation usage." },
)

export type ReservationConfig = Static<typeof ReservationConfigSchema>

export const RetentionConfigSchema = Type.Object(
  {
    perPartitionBytes: Type.Optional(
      Type.String({
        description:
          "The provisioned storage, in bytes, per partition. If the number of bytes stored in any of the topic's partitions grows beyond this value, older messages will be dropped to make room for newer ones, regardless of the value of `period`.",
      }),
    ),
    period: Type.Optional(
      Type.String({
        description:
          'How long a published message is retained. If unset, messages will be retained as long as the bytes retained for each partition is below `per_partition_bytes`.',
      }),
    ),
  },
  { ref: 'RetentionConfig', description: "The settings for a topic's message retention." },
)

export type RetentionConfig = Static<typeof RetentionConfigSchema>

export const TopicSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The name of the topic. Structured like: projects/{project_number}/locations/{location}/topics/{topic_id}',
      }),
    ),
    partitionConfig: Type.Optional(PartitionConfigSchema),
    reservationConfig: Type.Optional(ReservationConfigSchema),
    retentionConfig: Type.Optional(RetentionConfigSchema),
  },
  { ref: 'Topic', description: 'Metadata about a topic resource.' },
)

export type Topic = Static<typeof TopicSchema>

export const ListTopicsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token that can be sent as `page_token` to retrieve the next page of results. If this field is omitted, there are no more results.',
      }),
    ),
    topics: Type.Optional(
      Type.Array(TopicSchema, {
        description:
          'The list of topic in the requested parent. The order of the topics is unspecified.',
      }),
    ),
  },
  { ref: 'ListTopicsResponse', description: 'Response for ListTopics.' },
)

export type ListTopicsResponse = Static<typeof ListTopicsResponseSchema>

export const OperationMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(Type.String({ description: 'The time the operation was created.' })),
    endTime: Type.Optional(
      Type.String({
        description:
          'The time the operation finished running. Not set if the operation has not completed.',
      }),
    ),
    target: Type.Optional(
      Type.String({
        description:
          'Resource path for the target of the operation. For example, targets of seeks are subscription resources, structured like: projects/{project_number}/locations/{location}/subscriptions/{subscription_id}',
      }),
    ),
    verb: Type.Optional(
      Type.String({ description: 'Name of the verb executed by the operation.' }),
    ),
  },
  { ref: 'OperationMetadata', description: 'Metadata for long running operations.' },
)

export type OperationMetadata = Static<typeof OperationMetadataSchema>

export const SeekSubscriptionRequestSchema = Type.Object(
  {
    namedTarget: Type.Optional(
      Type.Union(
        [Type.Literal('NAMED_TARGET_UNSPECIFIED'), Type.Literal('TAIL'), Type.Literal('HEAD')],
        { description: 'Seek to a named position with respect to the message backlog.' },
      ),
    ),
    timeTarget: Type.Optional(TimeTargetSchema),
  },
  { ref: 'SeekSubscriptionRequest', description: 'Request for SeekSubscription.' },
)

export type SeekSubscriptionRequest = Static<typeof SeekSubscriptionRequestSchema>

export const SeekSubscriptionResponseSchema = Type.Object(
  {},
  {
    ref: 'SeekSubscriptionResponse',
    description: 'Response for SeekSubscription long running operation.',
  },
)

export type SeekSubscriptionResponse = Static<typeof SeekSubscriptionResponseSchema>

export const TopicPartitionsSchema = Type.Object(
  {
    partitionCount: Type.Optional(
      Type.String({ description: 'The number of partitions in the topic.' }),
    ),
  },
  { ref: 'TopicPartitions', description: 'Response for GetTopicPartitions.' },
)

export type TopicPartitions = Static<typeof TopicPartitionsSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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

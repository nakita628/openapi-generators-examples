import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CancelOperationRequestSchema = type({}).describe(
  'The request message for Operations.CancelOperation.',
)

export type CancelOperationRequest = typeof CancelOperationRequestSchema.infer

export const CapacitySchema = type({
  'publishMibPerSec?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Publish throughput capacity per partition in MiB/s. Must be >= 4 and <= 16.'),
  'subscribeMibPerSec?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Subscribe throughput capacity per partition in MiB/s. Must be >= 4 and <= 32.'),
}).describe('The throughput capacity configuration for each partition.')

export type Capacity = typeof CapacitySchema.infer

export const CursorSchema = type({
  'offset?': type('string').describe(
    'The offset of a message within a topic partition. Must be greater than or equal 0.',
  ),
}).describe('A cursor that describes the position of a message within a topic partition.')

export type Cursor = typeof CursorSchema.infer

export const CommitCursorRequestSchema = type({
  'cursor?': CursorSchema.describe('The new value for the committed cursor.'),
  'partition?': type('string').describe(
    'The partition for which to update the cursor. Partitions are zero indexed, so `partition` must be in the range [0, topic.num_partitions).',
  ),
}).describe('Request for CommitCursor.')

export type CommitCursorRequest = typeof CommitCursorRequestSchema.infer

export const CommitCursorResponseSchema = type({}).describe('Response for CommitCursor.')

export type CommitCursorResponse = typeof CommitCursorResponseSchema.infer

export const ComputeHeadCursorRequestSchema = type({
  'partition?': type('string').describe(
    'Required. The partition for which we should compute the head cursor.',
  ),
}).describe('Compute the current head cursor for a partition.')

export type ComputeHeadCursorRequest = typeof ComputeHeadCursorRequestSchema.infer

export const ComputeHeadCursorResponseSchema = type({
  'headCursor?': CursorSchema.describe('The head cursor.'),
}).describe('Response containing the head cursor for the requested topic and partition.')

export type ComputeHeadCursorResponse = typeof ComputeHeadCursorResponseSchema.infer

export const ComputeMessageStatsRequestSchema = type({
  'endCursor?': CursorSchema.describe(
    'The exclusive end of the range. The range is empty if end_cursor <= start_cursor. Specifying a start_cursor before the first message and an end_cursor after the last message will retrieve all messages.',
  ),
  'partition?': type('string').describe(
    'Required. The partition for which we should compute message stats.',
  ),
  'startCursor?': CursorSchema.describe('The inclusive start of the range.'),
}).describe('Compute statistics about a range of messages in a given topic and partition.')

export type ComputeMessageStatsRequest = typeof ComputeMessageStatsRequestSchema.infer

export const ComputeMessageStatsResponseSchema = type({
  'messageBytes?': type('string').describe(
    'The number of quota bytes accounted to these messages.',
  ),
  'messageCount?': type('string').describe('The count of messages.'),
  'minimumEventTime?': type('string').describe(
    'The minimum event timestamp across these messages. For the purposes of this computation, if a message does not have an event time, we use the publish time. The timestamp will be unset if there are no messages.',
  ),
  'minimumPublishTime?': type('string').describe(
    'The minimum publish timestamp across these messages. Note that publish timestamps within a partition are not guaranteed to be non-decreasing. The timestamp will be unset if there are no messages.',
  ),
}).describe('Response containing stats for messages in the requested topic and partition.')

export type ComputeMessageStatsResponse = typeof ComputeMessageStatsResponseSchema.infer

export const TimeTargetSchema = type({
  'eventTime?': type('string').describe(
    'Request the cursor of the first message with event time greater than or equal to `event_time`. If messages are missing an event time, the publish time is used as a fallback. As event times are user supplied, subsequent messages may have event times less than `event_time` and should be filtered by the client, if necessary.',
  ),
  'publishTime?': type('string').describe(
    'Request the cursor of the first message with publish time greater than or equal to `publish_time`. All messages thereafter are guaranteed to have publish times >= `publish_time`.',
  ),
}).describe(
  'A target publish or event time. Can be used for seeking to or retrieving the corresponding cursor.',
)

export type TimeTarget = typeof TimeTargetSchema.infer

export const ComputeTimeCursorRequestSchema = type({
  'partition?': type('string').describe(
    'Required. The partition for which we should compute the cursor.',
  ),
  'target?': TimeTargetSchema.describe(
    'Required. The target publish or event time. Specifying a future time will return an unset cursor.',
  ),
}).describe('Compute the corresponding cursor for a publish or event time in a topic partition.')

export type ComputeTimeCursorRequest = typeof ComputeTimeCursorRequestSchema.infer

export const ComputeTimeCursorResponseSchema = type({
  'cursor?': CursorSchema.describe(
    'If present, the cursor references the first message with time greater than or equal to the specified target time. If such a message cannot be found, the cursor will be unset (i.e. `cursor` is not present).',
  ),
}).describe(
  'Response containing the cursor corresponding to a publish or event time in a topic partition.',
)

export type ComputeTimeCursorResponse = typeof ComputeTimeCursorResponseSchema.infer

export const DeliveryConfigSchema = type({
  'deliveryRequirement?': type(
    "'DELIVERY_REQUIREMENT_UNSPECIFIED' | 'DELIVER_IMMEDIATELY' | 'DELIVER_AFTER_STORED'",
  ).describe('The DeliveryRequirement for this subscription.'),
}).describe("The settings for a subscription's message delivery.")

export type DeliveryConfig = typeof DeliveryConfigSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const PubSubConfigSchema = type({
  'topic?': type('string').describe(
    'The name of the Pub/Sub topic. Structured like: projects/{project_number}/topics/{topic_id}. The topic may be changed.',
  ),
}).describe('Configuration for exporting to a Pub/Sub topic.')

export type PubSubConfig = typeof PubSubConfigSchema.infer

export const ExportConfigSchema = type({
  'currentState?': type(
    "'STATE_UNSPECIFIED' | 'ACTIVE' | 'PAUSED' | 'PERMISSION_DENIED' | 'NOT_FOUND'",
  ).describe(
    'Output only. The current state of the export, which may be different to the desired state due to errors. This field is output only.',
  ),
  'deadLetterTopic?': type('string').describe(
    'Optional. The name of an optional Pub/Sub Lite topic to publish messages that can not be exported to the destination. For example, the message can not be published to the Pub/Sub service because it does not satisfy the constraints documented at https://cloud.google.com/pubsub/docs/publisher. Structured like: projects/{project_number}/locations/{location}/topics/{topic_id}. Must be within the same project and location as the subscription. The topic may be changed or removed.',
  ),
  'desiredState?': type(
    "'STATE_UNSPECIFIED' | 'ACTIVE' | 'PAUSED' | 'PERMISSION_DENIED' | 'NOT_FOUND'",
  ).describe(
    'The desired state of this export. Setting this to values other than `ACTIVE` and `PAUSED` will result in an error.',
  ),
  'pubsubConfig?': PubSubConfigSchema.describe(
    'Messages are automatically written from the Pub/Sub Lite topic associated with this subscription to a Pub/Sub topic.',
  ),
}).describe(
  'Configuration for a Pub/Sub Lite subscription that writes messages to a destination. User subscriber clients must not connect to this subscription.',
)

export type ExportConfig = typeof ExportConfigSchema.infer

export const StatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type Status = typeof StatusSchema.infer

export const OperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': StatusSchema.describe(
    'The error result of the operation in case of failure or cancellation.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
  ),
  'name?': type('string').describe(
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
  ),
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type Operation = typeof OperationSchema.infer

export const ListOperationsResponseSchema = type({
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
  'operations?': type(OperationSchema)
    .array()
    .describe('A list of operations that matches the specified filter in the request.'),
}).describe('The response message for Operations.ListOperations.')

export type ListOperationsResponse = typeof ListOperationsResponseSchema.infer

export const PartitionCursorSchema = type({
  'cursor?': CursorSchema.describe('The value of the cursor.'),
  'partition?': type('string').describe('The partition this is for.'),
}).describe('A pair of a Cursor and the partition it is for.')

export type PartitionCursor = typeof PartitionCursorSchema.infer

export const ListPartitionCursorsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'partitionCursors?': type(PartitionCursorSchema)
    .array()
    .describe('The partition cursors from this request.'),
}).describe('Response for ListPartitionCursors')

export type ListPartitionCursorsResponse = typeof ListPartitionCursorsResponseSchema.infer

export const ListReservationTopicsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token that can be sent as `page_token` to retrieve the next page of results. If this field is omitted, there are no more results.',
  ),
  'topics?': type('string[]').describe(
    'The names of topics attached to the reservation. The order of the topics is unspecified.',
  ),
}).describe('Response for ListReservationTopics.')

export type ListReservationTopicsResponse = typeof ListReservationTopicsResponseSchema.infer

export const ReservationSchema = type({
  'name?': type('string').describe(
    'The name of the reservation. Structured like: projects/{project_number}/locations/{location}/reservations/{reservation_id}',
  ),
  'throughputCapacity?': type('string').describe(
    'The reserved throughput capacity. Every unit of throughput capacity is equivalent to 1 MiB/s of published messages or 2 MiB/s of subscribed messages. Any topics which are declared as using capacity from a Reservation will consume resources from this reservation instead of being charged individually.',
  ),
}).describe('Metadata about a reservation resource.')

export type Reservation = typeof ReservationSchema.infer

export const ListReservationsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token that can be sent as `page_token` to retrieve the next page of results. If this field is omitted, there are no more results.',
  ),
  'reservations?': type(ReservationSchema)
    .array()
    .describe(
      'The list of reservation in the requested parent. The order of the reservations is unspecified.',
    ),
}).describe('Response for ListReservations.')

export type ListReservationsResponse = typeof ListReservationsResponseSchema.infer

export const SubscriptionSchema = type({
  'deliveryConfig?': DeliveryConfigSchema.describe(
    "The settings for this subscription's message delivery.",
  ),
  'exportConfig?': ExportConfigSchema.describe(
    'If present, messages are automatically written from the Pub/Sub Lite topic associated with this subscription to a destination.',
  ),
  'name?': type('string').describe(
    'The name of the subscription. Structured like: projects/{project_number}/locations/{location}/subscriptions/{subscription_id}',
  ),
  'topic?': type('string').describe(
    'The name of the topic this subscription is attached to. Structured like: projects/{project_number}/locations/{location}/topics/{topic_id}',
  ),
}).describe('Metadata about a subscription resource.')

export type Subscription = typeof SubscriptionSchema.infer

export const ListSubscriptionsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token that can be sent as `page_token` to retrieve the next page of results. If this field is omitted, there are no more results.',
  ),
  'subscriptions?': type(SubscriptionSchema)
    .array()
    .describe(
      'The list of subscriptions in the requested parent. The order of the subscriptions is unspecified.',
    ),
}).describe('Response for ListSubscriptions.')

export type ListSubscriptionsResponse = typeof ListSubscriptionsResponseSchema.infer

export const ListTopicSubscriptionsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token that can be sent as `page_token` to retrieve the next page of results. If this field is omitted, there are no more results.',
  ),
  'subscriptions?': type('string[]').describe(
    'The names of subscriptions attached to the topic. The order of the subscriptions is unspecified.',
  ),
}).describe('Response for ListTopicSubscriptions.')

export type ListTopicSubscriptionsResponse = typeof ListTopicSubscriptionsResponseSchema.infer

export const PartitionConfigSchema = type({
  'capacity?': CapacitySchema.describe('The capacity configuration.'),
  'count?': type('string').describe(
    'The number of partitions in the topic. Must be at least 1. Once a topic has been created the number of partitions can be increased but not decreased. Message ordering is not guaranteed across a topic resize. For more information see https://cloud.google.com/pubsub/lite/docs/topics#scaling_capacity',
  ),
  'scale?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'DEPRECATED: Use capacity instead which can express a superset of configurations. Every partition in the topic is allocated throughput equivalent to `scale` times the standard partition throughput (4 MiB/s). This is also reflected in the cost of this topic; a topic with `scale` of 2 and count of 10 is charged for 20 partitions. This value must be in the range [1,4].',
  ),
}).describe("The settings for a topic's partitions.")

export type PartitionConfig = typeof PartitionConfigSchema.infer

export const ReservationConfigSchema = type({
  'throughputReservation?': type('string').describe(
    "The Reservation to use for this topic's throughput capacity. Structured like: projects/{project_number}/locations/{location}/reservations/{reservation_id}",
  ),
}).describe("The settings for this topic's Reservation usage.")

export type ReservationConfig = typeof ReservationConfigSchema.infer

export const RetentionConfigSchema = type({
  'perPartitionBytes?': type('string').describe(
    "The provisioned storage, in bytes, per partition. If the number of bytes stored in any of the topic's partitions grows beyond this value, older messages will be dropped to make room for newer ones, regardless of the value of `period`.",
  ),
  'period?': type('string').describe(
    'How long a published message is retained. If unset, messages will be retained as long as the bytes retained for each partition is below `per_partition_bytes`.',
  ),
}).describe("The settings for a topic's message retention.")

export type RetentionConfig = typeof RetentionConfigSchema.infer

export const TopicSchema = type({
  'name?': type('string').describe(
    'The name of the topic. Structured like: projects/{project_number}/locations/{location}/topics/{topic_id}',
  ),
  'partitionConfig?': PartitionConfigSchema.describe("The settings for this topic's partitions."),
  'reservationConfig?': ReservationConfigSchema.describe(
    "The settings for this topic's Reservation usage.",
  ),
  'retentionConfig?': RetentionConfigSchema.describe(
    "The settings for this topic's message retention.",
  ),
}).describe('Metadata about a topic resource.')

export type Topic = typeof TopicSchema.infer

export const ListTopicsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token that can be sent as `page_token` to retrieve the next page of results. If this field is omitted, there are no more results.',
  ),
  'topics?': type(TopicSchema)
    .array()
    .describe('The list of topic in the requested parent. The order of the topics is unspecified.'),
}).describe('Response for ListTopics.')

export type ListTopicsResponse = typeof ListTopicsResponseSchema.infer

export const OperationMetadataSchema = type({
  'createTime?': type('string').describe('The time the operation was created.'),
  'endTime?': type('string').describe(
    'The time the operation finished running. Not set if the operation has not completed.',
  ),
  'target?': type('string').describe(
    'Resource path for the target of the operation. For example, targets of seeks are subscription resources, structured like: projects/{project_number}/locations/{location}/subscriptions/{subscription_id}',
  ),
  'verb?': type('string').describe('Name of the verb executed by the operation.'),
}).describe('Metadata for long running operations.')

export type OperationMetadata = typeof OperationMetadataSchema.infer

export const SeekSubscriptionRequestSchema = type({
  'namedTarget?': type("'NAMED_TARGET_UNSPECIFIED' | 'TAIL' | 'HEAD'").describe(
    'Seek to a named position with respect to the message backlog.',
  ),
  'timeTarget?': TimeTargetSchema.describe(
    'Seek to the first message whose publish or event time is greater than or equal to the specified query time. If no such message can be located, will seek to the end of the message backlog.',
  ),
}).describe('Request for SeekSubscription.')

export type SeekSubscriptionRequest = typeof SeekSubscriptionRequestSchema.infer

export const SeekSubscriptionResponseSchema = type({}).describe(
  'Response for SeekSubscription long running operation.',
)

export type SeekSubscriptionResponse = typeof SeekSubscriptionResponseSchema.infer

export const TopicPartitionsSchema = type({
  'partitionCount?': type('string').describe('The number of partitions in the topic.'),
}).describe('Response for GetTopicPartitions.')

export type TopicPartitions = typeof TopicPartitionsSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': TopicSchema['~standard'] },
})

export const deleteV1AdminNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV1AdminNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': TopicSchema['~standard'] },
  response: { '~standard': TopicSchema['~standard'] },
})

export const getV1AdminNameOperationsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListOperationsResponseSchema['~standard'] },
})

export const getV1AdminNamePartitionsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': TopicPartitionsSchema['~standard'] },
})

export const getV1AdminNameSubscriptionsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTopicSubscriptionsResponseSchema['~standard'] },
})

export const getV1AdminNameTopicsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListReservationTopicsResponseSchema['~standard'] },
})

export const postV1AdminNameCancelHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CancelOperationRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV1AdminNameSeekHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SeekSubscriptionRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1AdminParentReservationsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListReservationsResponseSchema['~standard'] },
})

export const postV1AdminParentReservationsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'reservationId?': 'string',
    })['~standard'],
  },
  json: { '~standard': ReservationSchema['~standard'] },
  response: { '~standard': ReservationSchema['~standard'] },
})

export const getV1AdminParentSubscriptionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListSubscriptionsResponseSchema['~standard'] },
})

export const postV1AdminParentSubscriptionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'skipBacklog?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'subscriptionId?': 'string',
    })['~standard'],
  },
  json: { '~standard': SubscriptionSchema['~standard'] },
  response: { '~standard': SubscriptionSchema['~standard'] },
})

export const getV1AdminParentTopicsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTopicsResponseSchema['~standard'] },
})

export const postV1AdminParentTopicsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'topicId?': 'string',
    })['~standard'],
  },
  json: { '~standard': TopicSchema['~standard'] },
  response: { '~standard': TopicSchema['~standard'] },
})

export const getV1CursorParentCursorsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListPartitionCursorsResponseSchema['~standard'] },
})

export const postV1CursorSubscriptionCommitCursorHandler = defineHandler({
  param: { '~standard': type({ subscription: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CommitCursorRequestSchema['~standard'] },
  response: { '~standard': CommitCursorResponseSchema['~standard'] },
})

export const postV1TopicStatsTopicComputeHeadCursorHandler = defineHandler({
  param: { '~standard': type({ topic: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ComputeHeadCursorRequestSchema['~standard'] },
  response: { '~standard': ComputeHeadCursorResponseSchema['~standard'] },
})

export const postV1TopicStatsTopicComputeMessageStatsHandler = defineHandler({
  param: { '~standard': type({ topic: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ComputeMessageStatsRequestSchema['~standard'] },
  response: { '~standard': ComputeMessageStatsResponseSchema['~standard'] },
})

export const postV1TopicStatsTopicComputeTimeCursorHandler = defineHandler({
  param: { '~standard': type({ topic: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ComputeTimeCursorRequestSchema['~standard'] },
  response: { '~standard': ComputeTimeCursorResponseSchema['~standard'] },
})

import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const CancelOperationRequestSchema = Schema.Struct({})
  .annotate({ description: 'The request message for Operations.CancelOperation.' })
  .annotate({ identifier: 'CancelOperationRequest' })

export type CancelOperationRequest = Schema.Schema.Type<typeof CancelOperationRequestSchema>

export const CapacitySchema = Schema.Struct({
  publishMibPerSec: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Publish throughput capacity per partition in MiB/s. Must be >= 4 and <= 16.',
    }),
  ),
  subscribeMibPerSec: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Subscribe throughput capacity per partition in MiB/s. Must be >= 4 and <= 32.',
    }),
  ),
})
  .annotate({ description: 'The throughput capacity configuration for each partition.' })
  .annotate({ identifier: 'Capacity' })

export type Capacity = Schema.Schema.Type<typeof CapacitySchema>

export const CursorSchema = Schema.Struct({
  offset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The offset of a message within a topic partition. Must be greater than or equal 0.',
    }),
  ),
})
  .annotate({
    description: 'A cursor that describes the position of a message within a topic partition.',
  })
  .annotate({ identifier: 'Cursor' })

export type Cursor = Schema.Schema.Type<typeof CursorSchema>

export const CommitCursorRequestSchema = Schema.Struct({
  cursor: Schema.optionalKey(
    CursorSchema.annotate({ description: 'The new value for the committed cursor.' }),
  ),
  partition: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The partition for which to update the cursor. Partitions are zero indexed, so `partition` must be in the range [0, topic.num_partitions).',
    }),
  ),
})
  .annotate({ description: 'Request for CommitCursor.' })
  .annotate({ identifier: 'CommitCursorRequest' })

export type CommitCursorRequest = Schema.Schema.Type<typeof CommitCursorRequestSchema>

export const CommitCursorResponseSchema = Schema.Struct({})
  .annotate({ description: 'Response for CommitCursor.' })
  .annotate({ identifier: 'CommitCursorResponse' })

export type CommitCursorResponse = Schema.Schema.Type<typeof CommitCursorResponseSchema>

export const ComputeHeadCursorRequestSchema = Schema.Struct({
  partition: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The partition for which we should compute the head cursor.',
    }),
  ),
})
  .annotate({ description: 'Compute the current head cursor for a partition.' })
  .annotate({ identifier: 'ComputeHeadCursorRequest' })

export type ComputeHeadCursorRequest = Schema.Schema.Type<typeof ComputeHeadCursorRequestSchema>

export const ComputeHeadCursorResponseSchema = Schema.Struct({
  headCursor: Schema.optionalKey(CursorSchema.annotate({ description: 'The head cursor.' })),
})
  .annotate({
    description: 'Response containing the head cursor for the requested topic and partition.',
  })
  .annotate({ identifier: 'ComputeHeadCursorResponse' })

export type ComputeHeadCursorResponse = Schema.Schema.Type<typeof ComputeHeadCursorResponseSchema>

export const ComputeMessageStatsRequestSchema = Schema.Struct({
  endCursor: Schema.optionalKey(
    CursorSchema.annotate({
      description:
        'The exclusive end of the range. The range is empty if end_cursor <= start_cursor. Specifying a start_cursor before the first message and an end_cursor after the last message will retrieve all messages.',
    }),
  ),
  partition: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The partition for which we should compute message stats.',
    }),
  ),
  startCursor: Schema.optionalKey(
    CursorSchema.annotate({ description: 'The inclusive start of the range.' }),
  ),
})
  .annotate({
    description: 'Compute statistics about a range of messages in a given topic and partition.',
  })
  .annotate({ identifier: 'ComputeMessageStatsRequest' })

export type ComputeMessageStatsRequest = Schema.Schema.Type<typeof ComputeMessageStatsRequestSchema>

export const ComputeMessageStatsResponseSchema = Schema.Struct({
  messageBytes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of quota bytes accounted to these messages.',
    }),
  ),
  messageCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'The count of messages.' }),
  ),
  minimumEventTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The minimum event timestamp across these messages. For the purposes of this computation, if a message does not have an event time, we use the publish time. The timestamp will be unset if there are no messages.',
    }),
  ),
  minimumPublishTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The minimum publish timestamp across these messages. Note that publish timestamps within a partition are not guaranteed to be non-decreasing. The timestamp will be unset if there are no messages.',
    }),
  ),
})
  .annotate({
    description: 'Response containing stats for messages in the requested topic and partition.',
  })
  .annotate({ identifier: 'ComputeMessageStatsResponse' })

export type ComputeMessageStatsResponse = Schema.Schema.Type<
  typeof ComputeMessageStatsResponseSchema
>

export const TimeTargetSchema = Schema.Struct({
  eventTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Request the cursor of the first message with event time greater than or equal to `event_time`. If messages are missing an event time, the publish time is used as a fallback. As event times are user supplied, subsequent messages may have event times less than `event_time` and should be filtered by the client, if necessary.',
    }),
  ),
  publishTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Request the cursor of the first message with publish time greater than or equal to `publish_time`. All messages thereafter are guaranteed to have publish times >= `publish_time`.',
    }),
  ),
})
  .annotate({
    description:
      'A target publish or event time. Can be used for seeking to or retrieving the corresponding cursor.',
  })
  .annotate({ identifier: 'TimeTarget' })

export type TimeTarget = Schema.Schema.Type<typeof TimeTargetSchema>

export const ComputeTimeCursorRequestSchema = Schema.Struct({
  partition: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The partition for which we should compute the cursor.',
    }),
  ),
  target: Schema.optionalKey(
    TimeTargetSchema.annotate({
      description:
        'Required. The target publish or event time. Specifying a future time will return an unset cursor.',
    }),
  ),
})
  .annotate({
    description:
      'Compute the corresponding cursor for a publish or event time in a topic partition.',
  })
  .annotate({ identifier: 'ComputeTimeCursorRequest' })

export type ComputeTimeCursorRequest = Schema.Schema.Type<typeof ComputeTimeCursorRequestSchema>

export const ComputeTimeCursorResponseSchema = Schema.Struct({
  cursor: Schema.optionalKey(
    CursorSchema.annotate({
      description:
        'If present, the cursor references the first message with time greater than or equal to the specified target time. If such a message cannot be found, the cursor will be unset (i.e. `cursor` is not present).',
    }),
  ),
})
  .annotate({
    description:
      'Response containing the cursor corresponding to a publish or event time in a topic partition.',
  })
  .annotate({ identifier: 'ComputeTimeCursorResponse' })

export type ComputeTimeCursorResponse = Schema.Schema.Type<typeof ComputeTimeCursorResponseSchema>

export const DeliveryConfigSchema = Schema.Struct({
  deliveryRequirement: Schema.optionalKey(
    Schema.Literals([
      'DELIVERY_REQUIREMENT_UNSPECIFIED',
      'DELIVER_IMMEDIATELY',
      'DELIVER_AFTER_STORED',
    ]).annotate({ description: 'The DeliveryRequirement for this subscription.' }),
  ),
})
  .annotate({ description: "The settings for a subscription's message delivery." })
  .annotate({ identifier: 'DeliveryConfig' })

export type DeliveryConfig = Schema.Schema.Type<typeof DeliveryConfigSchema>

export const EmptySchema = Schema.Struct({})
  .annotate({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })
  .annotate({ identifier: 'Empty' })

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const PubSubConfigSchema = Schema.Struct({
  topic: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the Pub/Sub topic. Structured like: projects/{project_number}/topics/{topic_id}. The topic may be changed.',
    }),
  ),
})
  .annotate({ description: 'Configuration for exporting to a Pub/Sub topic.' })
  .annotate({ identifier: 'PubSubConfig' })

export type PubSubConfig = Schema.Schema.Type<typeof PubSubConfigSchema>

export const ExportConfigSchema = Schema.Struct({
  currentState: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'ACTIVE',
      'PAUSED',
      'PERMISSION_DENIED',
      'NOT_FOUND',
    ]).annotate({
      description:
        'Output only. The current state of the export, which may be different to the desired state due to errors. This field is output only.',
      readOnly: true,
    }),
  ),
  deadLetterTopic: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The name of an optional Pub/Sub Lite topic to publish messages that can not be exported to the destination. For example, the message can not be published to the Pub/Sub service because it does not satisfy the constraints documented at https://cloud.google.com/pubsub/docs/publisher. Structured like: projects/{project_number}/locations/{location}/topics/{topic_id}. Must be within the same project and location as the subscription. The topic may be changed or removed.',
    }),
  ),
  desiredState: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'ACTIVE',
      'PAUSED',
      'PERMISSION_DENIED',
      'NOT_FOUND',
    ]).annotate({
      description:
        'The desired state of this export. Setting this to values other than `ACTIVE` and `PAUSED` will result in an error.',
    }),
  ),
  pubsubConfig: Schema.optionalKey(
    PubSubConfigSchema.annotate({
      description:
        'Messages are automatically written from the Pub/Sub Lite topic associated with this subscription to a Pub/Sub topic.',
    }),
  ),
})
  .annotate({
    description:
      'Configuration for a Pub/Sub Lite subscription that writes messages to a destination. User subscriber clients must not connect to this subscription.',
  })
  .annotate({ identifier: 'ExportConfig' })

export type ExportConfig = Schema.Schema.Type<typeof ExportConfigSchema>

export const StatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
})
  .annotate({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })
  .annotate({ identifier: 'Status' })

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const OperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
    }),
  ),
})
  .annotate({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })
  .annotate({ identifier: 'Operation' })

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const ListOperationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(OperationSchema).annotate({
      description: 'A list of operations that matches the specified filter in the request.',
    }),
  ),
})
  .annotate({ description: 'The response message for Operations.ListOperations.' })
  .annotate({ identifier: 'ListOperationsResponse' })

export type ListOperationsResponse = Schema.Schema.Type<typeof ListOperationsResponseSchema>

export const PartitionCursorSchema = Schema.Struct({
  cursor: Schema.optionalKey(CursorSchema.annotate({ description: 'The value of the cursor.' })),
  partition: Schema.optionalKey(
    Schema.String.annotate({ description: 'The partition this is for.' }),
  ),
})
  .annotate({ description: 'A pair of a Cursor and the partition it is for.' })
  .annotate({ identifier: 'PartitionCursor' })

export type PartitionCursor = Schema.Schema.Type<typeof PartitionCursorSchema>

export const ListPartitionCursorsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  partitionCursors: Schema.optionalKey(
    Schema.Array(PartitionCursorSchema).annotate({
      description: 'The partition cursors from this request.',
    }),
  ),
})
  .annotate({ description: 'Response for ListPartitionCursors' })
  .annotate({ identifier: 'ListPartitionCursorsResponse' })

export type ListPartitionCursorsResponse = Schema.Schema.Type<
  typeof ListPartitionCursorsResponseSchema
>

export const ListReservationTopicsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token that can be sent as `page_token` to retrieve the next page of results. If this field is omitted, there are no more results.',
    }),
  ),
  topics: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The names of topics attached to the reservation. The order of the topics is unspecified.',
    }),
  ),
})
  .annotate({ description: 'Response for ListReservationTopics.' })
  .annotate({ identifier: 'ListReservationTopicsResponse' })

export type ListReservationTopicsResponse = Schema.Schema.Type<
  typeof ListReservationTopicsResponseSchema
>

export const ReservationSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the reservation. Structured like: projects/{project_number}/locations/{location}/reservations/{reservation_id}',
    }),
  ),
  throughputCapacity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reserved throughput capacity. Every unit of throughput capacity is equivalent to 1 MiB/s of published messages or 2 MiB/s of subscribed messages. Any topics which are declared as using capacity from a Reservation will consume resources from this reservation instead of being charged individually.',
    }),
  ),
})
  .annotate({ description: 'Metadata about a reservation resource.' })
  .annotate({ identifier: 'Reservation' })

export type Reservation = Schema.Schema.Type<typeof ReservationSchema>

export const ListReservationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token that can be sent as `page_token` to retrieve the next page of results. If this field is omitted, there are no more results.',
    }),
  ),
  reservations: Schema.optionalKey(
    Schema.Array(ReservationSchema).annotate({
      description:
        'The list of reservation in the requested parent. The order of the reservations is unspecified.',
    }),
  ),
})
  .annotate({ description: 'Response for ListReservations.' })
  .annotate({ identifier: 'ListReservationsResponse' })

export type ListReservationsResponse = Schema.Schema.Type<typeof ListReservationsResponseSchema>

export const SubscriptionSchema = Schema.Struct({
  deliveryConfig: Schema.optionalKey(
    DeliveryConfigSchema.annotate({
      description: "The settings for this subscription's message delivery.",
    }),
  ),
  exportConfig: Schema.optionalKey(
    ExportConfigSchema.annotate({
      description:
        'If present, messages are automatically written from the Pub/Sub Lite topic associated with this subscription to a destination.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the subscription. Structured like: projects/{project_number}/locations/{location}/subscriptions/{subscription_id}',
    }),
  ),
  topic: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the topic this subscription is attached to. Structured like: projects/{project_number}/locations/{location}/topics/{topic_id}',
    }),
  ),
})
  .annotate({ description: 'Metadata about a subscription resource.' })
  .annotate({ identifier: 'Subscription' })

export type Subscription = Schema.Schema.Type<typeof SubscriptionSchema>

export const ListSubscriptionsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token that can be sent as `page_token` to retrieve the next page of results. If this field is omitted, there are no more results.',
    }),
  ),
  subscriptions: Schema.optionalKey(
    Schema.Array(SubscriptionSchema).annotate({
      description:
        'The list of subscriptions in the requested parent. The order of the subscriptions is unspecified.',
    }),
  ),
})
  .annotate({ description: 'Response for ListSubscriptions.' })
  .annotate({ identifier: 'ListSubscriptionsResponse' })

export type ListSubscriptionsResponse = Schema.Schema.Type<typeof ListSubscriptionsResponseSchema>

export const ListTopicSubscriptionsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token that can be sent as `page_token` to retrieve the next page of results. If this field is omitted, there are no more results.',
    }),
  ),
  subscriptions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The names of subscriptions attached to the topic. The order of the subscriptions is unspecified.',
    }),
  ),
})
  .annotate({ description: 'Response for ListTopicSubscriptions.' })
  .annotate({ identifier: 'ListTopicSubscriptionsResponse' })

export type ListTopicSubscriptionsResponse = Schema.Schema.Type<
  typeof ListTopicSubscriptionsResponseSchema
>

export const PartitionConfigSchema = Schema.Struct({
  capacity: Schema.optionalKey(
    CapacitySchema.annotate({ description: 'The capacity configuration.' }),
  ),
  count: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of partitions in the topic. Must be at least 1. Once a topic has been created the number of partitions can be increased but not decreased. Message ordering is not guaranteed across a topic resize. For more information see https://cloud.google.com/pubsub/lite/docs/topics#scaling_capacity',
    }),
  ),
  scale: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'DEPRECATED: Use capacity instead which can express a superset of configurations. Every partition in the topic is allocated throughput equivalent to `scale` times the standard partition throughput (4 MiB/s). This is also reflected in the cost of this topic; a topic with `scale` of 2 and count of 10 is charged for 20 partitions. This value must be in the range [1,4].',
    }),
  ),
})
  .annotate({ description: "The settings for a topic's partitions." })
  .annotate({ identifier: 'PartitionConfig' })

export type PartitionConfig = Schema.Schema.Type<typeof PartitionConfigSchema>

export const ReservationConfigSchema = Schema.Struct({
  throughputReservation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Reservation to use for this topic's throughput capacity. Structured like: projects/{project_number}/locations/{location}/reservations/{reservation_id}",
    }),
  ),
})
  .annotate({ description: "The settings for this topic's Reservation usage." })
  .annotate({ identifier: 'ReservationConfig' })

export type ReservationConfig = Schema.Schema.Type<typeof ReservationConfigSchema>

export const RetentionConfigSchema = Schema.Struct({
  perPartitionBytes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The provisioned storage, in bytes, per partition. If the number of bytes stored in any of the topic's partitions grows beyond this value, older messages will be dropped to make room for newer ones, regardless of the value of `period`.",
    }),
  ),
  period: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'How long a published message is retained. If unset, messages will be retained as long as the bytes retained for each partition is below `per_partition_bytes`.',
    }),
  ),
})
  .annotate({ description: "The settings for a topic's message retention." })
  .annotate({ identifier: 'RetentionConfig' })

export type RetentionConfig = Schema.Schema.Type<typeof RetentionConfigSchema>

export const TopicSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the topic. Structured like: projects/{project_number}/locations/{location}/topics/{topic_id}',
    }),
  ),
  partitionConfig: Schema.optionalKey(
    PartitionConfigSchema.annotate({ description: "The settings for this topic's partitions." }),
  ),
  reservationConfig: Schema.optionalKey(
    ReservationConfigSchema.annotate({
      description: "The settings for this topic's Reservation usage.",
    }),
  ),
  retentionConfig: Schema.optionalKey(
    RetentionConfigSchema.annotate({
      description: "The settings for this topic's message retention.",
    }),
  ),
})
  .annotate({ description: 'Metadata about a topic resource.' })
  .annotate({ identifier: 'Topic' })

export type Topic = Schema.Schema.Type<typeof TopicSchema>

export const ListTopicsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token that can be sent as `page_token` to retrieve the next page of results. If this field is omitted, there are no more results.',
    }),
  ),
  topics: Schema.optionalKey(
    Schema.Array(TopicSchema).annotate({
      description:
        'The list of topic in the requested parent. The order of the topics is unspecified.',
    }),
  ),
})
  .annotate({ description: 'Response for ListTopics.' })
  .annotate({ identifier: 'ListTopicsResponse' })

export type ListTopicsResponse = Schema.Schema.Type<typeof ListTopicsResponseSchema>

export const OperationMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time the operation was created.' }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time the operation finished running. Not set if the operation has not completed.',
    }),
  ),
  target: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource path for the target of the operation. For example, targets of seeks are subscription resources, structured like: projects/{project_number}/locations/{location}/subscriptions/{subscription_id}',
    }),
  ),
  verb: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the verb executed by the operation.' }),
  ),
})
  .annotate({ description: 'Metadata for long running operations.' })
  .annotate({ identifier: 'OperationMetadata' })

export type OperationMetadata = Schema.Schema.Type<typeof OperationMetadataSchema>

export const SeekSubscriptionRequestSchema = Schema.Struct({
  namedTarget: Schema.optionalKey(
    Schema.Literals(['NAMED_TARGET_UNSPECIFIED', 'TAIL', 'HEAD']).annotate({
      description: 'Seek to a named position with respect to the message backlog.',
    }),
  ),
  timeTarget: Schema.optionalKey(
    TimeTargetSchema.annotate({
      description:
        'Seek to the first message whose publish or event time is greater than or equal to the specified query time. If no such message can be located, will seek to the end of the message backlog.',
    }),
  ),
})
  .annotate({ description: 'Request for SeekSubscription.' })
  .annotate({ identifier: 'SeekSubscriptionRequest' })

export type SeekSubscriptionRequest = Schema.Schema.Type<typeof SeekSubscriptionRequestSchema>

export const SeekSubscriptionResponseSchema = Schema.Struct({})
  .annotate({ description: 'Response for SeekSubscription long running operation.' })
  .annotate({ identifier: 'SeekSubscriptionResponse' })

export type SeekSubscriptionResponse = Schema.Schema.Type<typeof SeekSubscriptionResponseSchema>

export const TopicPartitionsSchema = Schema.Struct({
  partitionCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'The number of partitions in the topic.' }),
  ),
})
  .annotate({ description: 'Response for GetTopicPartitions.' })
  .annotate({ identifier: 'TopicPartitions' })

export type TopicPartitions = Schema.Schema.Type<typeof TopicPartitionsSchema>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['json', 'media', 'proto'])),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadProtocolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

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

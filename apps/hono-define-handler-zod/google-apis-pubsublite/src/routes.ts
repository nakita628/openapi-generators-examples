import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CancelOperationRequestSchema = z
  .object({})
  .meta({ description: 'The request message for Operations.CancelOperation.' })

export type CancelOperationRequest = z.infer<typeof CancelOperationRequestSchema>

export const CapacitySchema = z
  .object({
    publishMibPerSec: z
      .int32()
      .meta({
        description: 'Publish throughput capacity per partition in MiB/s. Must be >= 4 and <= 16.',
      })
      .exactOptional(),
    subscribeMibPerSec: z
      .int32()
      .meta({
        description:
          'Subscribe throughput capacity per partition in MiB/s. Must be >= 4 and <= 32.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The throughput capacity configuration for each partition.' })

export type Capacity = z.infer<typeof CapacitySchema>

export const CursorSchema = z
  .object({
    offset: z
      .string()
      .meta({
        description:
          'The offset of a message within a topic partition. Must be greater than or equal 0.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A cursor that describes the position of a message within a topic partition.',
  })

export type Cursor = z.infer<typeof CursorSchema>

export const CommitCursorRequestSchema = z
  .object({
    cursor: CursorSchema.meta({
      description: 'The new value for the committed cursor.',
    }).exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The partition for which to update the cursor. Partitions are zero indexed, so `partition` must be in the range [0, topic.num_partitions).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request for CommitCursor.' })

export type CommitCursorRequest = z.infer<typeof CommitCursorRequestSchema>

export const CommitCursorResponseSchema = z
  .object({})
  .meta({ description: 'Response for CommitCursor.' })

export type CommitCursorResponse = z.infer<typeof CommitCursorResponseSchema>

export const ComputeHeadCursorRequestSchema = z
  .object({
    partition: z
      .string()
      .meta({ description: 'Required. The partition for which we should compute the head cursor.' })
      .exactOptional(),
  })
  .meta({ description: 'Compute the current head cursor for a partition.' })

export type ComputeHeadCursorRequest = z.infer<typeof ComputeHeadCursorRequestSchema>

export const ComputeHeadCursorResponseSchema = z
  .object({ headCursor: CursorSchema.meta({ description: 'The head cursor.' }).exactOptional() })
  .meta({
    description: 'Response containing the head cursor for the requested topic and partition.',
  })

export type ComputeHeadCursorResponse = z.infer<typeof ComputeHeadCursorResponseSchema>

export const ComputeMessageStatsRequestSchema = z
  .object({
    endCursor: CursorSchema.meta({
      description:
        'The exclusive end of the range. The range is empty if end_cursor <= start_cursor. Specifying a start_cursor before the first message and an end_cursor after the last message will retrieve all messages.',
    }).exactOptional(),
    partition: z
      .string()
      .meta({ description: 'Required. The partition for which we should compute message stats.' })
      .exactOptional(),
    startCursor: CursorSchema.meta({
      description: 'The inclusive start of the range.',
    }).exactOptional(),
  })
  .meta({
    description: 'Compute statistics about a range of messages in a given topic and partition.',
  })

export type ComputeMessageStatsRequest = z.infer<typeof ComputeMessageStatsRequestSchema>

export const ComputeMessageStatsResponseSchema = z
  .object({
    messageBytes: z
      .string()
      .meta({ description: 'The number of quota bytes accounted to these messages.' })
      .exactOptional(),
    messageCount: z.string().meta({ description: 'The count of messages.' }).exactOptional(),
    minimumEventTime: z
      .string()
      .meta({
        description:
          'The minimum event timestamp across these messages. For the purposes of this computation, if a message does not have an event time, we use the publish time. The timestamp will be unset if there are no messages.',
      })
      .exactOptional(),
    minimumPublishTime: z
      .string()
      .meta({
        description:
          'The minimum publish timestamp across these messages. Note that publish timestamps within a partition are not guaranteed to be non-decreasing. The timestamp will be unset if there are no messages.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Response containing stats for messages in the requested topic and partition.',
  })

export type ComputeMessageStatsResponse = z.infer<typeof ComputeMessageStatsResponseSchema>

export const TimeTargetSchema = z
  .object({
    eventTime: z
      .string()
      .meta({
        description:
          'Request the cursor of the first message with event time greater than or equal to `event_time`. If messages are missing an event time, the publish time is used as a fallback. As event times are user supplied, subsequent messages may have event times less than `event_time` and should be filtered by the client, if necessary.',
      })
      .exactOptional(),
    publishTime: z
      .string()
      .meta({
        description:
          'Request the cursor of the first message with publish time greater than or equal to `publish_time`. All messages thereafter are guaranteed to have publish times >= `publish_time`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A target publish or event time. Can be used for seeking to or retrieving the corresponding cursor.',
  })

export type TimeTarget = z.infer<typeof TimeTargetSchema>

export const ComputeTimeCursorRequestSchema = z
  .object({
    partition: z
      .string()
      .meta({ description: 'Required. The partition for which we should compute the cursor.' })
      .exactOptional(),
    target: TimeTargetSchema.meta({
      description:
        'Required. The target publish or event time. Specifying a future time will return an unset cursor.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Compute the corresponding cursor for a publish or event time in a topic partition.',
  })

export type ComputeTimeCursorRequest = z.infer<typeof ComputeTimeCursorRequestSchema>

export const ComputeTimeCursorResponseSchema = z
  .object({
    cursor: CursorSchema.meta({
      description:
        'If present, the cursor references the first message with time greater than or equal to the specified target time. If such a message cannot be found, the cursor will be unset (i.e. `cursor` is not present).',
    }).exactOptional(),
  })
  .meta({
    description:
      'Response containing the cursor corresponding to a publish or event time in a topic partition.',
  })

export type ComputeTimeCursorResponse = z.infer<typeof ComputeTimeCursorResponseSchema>

export const DeliveryConfigSchema = z
  .object({
    deliveryRequirement: z
      .enum(['DELIVERY_REQUIREMENT_UNSPECIFIED', 'DELIVER_IMMEDIATELY', 'DELIVER_AFTER_STORED'])
      .meta({ description: 'The DeliveryRequirement for this subscription.' })
      .exactOptional(),
  })
  .meta({ description: "The settings for a subscription's message delivery." })

export type DeliveryConfig = z.infer<typeof DeliveryConfigSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const PubSubConfigSchema = z
  .object({
    topic: z
      .string()
      .meta({
        description:
          'The name of the Pub/Sub topic. Structured like: projects/{project_number}/topics/{topic_id}. The topic may be changed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for exporting to a Pub/Sub topic.' })

export type PubSubConfig = z.infer<typeof PubSubConfigSchema>

export const ExportConfigSchema = z
  .object({
    currentState: z
      .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'PAUSED', 'PERMISSION_DENIED', 'NOT_FOUND'])
      .meta({
        description:
          'Output only. The current state of the export, which may be different to the desired state due to errors. This field is output only.',
        readOnly: true,
      })
      .exactOptional(),
    deadLetterTopic: z
      .string()
      .meta({
        description:
          'Optional. The name of an optional Pub/Sub Lite topic to publish messages that can not be exported to the destination. For example, the message can not be published to the Pub/Sub service because it does not satisfy the constraints documented at https://cloud.google.com/pubsub/docs/publisher. Structured like: projects/{project_number}/locations/{location}/topics/{topic_id}. Must be within the same project and location as the subscription. The topic may be changed or removed.',
      })
      .exactOptional(),
    desiredState: z
      .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'PAUSED', 'PERMISSION_DENIED', 'NOT_FOUND'])
      .meta({
        description:
          'The desired state of this export. Setting this to values other than `ACTIVE` and `PAUSED` will result in an error.',
      })
      .exactOptional(),
    pubsubConfig: PubSubConfigSchema.meta({
      description:
        'Messages are automatically written from the Pub/Sub Lite topic associated with this subscription to a Pub/Sub topic.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Configuration for a Pub/Sub Lite subscription that writes messages to a destination. User subscriber clients must not connect to this subscription.',
  })

export type ExportConfig = z.infer<typeof ExportConfigSchema>

export const StatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type Status = z.infer<typeof StatusSchema>

export const OperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: StatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type Operation = z.infer<typeof OperationSchema>

export const ListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(OperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = z.infer<typeof ListOperationsResponseSchema>

export const PartitionCursorSchema = z
  .object({
    cursor: CursorSchema.meta({ description: 'The value of the cursor.' }).exactOptional(),
    partition: z.string().meta({ description: 'The partition this is for.' }).exactOptional(),
  })
  .meta({ description: 'A pair of a Cursor and the partition it is for.' })

export type PartitionCursor = z.infer<typeof PartitionCursorSchema>

export const ListPartitionCursorsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    partitionCursors: z
      .array(PartitionCursorSchema)
      .meta({ description: 'The partition cursors from this request.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListPartitionCursors' })

export type ListPartitionCursorsResponse = z.infer<typeof ListPartitionCursorsResponseSchema>

export const ListReservationTopicsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token that can be sent as `page_token` to retrieve the next page of results. If this field is omitted, there are no more results.',
      })
      .exactOptional(),
    topics: z
      .array(z.string())
      .meta({
        description:
          'The names of topics attached to the reservation. The order of the topics is unspecified.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListReservationTopics.' })

export type ListReservationTopicsResponse = z.infer<typeof ListReservationTopicsResponseSchema>

export const ReservationSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The name of the reservation. Structured like: projects/{project_number}/locations/{location}/reservations/{reservation_id}',
      })
      .exactOptional(),
    throughputCapacity: z
      .string()
      .meta({
        description:
          'The reserved throughput capacity. Every unit of throughput capacity is equivalent to 1 MiB/s of published messages or 2 MiB/s of subscribed messages. Any topics which are declared as using capacity from a Reservation will consume resources from this reservation instead of being charged individually.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata about a reservation resource.' })

export type Reservation = z.infer<typeof ReservationSchema>

export const ListReservationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token that can be sent as `page_token` to retrieve the next page of results. If this field is omitted, there are no more results.',
      })
      .exactOptional(),
    reservations: z
      .array(ReservationSchema)
      .meta({
        description:
          'The list of reservation in the requested parent. The order of the reservations is unspecified.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListReservations.' })

export type ListReservationsResponse = z.infer<typeof ListReservationsResponseSchema>

export const SubscriptionSchema = z
  .object({
    deliveryConfig: DeliveryConfigSchema.meta({
      description: "The settings for this subscription's message delivery.",
    }).exactOptional(),
    exportConfig: ExportConfigSchema.meta({
      description:
        'If present, messages are automatically written from the Pub/Sub Lite topic associated with this subscription to a destination.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the subscription. Structured like: projects/{project_number}/locations/{location}/subscriptions/{subscription_id}',
      })
      .exactOptional(),
    topic: z
      .string()
      .meta({
        description:
          'The name of the topic this subscription is attached to. Structured like: projects/{project_number}/locations/{location}/topics/{topic_id}',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata about a subscription resource.' })

export type Subscription = z.infer<typeof SubscriptionSchema>

export const ListSubscriptionsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token that can be sent as `page_token` to retrieve the next page of results. If this field is omitted, there are no more results.',
      })
      .exactOptional(),
    subscriptions: z
      .array(SubscriptionSchema)
      .meta({
        description:
          'The list of subscriptions in the requested parent. The order of the subscriptions is unspecified.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListSubscriptions.' })

export type ListSubscriptionsResponse = z.infer<typeof ListSubscriptionsResponseSchema>

export const ListTopicSubscriptionsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token that can be sent as `page_token` to retrieve the next page of results. If this field is omitted, there are no more results.',
      })
      .exactOptional(),
    subscriptions: z
      .array(z.string())
      .meta({
        description:
          'The names of subscriptions attached to the topic. The order of the subscriptions is unspecified.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListTopicSubscriptions.' })

export type ListTopicSubscriptionsResponse = z.infer<typeof ListTopicSubscriptionsResponseSchema>

export const PartitionConfigSchema = z
  .object({
    capacity: CapacitySchema.meta({ description: 'The capacity configuration.' }).exactOptional(),
    count: z
      .string()
      .meta({
        description:
          'The number of partitions in the topic. Must be at least 1. Once a topic has been created the number of partitions can be increased but not decreased. Message ordering is not guaranteed across a topic resize. For more information see https://cloud.google.com/pubsub/lite/docs/topics#scaling_capacity',
      })
      .exactOptional(),
    scale: z
      .int32()
      .meta({
        description:
          'DEPRECATED: Use capacity instead which can express a superset of configurations. Every partition in the topic is allocated throughput equivalent to `scale` times the standard partition throughput (4 MiB/s). This is also reflected in the cost of this topic; a topic with `scale` of 2 and count of 10 is charged for 20 partitions. This value must be in the range [1,4].',
      })
      .exactOptional(),
  })
  .meta({ description: "The settings for a topic's partitions." })

export type PartitionConfig = z.infer<typeof PartitionConfigSchema>

export const ReservationConfigSchema = z
  .object({
    throughputReservation: z
      .string()
      .meta({
        description:
          "The Reservation to use for this topic's throughput capacity. Structured like: projects/{project_number}/locations/{location}/reservations/{reservation_id}",
      })
      .exactOptional(),
  })
  .meta({ description: "The settings for this topic's Reservation usage." })

export type ReservationConfig = z.infer<typeof ReservationConfigSchema>

export const RetentionConfigSchema = z
  .object({
    perPartitionBytes: z
      .string()
      .meta({
        description:
          "The provisioned storage, in bytes, per partition. If the number of bytes stored in any of the topic's partitions grows beyond this value, older messages will be dropped to make room for newer ones, regardless of the value of `period`.",
      })
      .exactOptional(),
    period: z
      .string()
      .meta({
        description:
          'How long a published message is retained. If unset, messages will be retained as long as the bytes retained for each partition is below `per_partition_bytes`.',
      })
      .exactOptional(),
  })
  .meta({ description: "The settings for a topic's message retention." })

export type RetentionConfig = z.infer<typeof RetentionConfigSchema>

export const TopicSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The name of the topic. Structured like: projects/{project_number}/locations/{location}/topics/{topic_id}',
      })
      .exactOptional(),
    partitionConfig: PartitionConfigSchema.meta({
      description: "The settings for this topic's partitions.",
    }).exactOptional(),
    reservationConfig: ReservationConfigSchema.meta({
      description: "The settings for this topic's Reservation usage.",
    }).exactOptional(),
    retentionConfig: RetentionConfigSchema.meta({
      description: "The settings for this topic's message retention.",
    }).exactOptional(),
  })
  .meta({ description: 'Metadata about a topic resource.' })

export type Topic = z.infer<typeof TopicSchema>

export const ListTopicsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token that can be sent as `page_token` to retrieve the next page of results. If this field is omitted, there are no more results.',
      })
      .exactOptional(),
    topics: z
      .array(TopicSchema)
      .meta({
        description:
          'The list of topic in the requested parent. The order of the topics is unspecified.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListTopics.' })

export type ListTopicsResponse = z.infer<typeof ListTopicsResponseSchema>

export const OperationMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'The time the operation was created.' })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description:
          'The time the operation finished running. Not set if the operation has not completed.',
      })
      .exactOptional(),
    target: z
      .string()
      .meta({
        description:
          'Resource path for the target of the operation. For example, targets of seeks are subscription resources, structured like: projects/{project_number}/locations/{location}/subscriptions/{subscription_id}',
      })
      .exactOptional(),
    verb: z
      .string()
      .meta({ description: 'Name of the verb executed by the operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for long running operations.' })

export type OperationMetadata = z.infer<typeof OperationMetadataSchema>

export const SeekSubscriptionRequestSchema = z
  .object({
    namedTarget: z
      .enum(['NAMED_TARGET_UNSPECIFIED', 'TAIL', 'HEAD'])
      .meta({ description: 'Seek to a named position with respect to the message backlog.' })
      .exactOptional(),
    timeTarget: TimeTargetSchema.meta({
      description:
        'Seek to the first message whose publish or event time is greater than or equal to the specified query time. If no such message can be located, will seek to the end of the message backlog.',
    }).exactOptional(),
  })
  .meta({ description: 'Request for SeekSubscription.' })

export type SeekSubscriptionRequest = z.infer<typeof SeekSubscriptionRequestSchema>

export const SeekSubscriptionResponseSchema = z
  .object({})
  .meta({ description: 'Response for SeekSubscription long running operation.' })

export type SeekSubscriptionResponse = z.infer<typeof SeekSubscriptionResponseSchema>

export const TopicPartitionsSchema = z
  .object({
    partitionCount: z
      .string()
      .meta({ description: 'The number of partitions in the topic.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for GetTopicPartitions.' })

export type TopicPartitions = z.infer<typeof TopicPartitionsSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: TopicSchema,
})

export const deleteV1AdminNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const patchV1AdminNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: TopicSchema,
  response: TopicSchema,
})

export const getV1AdminNameOperationsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListOperationsResponseSchema,
})

export const getV1AdminNamePartitionsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: TopicPartitionsSchema,
})

export const getV1AdminNameSubscriptionsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListTopicSubscriptionsResponseSchema,
})

export const getV1AdminNameTopicsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListReservationTopicsResponseSchema,
})

export const postV1AdminNameCancelHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CancelOperationRequestSchema,
  response: EmptySchema,
})

export const postV1AdminNameSeekHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SeekSubscriptionRequestSchema,
  response: OperationSchema,
})

export const getV1AdminParentReservationsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListReservationsResponseSchema,
})

export const postV1AdminParentReservationsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    reservationId: z.string().exactOptional(),
  }),
  json: ReservationSchema,
  response: ReservationSchema,
})

export const getV1AdminParentSubscriptionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListSubscriptionsResponseSchema,
})

export const postV1AdminParentSubscriptionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    skipBacklog: z.stringbool().exactOptional(),
    subscriptionId: z.string().exactOptional(),
  }),
  json: SubscriptionSchema,
  response: SubscriptionSchema,
})

export const getV1AdminParentTopicsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListTopicsResponseSchema,
})

export const postV1AdminParentTopicsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    topicId: z.string().exactOptional(),
  }),
  json: TopicSchema,
  response: TopicSchema,
})

export const getV1CursorParentCursorsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListPartitionCursorsResponseSchema,
})

export const postV1CursorSubscriptionCommitCursorHandler = defineHandler({
  param: z.object({ subscription: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CommitCursorRequestSchema,
  response: CommitCursorResponseSchema,
})

export const postV1TopicStatsTopicComputeHeadCursorHandler = defineHandler({
  param: z.object({ topic: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ComputeHeadCursorRequestSchema,
  response: ComputeHeadCursorResponseSchema,
})

export const postV1TopicStatsTopicComputeMessageStatsHandler = defineHandler({
  param: z.object({ topic: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ComputeMessageStatsRequestSchema,
  response: ComputeMessageStatsResponseSchema,
})

export const postV1TopicStatsTopicComputeTimeCursorHandler = defineHandler({
  param: z.object({ topic: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ComputeTimeCursorRequestSchema,
  response: ComputeTimeCursorResponseSchema,
})

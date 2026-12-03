import { t, type UnwrapSchema } from 'elysia'
import {
  BulkActionSchema,
  DLQMessageSchema,
  EndpointSchema,
  FlowControlKeySchema,
  LogEntrySchema,
  PublishResponseSchema,
  PublishToUrlGroupResponseSchema,
  QueueSchema,
  ScheduleSchema,
  URLGroupSchema,
} from '../../components/schemas'

export const V2Model = {
  postV2PublishByDestinationParams: t.Object({ destination: t.String() }),
  postV2PublishByDestinationHeaders: t.Object({
    'content-type': t.Optional(t.String()),
    'upstash-forward-*': t.Optional(t.String()),
    'upstash-method': t.Optional(
      t.UnionEnum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'], { default: 'POST' }),
    ),
    'upstash-timeout': t.Optional(t.String({ examples: ['5s', '2m', '1h', '1d1h30m'] })),
    'upstash-retries': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'upstash-retry-delay': t.Optional(t.String()),
    'upstash-delay': t.Optional(t.String({ examples: ['50s', '1d10h30m', '10h', '1d'] })),
    'upstash-not-before': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'upstash-label': t.Optional(t.String()),
    'upstash-flow-control-key': t.Optional(t.String()),
    'upstash-flow-control-value': t.Optional(t.String()),
    'upstash-deduplication-id': t.Optional(t.String()),
    'upstash-content-based-deduplication': t.Optional(
      t.UnionEnum(['true', 'false'], { default: 'false' }),
    ),
    'upstash-callback': t.Optional(t.String()),
    'upstash-callback-forward-*': t.Optional(t.String()),
    'upstash-callback-*': t.Optional(t.String()),
    'upstash-failure-callback': t.Optional(t.String()),
    'upstash-failure-callback-forward-*': t.Optional(t.String()),
    'upstash-failure-callback-*': t.Optional(t.String()),
    'upstash-redact-fields': t.Optional(t.String()),
  }),
  postV2PublishByDestinationBody: t.Object({}),
  postV2PublishByDestinationResponse200: t.Union([
    PublishResponseSchema,
    t.Object(
      { messages: t.Optional(t.Array(PublishToUrlGroupResponseSchema)) },
      {
        description:
          'Published to URL Group and created multiple messages for each endpoint the URL Group',
      },
    ),
  ]),
  postV2EnqueueByQueueNameByDestinationParams: t.Object({
    queueName: t.String(),
    destination: t.String(),
  }),
  postV2EnqueueByQueueNameByDestinationHeaders: t.Object({
    'content-type': t.Optional(t.String()),
    'upstash-forward-*': t.Optional(t.String()),
    'upstash-method': t.Optional(
      t.UnionEnum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'], { default: 'POST' }),
    ),
    'upstash-timeout': t.Optional(t.String({ examples: ['5s', '2m', '1h', '1d1h30m'] })),
    'upstash-retries': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'upstash-retry-delay': t.Optional(t.String()),
    'upstash-label': t.Optional(t.String()),
    'upstash-deduplication-id': t.Optional(t.String()),
    'upstash-content-based-deduplication': t.Optional(
      t.UnionEnum(['true', 'false'], { default: 'false' }),
    ),
    'upstash-callback': t.Optional(t.String()),
    'upstash-callback-forward-*': t.Optional(t.String()),
    'upstash-callback-*': t.Optional(t.String()),
    'upstash-failure-callback': t.Optional(t.String()),
    'upstash-failure-callback-forward-*': t.Optional(t.String()),
    'upstash-failure-callback-*': t.Optional(t.String()),
    'upstash-redact-fields': t.Optional(t.String()),
  }),
  postV2EnqueueByQueueNameByDestinationBody: t.Object({}),
  postV2EnqueueByQueueNameByDestinationResponse200: t.Union([
    PublishResponseSchema,
    t.Object(
      { messages: t.Optional(t.Array(PublishToUrlGroupResponseSchema)) },
      {
        description:
          'Enqueued to URL Group and created multiple messages for each endpoint the URL Group',
      },
    ),
  ]),
  postV2BatchBody: t.Array(
    t.Object({
      destination: t.String({
        description:
          'Destination can either be a valid URL where the message gets sent to, or a URL Group name. \n- If the destination is a URL, make sure the URL is prefixed with a valid protocol (http:// or https://)\n- If the destination is a URL Group, a new message will be created for each endpoint in the group.\n\nNote that destination must be publicly accessible over the internet. If you are working with local endpoints, consider using QStash local development server or a public tunnel service.\n',
      }),
      body: t.Optional(
        t.String({ description: 'The raw request message passed to the endpoints as is' }),
      ),
      headers: t.Optional(
        t.Record(t.String(), t.String(), {
          description:
            'HTTP headers of the message. You can pass all the headers supported in the single publish API.',
        }),
      ),
      queue: t.Optional(
        t.String({ description: 'Queue name to enqueue the message to if desired.' }),
      ),
    }),
  ),
  postV2BatchResponse200: t.Array(PublishResponseSchema),
  getV2MessagesByMessageIdParams: t.Object({ messageId: t.String() }),
  deleteV2MessagesByMessageIdParams: t.Object({ messageId: t.String() }),
  deleteV2MessagesByMessageIdResponse202: t.Object({
    cancelled: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of messages cancelled. Always `1`.',
      }),
    ),
  }),
  postV2MessagesByMessageIdRetryParams: t.Object({ messageId: t.String() }),
  deleteV2MessagesQuery: t.Object({
    messageIds: t.Optional(t.Array(t.String())),
    topicName: t.Optional(t.Array(t.String())),
    queueName: t.Optional(t.Array(t.String())),
    url: t.Optional(t.Array(t.String())),
    host: t.Optional(t.Array(t.String())),
    path: t.Optional(t.Array(t.String())),
    label: t.Optional(t.Array(t.String())),
    flowControlKey: t.Optional(t.Array(t.String())),
    fromDate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    toDate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    scheduleId: t.Optional(t.Array(t.String())),
    callerIp: t.Optional(t.Array(t.String())),
    callerIP: t.Optional(t.Array(t.String())),
    async: t.Optional(t.Boolean({ default: false })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  deleteV2MessagesResponse202: t.Object({
    cancelled: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'When cancelling by `messageIds`, the number of messages cancelled.\n\nFor filter-based cancels, the number of in-progress messages that matched the filters when the request was accepted.\n',
      }),
    ),
    actionId: t.Optional(
      t.String({
        description:
          'The ID of the bulk action. Only returned for filter-based cancels with `async=true`.',
      }),
    ),
  }),
  getV2BulkActionsQuery: t.Object({
    cursor: t.Optional(t.String()),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    state: t.Optional(t.UnionEnum(['IN_PROGRESS', 'FINISHED'], { default: undefined })),
  }),
  getV2BulkActionsResponse200: t.Object({
    bulkActions: t.Optional(t.Array(BulkActionSchema)),
    cursor: t.Optional(
      t.String({
        description:
          'A cursor which you can use in subsequent requests to paginate through all bulk actions.\nIf no cursor is returned, you have reached the end of the bulk actions.\n',
      }),
    ),
  }),
  getV2BulkActionsByActionIdParams: t.Object({ actionId: t.String() }),
  getV2QueuesResponse200: t.Array(QueueSchema),
  postV2QueuesBody: t.Object({
    queueName: t.String({ description: 'The name of the queue' }),
    parallelism: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description:
        'The number of parallel consumers consuming from the queue. Must be greater than 0.\n',
      default: 1,
    }),
  }),
  getV2QueuesByQueueNameParams: t.Object({ queueName: t.String() }),
  deleteV2QueuesByQueueNameParams: t.Object({ queueName: t.String() }),
  postV2QueuesByQueueNamePauseParams: t.Object({ queueName: t.String() }),
  postV2QueuesByQueueNameResumeParams: t.Object({ queueName: t.String() }),
  postV2SchedulesByDestinationParams: t.Object({ destination: t.String() }),
  postV2SchedulesByDestinationHeaders: t.Object({
    'upstash-cron': t.String({ examples: ['*/5 * * * *', 'CRON_TZ=America/New_York */5 * * * *'] }),
    'upstash-schedule-id': t.Optional(t.String()),
    'content-type': t.Optional(t.String()),
    'upstash-method': t.Optional(
      t.UnionEnum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'], { default: 'POST' }),
    ),
    'upstash-timeout': t.Optional(t.String({ examples: ['5s', '2m', '1h'] })),
    'upstash-retries': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'upstash-retry-delay': t.Optional(t.String()),
    'upstash-delay': t.Optional(t.String({ examples: ['50s', '1d10m', '10h', '1d'] })),
    'upstash-forward-*': t.Optional(t.String()),
    'upstash-callback': t.Optional(t.String()),
    'upstash-callback-forward-*': t.Optional(t.String()),
    'upstash-callback-*': t.Optional(t.String()),
    'upstash-failure-callback': t.Optional(t.String()),
    'upstash-failure-callback-forward-*': t.Optional(t.String()),
    'upstash-failure-callback-*': t.Optional(t.String()),
    'upstash-redact-fields': t.Optional(t.String()),
    'upstash-label': t.Optional(t.String()),
  }),
  postV2SchedulesByDestinationBody: t.Object({}),
  postV2SchedulesByDestinationResponse200: t.Object({
    scheduleId: t.Optional(t.String({ description: 'Unique identifier for the schedule' })),
  }),
  getV2SchedulesResponse200: t.Array(ScheduleSchema),
  getV2SchedulesByDestinationParams: t.Object({ destination: t.String() }),
  deleteV2SchedulesByDestinationParams: t.Object({ destination: t.String() }),
  postV2SchedulesByDestinationPauseParams: t.Object({ destination: t.String() }),
  postV2SchedulesByDestinationResumeParams: t.Object({ destination: t.String() }),
  getV2TopicsResponse200: t.Array(URLGroupSchema),
  getV2TopicsByUrlGroupNameParams: t.Object({ urlGroupName: t.String() }),
  deleteV2TopicsByUrlGroupNameParams: t.Object({ urlGroupName: t.String() }),
  postV2TopicsByUrlGroupNameEndpointsParams: t.Object({ urlGroupName: t.String() }),
  postV2TopicsByUrlGroupNameEndpointsBody: t.Object({
    endpoints: t.Array(
      t.Object({
        url: t.String({ description: 'The URL of the endpoint' }),
        name: t.Optional(t.String({ description: 'Optional name for the endpoint' })),
      }),
    ),
  }),
  deleteV2TopicsByUrlGroupNameEndpointsParams: t.Object({ urlGroupName: t.String() }),
  deleteV2TopicsByUrlGroupNameEndpointsBody: t.Object({
    endpoints: t.Array(EndpointSchema, {
      description:
        'Then list of endpoints to remove from URL Group. Either name or url must be provided.',
    }),
  }),
  getV2DlqQuery: t.Object({
    cursor: t.Optional(t.String()),
    messageId: t.Optional(t.String()),
    url: t.Optional(t.Array(t.String())),
    topicName: t.Optional(t.Array(t.String())),
    scheduleId: t.Optional(t.Array(t.String())),
    queueName: t.Optional(t.Array(t.String())),
    fromDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    toDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    responseStatus: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    callerIp: t.Optional(t.Array(t.String())),
    label: t.Optional(t.Array(t.String())),
    count: t.Optional(t.Integer({ maximum: 100, default: 100 })),
  }),
  getV2DlqResponse200: t.Object({
    cursor: t.Optional(
      t.String({
        description:
          'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
      }),
    ),
    messages: t.Optional(t.Array(DLQMessageSchema)),
  }),
  deleteV2DlqQuery: t.Object({
    dlqIds: t.Optional(t.Array(t.String())),
    cursor: t.Optional(t.String()),
    messageId: t.Optional(t.String()),
    url: t.Optional(t.Array(t.String())),
    topicName: t.Optional(t.Array(t.String())),
    scheduleId: t.Optional(t.Array(t.String())),
    queueName: t.Optional(t.Array(t.String())),
    fromDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    toDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    responseStatus: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    callerIp: t.Optional(t.Array(t.String())),
    label: t.Optional(t.Array(t.String())),
    flowControlKey: t.Optional(t.Array(t.String())),
    count: t.Optional(t.Integer({ maximum: 100, default: 100 })),
  }),
  deleteV2DlqResponse200: t.Object({
    cursor: t.Optional(
      t.String({
        description:
          'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
      }),
    ),
    deleted: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of messages that were deleted.',
      }),
    ),
  }),
  getV2DlqByDlqIdParams: t.Object({ dlqId: t.String() }),
  deleteV2DlqByDlqIdParams: t.Object({ dlqId: t.String() }),
  postV2DlqRetryByDlqIdParams: t.Object({ dlqId: t.String() }),
  postV2DlqRetryQuery: t.Object({
    dlqIds: t.Optional(t.Array(t.String())),
    messageId: t.Optional(t.String()),
    url: t.Optional(t.Array(t.String())),
    topicName: t.Optional(t.Array(t.String())),
    scheduleId: t.Optional(t.Array(t.String())),
    queueName: t.Optional(t.Array(t.String())),
    fromDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    toDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    responseStatus: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    callerIp: t.Optional(t.Array(t.String())),
    label: t.Optional(t.Array(t.String())),
    flowControlKey: t.Optional(t.Array(t.String())),
  }),
  postV2DlqRetryResponse201: t.Object({
    cursor: t.Optional(
      t.String({
        description:
          'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
      }),
    ),
    responses: t.Optional(t.Array(PublishResponseSchema)),
  }),
  getV2FlowControlResponse200: t.Array(FlowControlKeySchema),
  getV2FlowControlByFlowControlKeyParams: t.Object({ flowControlKey: t.String() }),
  postV2FlowControlByFlowControlKeyPauseParams: t.Object({ flowControlKey: t.String() }),
  postV2FlowControlByFlowControlKeyResumeParams: t.Object({ flowControlKey: t.String() }),
  postV2FlowControlByFlowControlKeyPinParams: t.Object({ flowControlKey: t.String() }),
  postV2FlowControlByFlowControlKeyPinQuery: t.Object({
    parallelism: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    period: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  postV2FlowControlByFlowControlKeyUnpinParams: t.Object({ flowControlKey: t.String() }),
  postV2FlowControlByFlowControlKeyUnpinQuery: t.Object({
    parallelism: t.Optional(t.Boolean({ default: false })),
    rate: t.Optional(t.Boolean({ default: false })),
  }),
  postV2FlowControlByFlowControlKeyResetRateParams: t.Object({ flowControlKey: t.String() }),
  getV2GlobalParallelismResponse200: t.Object({
    parallelismMax: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The configured maximum global parallelism',
      }),
    ),
    parallelismCount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The current number of messages running globally in parallel',
      }),
    ),
  }),
  getV2LogsQuery: t.Object({
    cursor: t.Optional(t.String()),
    messageId: t.Optional(t.String()),
    state: t.Optional(
      t.UnionEnum(
        [
          'CREATED',
          'ACTIVE',
          'RETRY',
          'ERROR',
          'IN_PROGRESS',
          'DELIVERED',
          'CANCEL_REQUESTED',
          'CANCELLED',
        ],
        { default: undefined },
      ),
    ),
    url: t.Optional(t.String()),
    topicName: t.Optional(t.String()),
    scheduleId: t.Optional(t.String()),
    queueName: t.Optional(t.String()),
    fromDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    toDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 100, default: 100 })),
    label: t.Optional(t.Array(t.String())),
  }),
  getV2LogsResponse200: t.Object({
    cursor: t.Optional(
      t.String({
        description:
          'A cursor which you can use in subsequent requests to paginate through all logs. \nIf no cursor is returned, you have reached the end of the logs.\n',
      }),
    ),
    logs: t.Optional(t.Array(LogEntrySchema)),
  }),
} as const

export type V2Model = { [k in keyof typeof V2Model]: UnwrapSchema<(typeof V2Model)[k]> }

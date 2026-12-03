import { t } from 'elysia'

export const ErrorSchema = t.Object({ error: t.String({ description: 'Error message' }) })

export const MessageSchema = t.Object({
  messageId: t.Optional(t.String({ description: 'Unique identifier for the message' })),
  url: t.Optional(t.String({ description: 'The URL to which the message should be delivered.' })),
  topicName: t.Optional(
    t.String({
      description: 'The URL Group (a.k.a. topic) name if this message was sent to a URL Group.',
    }),
  ),
  endpointName: t.Optional(
    t.String({
      description:
        'The endpoint name of the message if the endpoint is given a name within the URL group.',
    }),
  ),
  method: t.Optional(t.String({ description: 'The HTTP method to use for the message.' })),
  header: t.Optional(
    t.Record(t.String(), t.Array(t.String()), {
      description: 'The HTTP headers sent to your API.',
    }),
  ),
  body: t.Optional(
    t.String({
      description: 'The body of the message if it is composed of utf8 chars only, empty otherwise.',
    }),
  ),
  bodyBase64: t.Optional(
    t.String({
      description:
        'The base64 encoded body if the body contains a non-utf8 char only, empty otherwise.',
    }),
  ),
  maxRetries: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of retries that should be attempted in case of delivery failure.',
    }),
  ),
  notBefore: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The unix timestamp in milliseconds before which the message should not be delivered.',
    }),
  ),
  createdAt: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The unix timestamp in milliseconds when the message was created.',
    }),
  ),
  callback: t.Optional(
    t.String({
      description:
        'The url where we send a callback each time the message is attempted to be delivered.',
    }),
  ),
  failureCallback: t.Optional(
    t.String({ description: 'The url where we send a callback to after the message is failed' }),
  ),
  queueName: t.Optional(
    t.String({ description: 'The name of the queue if the message is enqueued to a queue.' }),
  ),
  scheduleId: t.Optional(
    t.String({
      description: 'The scheduleId of the message if the message is triggered by a schedule',
    }),
  ),
  callerIP: t.Optional(t.String({ description: 'IP address of the publisher of this message.' })),
  label: t.Optional(
    t.String({
      description:
        'The label of the message assigned by the user. Deprecated in favor of `labels`.',
      deprecated: true,
    }),
  ),
  labels: t.Optional(
    t.Array(t.String(), { description: 'The list of labels assigned to the message by the user.' }),
  ),
  flowControlKey: t.Optional(
    t.String({ description: 'The flow control key used for rate limiting.' }),
  ),
  rate: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The rate value used for flow control.' }),
  ),
  period: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The period value used for flow control.',
    }),
  ),
  parallelism: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The parallelism value used for flow control.',
    }),
  ),
})

export const PublishResponseSchema = t.Object({
  messageId: t.Optional(
    t.String({
      description:
        'Unique identifier for the published message or the old message ID if deduplicated',
    }),
  ),
  deduplicated: t.Optional(
    t.Boolean({
      description: 'Whether this message is a duplicate and was not sent to the destination.',
    }),
  ),
})

export const PublishToUrlGroupResponseSchema = t.Object({
  messageId: t.Optional(
    t.String({
      description:
        'Unique identifier for the published message or the old message ID if deduplicated',
    }),
  ),
  deduplicated: t.Optional(
    t.Boolean({
      description: 'Whether this message is a duplicate and was not sent to the destination.',
    }),
  ),
  url: t.Optional(t.String({ description: 'Destination URL of the URL Group endpoint.' })),
})

export const QueueSchema = t.Object({
  name: t.Optional(t.String({ description: 'The name of the queue.' })),
  createdAt: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The creation timestamp of the queue in Unix milliseconds',
    }),
  ),
  updatedAt: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The last update timestamp of the queue in Unix milliseconds',
    }),
  ),
  parallelism: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of parallel consumers consuming from the queue',
    }),
  ),
  paused: t.Optional(t.Boolean({ description: 'Whether the queue is paused' })),
  lag: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of unprocessed messages that exist in the queue',
    }),
  ),
})

export const ScheduleSchema = t.Object({
  scheduleId: t.String({ description: 'Unique identifier for the schedule' }),
  cron: t.String({ description: 'The cron expression used to schedule the message' }),
  destination: t.String({ description: 'The destination URL or URL Group name' }),
  createdAt: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The creation timestamp of the schedule in unix milliseconds',
  }),
  method: t.String({ description: 'The HTTP method used for the scheduled message' }),
  header: t.Optional(
    t.Record(t.String(), t.Array(t.String()), {
      description: 'Map of header names to arrays of header values',
    }),
  ),
  body: t.Optional(t.String({ description: 'The body of the scheduled message' })),
  retries: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of retries for the scheduled message',
    }),
  ),
  delay: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The delay in seconds before the scheduled message is sent',
    }),
  ),
  callback: t.Optional(t.String({ description: 'The callback URL for the scheduled message' })),
  failureCallback: t.Optional(
    t.String({ description: 'The failure callback URL for the scheduled message' }),
  ),
  callerIp: t.Optional(
    t.String({ description: 'The IP address of the client that created the schedule' }),
  ),
  isPaused: t.Boolean({ description: 'Whether the schedule is paused' }),
  flowControlKey: t.Optional(
    t.String({ description: 'The flow control key used for rate limiting' }),
  ),
  parallelism: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The parallelism value used for flow control',
    }),
  ),
  rate: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The rate value used for flow control' }),
  ),
  period: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The period value used for flow control' }),
  ),
  retryDelayExpression: t.Optional(
    t.String({ description: 'The retry delay expression used for calculating retry delays' }),
  ),
  label: t.Optional(
    t.String({
      description: 'The label assigned to the scheduled message. Deprecated in favor of `labels`.',
      deprecated: true,
    }),
  ),
  labels: t.Optional(
    t.Array(t.String(), { description: 'The list of labels assigned to the scheduled message.' }),
  ),
  lastScheduleTime: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The last time the schedule was triggered in unix milliseconds',
    }),
  ),
  nextScheduleTime: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The next scheduled trigger time in unix milliseconds',
    }),
  ),
  lastScheduleStates: t.Optional(
    t.Record(t.String(), t.String(), { description: 'The states of the last scheduled messages' }),
  ),
})

export const EndpointSchema = t.Object({
  name: t.Optional(t.String({ description: 'The name of the endpoint' })),
  url: t.Optional(t.String({ description: 'The URL of the endpoint' })),
})

export const URLGroupSchema = t.Object({
  name: t.Optional(t.String({ description: 'URL Group name' })),
  createdAt: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Creation timestamp of URL Group in Unix milliseconds',
    }),
  ),
  updatedAt: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Last update timestamp of URL Group in Unix milliseconds',
    }),
  ),
  endpoints: t.Optional(t.Array(EndpointSchema)),
})

export const FlowControlKeySchema = t.Object({
  flowControlKey: t.Optional(t.String({ description: 'The flow control key name' })),
  waitListSize: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of messages waiting due to flow control configuration.',
    }),
  ),
  parallelismMax: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The configured maximum number of messages allowed to run concurrently, if parallelism is set.',
    }),
  ),
  parallelismCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The current number of messages running in parallel.',
    }),
  ),
  rateMax: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The configured maximum number of messages allowed per rate period, if rate limiting is set.',
    }),
  ),
  rateCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of messages dispatched in the current rate period.',
    }),
  ),
  ratePeriod: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The length of the rate period in seconds.',
    }),
  ),
  ratePeriodStart: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Unix timestamp (seconds) when the current rate period started.',
    }),
  ),
  isPinnedParallelism: t.Optional(
    t.Boolean({
      description: 'True if the flow-control key has a pinned parallelism configuration.',
    }),
  ),
  isPinnedRate: t.Optional(
    t.Boolean({ description: 'True if the flow-control key has a pinned rate configuration.' }),
  ),
  isPaused: t.Optional(
    t.Boolean({
      description:
        'True if the delivery of messages associated with the flow-control key is paused.',
    }),
  ),
})

export const DLQMessageSchema = t.Object({
  messageId: t.Optional(t.String({ description: 'Unique identifier for the message' })),
  url: t.Optional(t.String({ description: 'The URL to which the message should be delivered.' })),
  topicName: t.Optional(
    t.String({
      description: 'The URL Group (a.k.a. topic) name if this message was sent to a URL Group.',
    }),
  ),
  endpointName: t.Optional(
    t.String({
      description:
        'The endpoint name of the message if the endpoint is given a name within the URL group.',
    }),
  ),
  method: t.Optional(t.String({ description: 'The HTTP method to use for the message.' })),
  header: t.Optional(
    t.Record(t.String(), t.Array(t.String()), {
      description: 'The HTTP headers sent to your API.',
    }),
  ),
  body: t.Optional(
    t.String({
      description: 'The body of the message if it is composed of utf8 chars only, empty otherwise.',
    }),
  ),
  bodyBase64: t.Optional(
    t.String({
      description:
        'The base64 encoded body if the body contains a non-utf8 char only, empty otherwise.',
    }),
  ),
  maxRetries: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of retries that should be attempted in case of delivery failure.',
    }),
  ),
  notBefore: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The unix timestamp in milliseconds before which the message should not be delivered.',
    }),
  ),
  createdAt: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The unix timestamp in milliseconds when the message was created.',
    }),
  ),
  callback: t.Optional(
    t.String({
      description:
        'The url where we send a callback each time the message is attempted to be delivered.',
    }),
  ),
  failureCallback: t.Optional(
    t.String({ description: 'The url where we send a callback to after the message is failed' }),
  ),
  queueName: t.Optional(
    t.String({ description: 'The name of the queue if the message is enqueued to a queue.' }),
  ),
  scheduleId: t.Optional(
    t.String({
      description: 'The scheduleId of the message if the message is triggered by a schedule',
    }),
  ),
  callerIP: t.Optional(t.String({ description: 'IP address of the publisher of this message.' })),
  label: t.Optional(
    t.String({
      description:
        'The label of the message assigned by the user. Deprecated in favor of `labels`.',
      deprecated: true,
    }),
  ),
  labels: t.Optional(
    t.Array(t.String(), { description: 'The list of labels assigned to the message by the user.' }),
  ),
  flowControlKey: t.Optional(
    t.String({ description: 'The flow control key used for rate limiting.' }),
  ),
  rate: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The rate value used for flow control.' }),
  ),
  period: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The period value used for flow control.',
    }),
  ),
  parallelism: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The parallelism value used for flow control.',
    }),
  ),
  responseStatus: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The HTTP status code received from the destination API.',
    }),
  ),
  responseHeader: t.Optional(
    t.Record(t.String(), t.Array(t.String()), {
      description: 'The HTTP response headers received from the destination API.',
    }),
  ),
  responseBody: t.Optional(
    t.String({
      description:
        'The body of the response if it is composed of utf8 chars only, empty otherwise.',
    }),
  ),
  responseBodyBase64: t.Optional(
    t.String({
      description:
        'The base64 encoded body of the response if the body contains a non-utf8 char only, empty otherwise.',
    }),
  ),
})

export const SigningKeysSchema = t.Object({
  current: t.Optional(t.String({ description: 'The current signing key.' })),
  next: t.Optional(t.String({ description: 'The next signing key.' })),
})

export const LogEntrySchema = t.Object({
  time: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The timestamp of the log entry in Unix milliseconds',
    }),
  ),
  messageId: t.Optional(t.String({ description: 'The message ID associated with the log entry' })),
  header: t.Optional(
    t.Record(t.String(), t.Array(t.String()), { description: 'The headers of the message.' }),
  ),
  body: t.Optional(t.String({ description: 'Base64 encoded body of the message.' })),
  state: t.Optional(
    t.UnionEnum(
      [
        'CREATED',
        'ACTIVE',
        'RETRY',
        'ERROR',
        'DELIVERED',
        'FAILED',
        'CANCEL_REQUESTED',
        'CANCELLED',
      ],
      { description: 'The state of the message at the time of the log entry.', default: undefined },
    ),
  ),
  error: t.Optional(
    t.String({ description: 'The error message if the log entry corresponds to an error state.' }),
  ),
  nextDeliveryTime: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The next scheduled time of the message. (Unix timestamp in milliseconds)',
    }),
  ),
  url: t.Optional(t.String({ description: 'The URL to which the message is being delivered.' })),
  topicName: t.Optional(
    t.String({
      description: 'The URL Group (a.k.a. topic) name if this message was sent to a URL Group.',
    }),
  ),
  endpointName: t.Optional(
    t.String({
      description:
        'The endpoint name of the message if the endpoint is given a name within the URL group.',
    }),
  ),
  scheduleId: t.Optional(
    t.String({
      description: 'The scheduleId of the message if the message is triggered by a schedule',
    }),
  ),
  queueName: t.Optional(
    t.String({ description: 'The name of the queue if the message is enqueued to a queue.' }),
  ),
  responseStatus: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The status code of the response. Only set if the state is ERROR',
    }),
  ),
  responseBody: t.Optional(
    t.String({
      description: 'The base64 encoded body of the response. Only set if the state is ERROR',
    }),
  ),
  responseHeaders: t.Optional(
    t.Record(t.String(), t.Array(t.String()), {
      description: 'The headers of the response. Only set if the state is ERROR',
    }),
  ),
  timeout: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The timeout(in milliseconds) of the outgoing http requests, after which Qstash cancels the request',
    }),
  ),
  method: t.Optional(t.String({ description: 'HTTP method of the message for outgoing request' })),
  callback: t.Optional(
    t.String({
      description: 'Callback is the URL address where QStash sends the response of a publish',
    }),
  ),
  callbackHeaders: t.Optional(
    t.Record(t.String(), t.Array(t.String()), {
      description: 'The headers sent to the callback URL',
    }),
  ),
  failureCallback: t.Optional(
    t.String({
      description:
        'Failur eCallback is the URL address where QStash sends the response of a failed message after all retries are exhausted',
    }),
  ),
  failureCallbackHeaders: t.Optional(
    t.Record(t.String(), t.Array(t.String()), {
      description: 'The headers sent to the failure callback URL',
    }),
  ),
  maxRetries: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The maximum number of retries for the message',
    }),
  ),
  retryDelayExpression: t.Optional(
    t.String({ description: 'The retry delay expression used for calculating retry delays' }),
  ),
  label: t.Optional(
    t.String({
      description: 'The label assigned to the message. Deprecated in favor of `labels`.',
      deprecated: true,
    }),
  ),
  labels: t.Optional(
    t.Array(t.String(), { description: 'The list of labels assigned to the message.' }),
  ),
})

export const BulkActionSchema = t.Object({
  actionId: t.Optional(t.String({ description: 'The ID of the bulk action.' })),
  kind: t.Optional(t.Literal('cancel', { description: 'The kind of the bulk action.' })),
  state: t.Optional(
    t.UnionEnum(['IN_PROGRESS', 'FINISHED'], {
      description:
        'The state of the bulk action.\n\n|Value\t|Description|\n|-------|------------|\n| IN_PROGRESS\t|The bulk action is running in the background.|\n| FINISHED\t|The bulk action has finished.|\n',
      default: undefined,
    }),
  ),
  total: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The number of in-progress messages that matched the filter when the bulk action was created.',
    }),
  ),
  processed: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of messages processed by the bulk action so far.',
    }),
  ),
  createdAt: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The creation time of the bulk action, in milliseconds (Unix timestamp).',
    }),
  ),
  completedAt: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The completion time of the bulk action, in milliseconds (Unix timestamp). Only present once the bulk action has finished.',
    }),
  ),
  filter: t.Optional(
    t.Record(t.String(), t.Array(t.String()), {
      example: { queueName: ['my-queue'], label: ['label_1', 'label_2'] },
      description:
        'The filter the bulk action was created with. Keys are the filter parameter names of the bulk cancel request, such as `queueName`, `label` or `fromDate`, and values are the given values.\n',
    }),
  ),
})

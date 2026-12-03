import { Elysia, t } from 'elysia'
import {
  BulkActionSchema,
  DLQMessageSchema,
  EndpointSchema,
  ErrorSchema,
  FlowControlKeySchema,
  LogEntrySchema,
  MessageSchema,
  PublishResponseSchema,
  PublishToUrlGroupResponseSchema,
  QueueSchema,
  ScheduleSchema,
  SigningKeysSchema,
  URLGroupSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    BulkAction: BulkActionSchema,
    DLQMessage: DLQMessageSchema,
    Endpoint: EndpointSchema,
    Error: ErrorSchema,
    FlowControlKey: FlowControlKeySchema,
    LogEntry: LogEntrySchema,
    Message: MessageSchema,
    PublishResponse: PublishResponseSchema,
    PublishToUrlGroupResponse: PublishToUrlGroupResponseSchema,
    Queue: QueueSchema,
    Schedule: ScheduleSchema,
    SigningKeys: SigningKeysSchema,
    URLGroup: URLGroupSchema,
  })
  .post('/v2/publish/:destination', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.postV2PublishByDestinationParams,
    headers: V2Model.postV2PublishByDestinationHeaders,
    body: V2Model.postV2PublishByDestinationBody,
    response: { 200: V2Model.postV2PublishByDestinationResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Messages'],
      summary: 'Publish a Message',
      description: 'Publish a message to the specified destination',
      operationId: 'postV2PublishByDestination',
    },
  })
  .post('/v2/enqueue/:queueName/:destination', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.postV2EnqueueByQueueNameByDestinationParams,
    headers: V2Model.postV2EnqueueByQueueNameByDestinationHeaders,
    body: V2Model.postV2EnqueueByQueueNameByDestinationBody,
    response: {
      200: V2Model.postV2EnqueueByQueueNameByDestinationResponse200,
      400: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Messages'],
      summary: 'Enqueue a Message',
      description: 'Enqueue a message to the specified queue',
      operationId: 'postV2EnqueueByQueueNameByDestination',
    },
  })
  .post('/v2/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.postV2BatchBody,
    response: { 200: V2Model.postV2BatchResponse200, 400: 'Error' },
    detail: {
      tags: ['Messages'],
      summary: 'Batch Messages',
      description: 'Send multiple messages in a single request',
      operationId: 'postV2Batch',
    },
  })
  .get('/v2/messages/:messageId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getV2MessagesByMessageIdParams,
    response: { 200: 'Message', 404: 'Error' },
    detail: {
      tags: ['Messages'],
      summary: 'Get a Message',
      description: 'Retrieve details of a specific message',
      operationId: 'getV2MessagesByMessageId',
    },
  })
  .delete('/v2/messages/:messageId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteV2MessagesByMessageIdParams,
    response: { 202: V2Model.deleteV2MessagesByMessageIdResponse202, 404: 'Error' },
    detail: {
      tags: ['Messages'],
      summary: 'Cancel a Message',
      description: 'Cancel a pending message',
      operationId: 'deleteV2MessagesByMessageId',
    },
  })
  .post('/v2/messages/:messageId/retry', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.postV2MessagesByMessageIdRetryParams,
    response: { 200: t.Void(), 400: 'Error', 404: 'Error' },
    detail: {
      tags: ['Messages'],
      summary: 'Retry a Message Now',
      description:
        'Deliver a delayed message, or a message waiting for its next retry, immediately',
      operationId: 'postV2MessagesByMessageIdRetry',
    },
  })
  .delete('/v2/messages', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.deleteV2MessagesQuery,
    response: {
      202: V2Model.deleteV2MessagesResponse202,
      400: 'Error',
      412: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Messages'],
      summary: 'Bulk Cancel Messages',
      description: 'Delete all pending messages',
      operationId: 'deleteV2Messages',
    },
  })
  .get('/v2/bulkActions', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getV2BulkActionsQuery,
    response: { 200: V2Model.getV2BulkActionsResponse200, 400: 'Error' },
    detail: {
      tags: ['Bulk Actions'],
      summary: 'List Bulk Actions',
      description: 'List the bulk actions created by filter-based message cancels',
      operationId: 'getV2BulkActions',
    },
  })
  .get('/v2/bulkActions/:actionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getV2BulkActionsByActionIdParams,
    response: { 200: 'BulkAction', 404: 'Error' },
    detail: {
      tags: ['Bulk Actions'],
      summary: 'Get a Bulk Action',
      description: 'Retrieve the details and progress of a bulk action',
      operationId: 'getV2BulkActionsByActionId',
    },
  })
  .get('/v2/queues', () => { throw new Error('Not implemented') }, {
    response: { 200: V2Model.getV2QueuesResponse200 },
    detail: {
      tags: ['Queues'],
      summary: 'List Queues',
      description: 'List all your queues',
      operationId: 'getV2Queues',
    },
  })
  .post('/v2/queues', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.postV2QueuesBody,
    response: { 200: t.Void(), 400: 'Error', 412: 'Error' },
    detail: {
      tags: ['Queues'],
      summary: 'Upsert a Queue',
      description: 'Updates or creates a queue',
      operationId: 'postV2Queues',
    },
  })
  .get('/v2/queues/:queueName', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getV2QueuesByQueueNameParams,
    response: { 200: 'Queue', 400: 'Error', 404: 'Error' },
    detail: {
      tags: ['Queues'],
      summary: 'Get a Queue',
      description: 'Get details of a specific queue',
      operationId: 'getV2QueuesByQueueName',
    },
  })
  .delete('/v2/queues/:queueName', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteV2QueuesByQueueNameParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Queues'],
      summary: 'Delete a queue',
      description: 'Deletes a queue',
      operationId: 'deleteV2QueuesByQueueName',
    },
  })
  .post('/v2/queues/:queueName/pause', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.postV2QueuesByQueueNamePauseParams,
    response: { 200: t.Void(), 400: 'Error' },
    detail: {
      tags: ['Queues'],
      summary: 'Pause Queue',
      description: 'Pause a queue to stop the delivery of enqueued messages',
      operationId: 'postV2QueuesByQueueNamePause',
    },
  })
  .post('/v2/queues/:queueName/resume', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.postV2QueuesByQueueNameResumeParams,
    response: { 200: t.Void(), 400: 'Error' },
    detail: {
      tags: ['Queues'],
      summary: 'Resume Queue',
      description: 'Resumes a queue to starts the delivery of enqueued messages',
      operationId: 'postV2QueuesByQueueNameResume',
    },
  })
  .post('/v2/schedules/:destination', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.postV2SchedulesByDestinationParams,
    headers: V2Model.postV2SchedulesByDestinationHeaders,
    body: V2Model.postV2SchedulesByDestinationBody,
    response: { 200: V2Model.postV2SchedulesByDestinationResponse200, 400: 'Error', 412: 'Error' },
    detail: {
      tags: ['Schedules'],
      summary: 'Create a Schedule',
      description: 'Create a schedule to send messages periodically',
      operationId: 'postV2SchedulesByDestination',
    },
  })
  .get('/v2/schedules', () => { throw new Error('Not implemented') }, {
    response: { 200: V2Model.getV2SchedulesResponse200 },
    detail: {
      tags: ['Schedules'],
      summary: 'List schedules',
      description: 'List all schedules',
      operationId: 'getV2Schedules',
    },
  })
  .get('/v2/schedules/:destination', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getV2SchedulesByDestinationParams,
    response: { 200: 'Schedule', 404: 'Error' },
    detail: {
      tags: ['Schedules'],
      summary: 'Get a Schedule',
      description: 'Get details of a specific schedule',
      operationId: 'getV2SchedulesByDestination',
    },
  })
  .delete('/v2/schedules/:destination', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteV2SchedulesByDestinationParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Schedules'],
      summary: 'Delete a Schedule',
      description: 'Delete a schedule',
      operationId: 'deleteV2SchedulesByDestination',
    },
  })
  .post('/v2/schedules/:destination/pause', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.postV2SchedulesByDestinationPauseParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Schedules'],
      summary: 'Pause a Schedule',
      description: 'Pause a Schedule',
      operationId: 'postV2SchedulesByDestinationPause',
    },
  })
  .post('/v2/schedules/:destination/resume', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.postV2SchedulesByDestinationResumeParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Schedules'],
      summary: 'Resume a Schedule',
      description: 'Resume a paused Schedule',
      operationId: 'postV2SchedulesByDestinationResume',
    },
  })
  .get('/v2/topics', () => { throw new Error('Not implemented') }, {
    response: { 200: V2Model.getV2TopicsResponse200 },
    detail: {
      tags: ['URL Groups'],
      summary: 'List URL Groups',
      description: 'List all your URL Groups',
      operationId: 'getV2Topics',
    },
  })
  .get('/v2/topics/:urlGroupName', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getV2TopicsByUrlGroupNameParams,
    response: { 200: 'URLGroup', 404: 'Error' },
    detail: {
      tags: ['URL Groups'],
      summary: 'Get a URL Group',
      description: 'Retrieve details of a specific URL Group',
      operationId: 'getV2TopicsByUrlGroupName',
    },
  })
  .delete('/v2/topics/:urlGroupName', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteV2TopicsByUrlGroupNameParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['URL Groups'],
      summary: 'Delete a URL Group',
      description: 'Delete a topic and all its endpoints',
      operationId: 'deleteV2TopicsByUrlGroupName',
    },
  })
  .post('/v2/topics/:urlGroupName/endpoints', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.postV2TopicsByUrlGroupNameEndpointsParams,
    body: V2Model.postV2TopicsByUrlGroupNameEndpointsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['URL Groups'],
      summary: 'Upsert URL Group and Endpoint',
      description: 'Add an endpoint to a URL Group',
      operationId: 'postV2TopicsByUrlGroupNameEndpoints',
    },
  })
  .delete('/v2/topics/:urlGroupName/endpoints', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteV2TopicsByUrlGroupNameEndpointsParams,
    body: V2Model.deleteV2TopicsByUrlGroupNameEndpointsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['URL Groups'],
      summary: 'Remove Endpoints',
      description: 'Remove one or more endpoints from a URL Group',
      operationId: 'deleteV2TopicsByUrlGroupNameEndpoints',
    },
  })
  .get('/v2/dlq', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getV2DlqQuery,
    response: { 200: V2Model.getV2DlqResponse200 },
    detail: {
      tags: ['DLQ'],
      summary: 'List DLQ messages',
      description: 'List and paginate through all messages currently in the DLQ',
      operationId: 'getV2Dlq',
    },
  })
  .delete('/v2/dlq', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.deleteV2DlqQuery,
    response: { 200: V2Model.deleteV2DlqResponse200 },
    detail: {
      tags: ['DLQ'],
      summary: 'Bulk Delete DLQ messages',
      description: 'Delete multiple messages from the DLQ',
      operationId: 'deleteV2Dlq',
    },
  })
  .get('/v2/dlq/:dlqId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getV2DlqByDlqIdParams,
    response: { 200: 'DLQMessage', 404: 'Error' },
    detail: {
      tags: ['DLQ'],
      summary: 'Get a DLQ message',
      description: 'Get a specific message from the DLQ',
      operationId: 'getV2DlqByDlqId',
    },
  })
  .delete('/v2/dlq/:dlqId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteV2DlqByDlqIdParams,
    response: { 200: t.Void(), 404: 'Error' },
    detail: {
      tags: ['DLQ'],
      summary: 'Delete a DLQ message',
      description: 'Manually remove a message from the DLQ',
      operationId: 'deleteV2DlqByDlqId',
    },
  })
  .post('/v2/dlq/retry/:dlqId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.postV2DlqRetryByDlqIdParams,
    response: { 201: 'PublishResponse', 404: 'Error' },
    detail: {
      tags: ['DLQ'],
      summary: 'Retry a DLQ message',
      description: 'Retry delivery of a message from the DLQ',
      operationId: 'postV2DlqRetryByDlqId',
    },
  })
  .post('/v2/dlq/retry', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.postV2DlqRetryQuery,
    response: { 201: V2Model.postV2DlqRetryResponse201, 404: 'Error' },
    detail: {
      tags: ['DLQ'],
      summary: 'Bulk Retry DLQ messages',
      description: 'Retry delivery of multiple messages from the DLQ',
      operationId: 'postV2DlqRetry',
    },
  })
  .get('/v2/flowControl', () => { throw new Error('Not implemented') }, {
    response: { 200: V2Model.getV2FlowControlResponse200 },
    detail: {
      tags: ['Flow Control'],
      summary: 'List Flow Control Keys',
      description: 'List all Flow Control keys',
      operationId: 'getV2FlowControl',
    },
  })
  .get('/v2/flowControl/:flowControlKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getV2FlowControlByFlowControlKeyParams,
    response: { 200: 'FlowControlKey', 404: 'Error' },
    detail: {
      tags: ['Flow Control'],
      summary: 'Get Flow Control Key',
      description: 'Get details of a specific Flow Control key',
      operationId: 'getV2FlowControlByFlowControlKey',
    },
  })
  .post('/v2/flowControl/:flowControlKey/pause', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.postV2FlowControlByFlowControlKeyPauseParams,
    response: { 200: t.Void(), 400: 'Error' },
    detail: {
      tags: ['Flow Control'],
      summary: 'Pause Flow Control Key',
      description: 'Pauses the delivery of messages associated with a specific flow-control key.',
      operationId: 'postV2FlowControlByFlowControlKeyPause',
    },
  })
  .post('/v2/flowControl/:flowControlKey/resume', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.postV2FlowControlByFlowControlKeyResumeParams,
    response: { 200: t.Void(), 400: 'Error' },
    detail: {
      tags: ['Flow Control'],
      summary: 'Resume Flow Control Key',
      description: 'Resumes the delivery of messages associated with a specific flow-control key.',
      operationId: 'postV2FlowControlByFlowControlKeyResume',
    },
  })
  .post('/v2/flowControl/:flowControlKey/pin', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.postV2FlowControlByFlowControlKeyPinParams,
    query: V2Model.postV2FlowControlByFlowControlKeyPinQuery,
    response: { 200: t.Void(), 400: 'Error' },
    detail: {
      tags: ['Flow Control'],
      summary: 'Pin Configuration for Flow Control Key',
      description: 'Pins a processing configuration for a specific flow-control key.',
      operationId: 'postV2FlowControlByFlowControlKeyPin',
    },
  })
  .post('/v2/flowControl/:flowControlKey/unpin', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.postV2FlowControlByFlowControlKeyUnpinParams,
    query: V2Model.postV2FlowControlByFlowControlKeyUnpinQuery,
    response: { 200: t.Void(), 400: 'Error' },
    detail: {
      tags: ['Flow Control'],
      summary: 'Unpin Configuration for Flow Control Key',
      description: 'Removes the pinned configuration for a specific flow-control key.',
      operationId: 'postV2FlowControlByFlowControlKeyUnpin',
    },
  })
  .post('/v2/flowControl/:flowControlKey/resetRate', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.postV2FlowControlByFlowControlKeyResetRateParams,
    response: { 200: t.Void(), 400: 'Error', 500: 'Error' },
    detail: {
      tags: ['Flow Control'],
      summary: 'Reset Rate for Flow Control Key',
      description: 'Resets the rate configuration state for a specific flow-control key.',
      operationId: 'postV2FlowControlByFlowControlKeyResetRate',
    },
  })
  .get('/v2/globalParallelism', () => { throw new Error('Not implemented') }, {
    response: { 200: V2Model.getV2GlobalParallelismResponse200 },
    detail: {
      tags: ['Flow Control'],
      summary: 'Get Global Parallelism',
      description: 'Returns the current global parallelism usage across all flow control keys',
      operationId: 'getV2GlobalParallelism',
    },
  })
  .get('/v2/keys', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SigningKeys' },
    detail: {
      tags: ['Signing Keys'],
      summary: 'Get Signing Keys',
      description: 'Retrieve your current and next signing keys',
      operationId: 'getV2Keys',
    },
  })
  .post('/v2/keys/rotate', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SigningKeys' },
    detail: {
      tags: ['Signing Keys'],
      summary: 'Rotate Signing Keys',
      description: 'Rotate your signing keys',
      operationId: 'postV2KeysRotate',
    },
  })
  .get('/v2/logs', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getV2LogsQuery,
    response: { 200: V2Model.getV2LogsResponse200 },
    detail: {
      tags: ['Logs'],
      summary: 'List Logs',
      description: 'Paginate through logs of published messages',
      operationId: 'getV2Logs',
    },
  })

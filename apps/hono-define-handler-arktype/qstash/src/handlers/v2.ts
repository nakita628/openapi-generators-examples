import { Hono } from 'hono'
import {
  postV2PublishDestinationHandler,
  postV2EnqueueQueueNameDestinationHandler,
  postV2BatchHandler,
  getV2MessagesMessageIdHandler,
  deleteV2MessagesMessageIdHandler,
  postV2MessagesMessageIdRetryHandler,
  deleteV2MessagesHandler,
  getV2BulkActionsHandler,
  getV2BulkActionsActionIdHandler,
  getV2QueuesHandler,
  postV2QueuesHandler,
  getV2QueuesQueueNameHandler,
  deleteV2QueuesQueueNameHandler,
  postV2QueuesQueueNamePauseHandler,
  postV2QueuesQueueNameResumeHandler,
  postV2SchedulesDestinationHandler,
  getV2SchedulesHandler,
  getV2SchedulesScheduleIdHandler,
  deleteV2SchedulesScheduleIdHandler,
  postV2SchedulesScheduleIdPauseHandler,
  postV2SchedulesScheduleIdResumeHandler,
  getV2TopicsHandler,
  getV2TopicsUrlGroupNameHandler,
  deleteV2TopicsUrlGroupNameHandler,
  postV2TopicsUrlGroupNameEndpointsHandler,
  deleteV2TopicsUrlGroupNameEndpointsHandler,
  getV2DlqHandler,
  deleteV2DlqHandler,
  getV2DlqDlqIdHandler,
  deleteV2DlqDlqIdHandler,
  postV2DlqRetryDlqIdHandler,
  postV2DlqRetryHandler,
  getV2FlowControlHandler,
  getV2FlowControlFlowControlKeyHandler,
  postV2FlowControlFlowControlKeyPauseHandler,
  postV2FlowControlFlowControlKeyResumeHandler,
  postV2FlowControlFlowControlKeyPinHandler,
  postV2FlowControlFlowControlKeyUnpinHandler,
  postV2FlowControlFlowControlKeyResetRateHandler,
  getV2GlobalParallelismHandler,
  getV2KeysHandler,
  postV2KeysRotateHandler,
  getV2LogsHandler,
} from '../routes'

export const v2Handler = new Hono()
  .post(
    '/v2/publish/:destination',
    postV2PublishDestinationHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/enqueue/:queueName/:destination',
    postV2EnqueueQueueNameDestinationHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/batch',
    postV2BatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/messages/:messageId',
    getV2MessagesMessageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/messages/:messageId',
    deleteV2MessagesMessageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/messages/:messageId/retry',
    postV2MessagesMessageIdRetryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/messages',
    deleteV2MessagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/bulkActions',
    getV2BulkActionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/bulkActions/:actionId',
    getV2BulkActionsActionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/queues',
    getV2QueuesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/queues',
    postV2QueuesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/queues/:queueName',
    getV2QueuesQueueNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/queues/:queueName',
    deleteV2QueuesQueueNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/queues/:queueName/pause',
    postV2QueuesQueueNamePauseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/queues/:queueName/resume',
    postV2QueuesQueueNameResumeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/schedules/:destination',
    postV2SchedulesDestinationHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/schedules',
    getV2SchedulesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/schedules/:scheduleId',
    getV2SchedulesScheduleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/schedules/:scheduleId',
    deleteV2SchedulesScheduleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/schedules/:scheduleId/pause',
    postV2SchedulesScheduleIdPauseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/schedules/:scheduleId/resume',
    postV2SchedulesScheduleIdResumeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/topics',
    getV2TopicsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/topics/:urlGroupName',
    getV2TopicsUrlGroupNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/topics/:urlGroupName',
    deleteV2TopicsUrlGroupNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/topics/:urlGroupName/endpoints',
    postV2TopicsUrlGroupNameEndpointsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/topics/:urlGroupName/endpoints',
    deleteV2TopicsUrlGroupNameEndpointsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/dlq',
    getV2DlqHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/dlq',
    deleteV2DlqHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/dlq/:dlqId',
    getV2DlqDlqIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/dlq/:dlqId',
    deleteV2DlqDlqIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/dlq/retry/:dlqId',
    postV2DlqRetryDlqIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/dlq/retry',
    postV2DlqRetryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/flowControl',
    getV2FlowControlHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/flowControl/:flowControlKey',
    getV2FlowControlFlowControlKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/flowControl/:flowControlKey/pause',
    postV2FlowControlFlowControlKeyPauseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/flowControl/:flowControlKey/resume',
    postV2FlowControlFlowControlKeyResumeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/flowControl/:flowControlKey/pin',
    postV2FlowControlFlowControlKeyPinHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/flowControl/:flowControlKey/unpin',
    postV2FlowControlFlowControlKeyUnpinHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/flowControl/:flowControlKey/resetRate',
    postV2FlowControlFlowControlKeyResetRateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/globalParallelism',
    getV2GlobalParallelismHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/keys',
    getV2KeysHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/keys/rotate',
    postV2KeysRotateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/logs',
    getV2LogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )

import { Hono } from 'hono'
import {
  postV2TriggerWorkflowUrlHandler,
  postV2BatchTriggerHandler,
  deleteV2WorkflowsRunsWorkflowRunIdHandler,
  deleteV2WorkflowsRunsHandler,
  postV2MessagesMessageIdRetryHandler,
  getV2WorkflowsBulkActionsHandler,
  getV2WorkflowsBulkActionsActionIdHandler,
  getV2WorkflowsLogsHandler,
  getV2WorkflowsDlqHandler,
  deleteV2WorkflowsDlqHandler,
  deleteV2WorkflowsDlqBulkHandler,
  postV2WorkflowsDlqResumeBulkHandler,
  postV2WorkflowsDlqRestartBulkHandler,
  deleteV2WorkflowsDlqMultiHandler,
  getV2WorkflowsDlqDlqIdHandler,
  deleteV2WorkflowsDlqDlqIdHandler,
  postV2WorkflowsDlqResumeMultiHandler,
  postV2WorkflowsDlqResumeDlqIdHandler,
  postV2WorkflowsDlqResumeHandler,
  postV2WorkflowsDlqRestartMultiHandler,
  postV2WorkflowsDlqRestartDlqIdHandler,
  postV2WorkflowsDlqRestartHandler,
  postV2WorkflowsDlqCallbackDlqIdHandler,
  deleteV2WorkflowsDlqCallbackDlqIdHandler,
  getV2FlowControlHandler,
  getV2FlowControlFlowControlKeyHandler,
  postV2FlowControlFlowControlKeyPauseHandler,
  postV2FlowControlFlowControlKeyResumeHandler,
  postV2FlowControlFlowControlKeyPinHandler,
  postV2FlowControlFlowControlKeyUnpinHandler,
  postV2FlowControlFlowControlKeyResetRateHandler,
  getV2GlobalParallelismHandler,
  getV2KeysHandler,
  getV2KeysRotateHandler,
  postV2KeysRotateHandler,
  postV2NotifyEventIdHandler,
  postV2NotifyWorkflowRunIdEventIdHandler,
  getV2WaitersEventIdHandler,
} from '../routes'

export const v2Handler = new Hono()
  .post(
    '/v2/trigger/:workflowUrl',
    postV2TriggerWorkflowUrlHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/batch/trigger',
    postV2BatchTriggerHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/workflows/runs/:workflowRunId',
    deleteV2WorkflowsRunsWorkflowRunIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/workflows/runs',
    deleteV2WorkflowsRunsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/messages/:messageId/retry',
    postV2MessagesMessageIdRetryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/workflows/bulkActions',
    getV2WorkflowsBulkActionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/workflows/bulkActions/:actionId',
    getV2WorkflowsBulkActionsActionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/workflows/logs',
    getV2WorkflowsLogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/workflows/dlq',
    getV2WorkflowsDlqHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/workflows/dlq',
    deleteV2WorkflowsDlqHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/workflows/dlq/bulk',
    deleteV2WorkflowsDlqBulkHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/workflows/dlq/resume/bulk',
    postV2WorkflowsDlqResumeBulkHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/workflows/dlq/restart/bulk',
    postV2WorkflowsDlqRestartBulkHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/workflows/dlq/multi',
    deleteV2WorkflowsDlqMultiHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/workflows/dlq/:dlqId',
    getV2WorkflowsDlqDlqIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/workflows/dlq/:dlqId',
    deleteV2WorkflowsDlqDlqIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/workflows/dlq/resume/multi',
    postV2WorkflowsDlqResumeMultiHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/workflows/dlq/resume/:dlqId',
    postV2WorkflowsDlqResumeDlqIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/workflows/dlq/resume',
    postV2WorkflowsDlqResumeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/workflows/dlq/restart/multi',
    postV2WorkflowsDlqRestartMultiHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/workflows/dlq/restart/:dlqId',
    postV2WorkflowsDlqRestartDlqIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/workflows/dlq/restart',
    postV2WorkflowsDlqRestartHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/workflows/dlq/callback/:dlqId',
    postV2WorkflowsDlqCallbackDlqIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/workflows/dlq/callback/:dlqId',
    deleteV2WorkflowsDlqCallbackDlqIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
  .get(
    '/v2/keys/rotate',
    getV2KeysRotateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/keys/rotate',
    postV2KeysRotateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/notify/:eventId',
    postV2NotifyEventIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/notify/:workflowRunId/:eventId',
    postV2NotifyWorkflowRunIdEventIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/waiters/:eventId',
    getV2WaitersEventIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )

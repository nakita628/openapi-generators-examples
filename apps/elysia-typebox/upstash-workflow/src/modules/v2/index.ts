import { Elysia, t } from 'elysia'
import {
  BulkActionSchema,
  DLQBulkActionCreatedSchema,
  DLQMultipleIdsRequestSchema,
  DLQMultipleWorkflowResponseSchema,
  ErrorSchema,
  FailureFunctionSchema,
  FlowControlKeySchema,
  GroupedStepsSchema,
  InvokerContextSchema,
  NotifyResponseSchema,
  SigningKeysSchema,
  StepInfoSchema,
  WaiterSchema,
  WorkflowDLQMessageSchema,
  WorkflowRunSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    BulkAction: BulkActionSchema,
    DLQBulkActionCreated: DLQBulkActionCreatedSchema,
    DLQMultipleIdsRequest: DLQMultipleIdsRequestSchema,
    DLQMultipleWorkflowResponse: DLQMultipleWorkflowResponseSchema,
    Error: ErrorSchema,
    FailureFunction: FailureFunctionSchema,
    FlowControlKey: FlowControlKeySchema,
    GroupedSteps: GroupedStepsSchema,
    InvokerContext: InvokerContextSchema,
    NotifyResponse: NotifyResponseSchema,
    SigningKeys: SigningKeysSchema,
    StepInfo: StepInfoSchema,
    Waiter: WaiterSchema,
    WorkflowDLQMessage: WorkflowDLQMessageSchema,
    WorkflowRun: WorkflowRunSchema,
  })
  .post('/v2/trigger/:workflowUrl', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.postV2TriggerByWorkflowUrlParams,
    headers: V2Model.postV2TriggerByWorkflowUrlHeaders,
    body: V2Model.postV2TriggerByWorkflowUrlBody,
    response: {
      200: V2Model.postV2TriggerByWorkflowUrlResponse200,
      400: 'Error',
      401: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Runs'],
      summary: 'Trigger Workflow Run',
      description: 'Start a new workflow run.',
      operationId: 'postV2TriggerByWorkflowUrl',
    },
  })
  .post('/v2/batch/trigger', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.postV2BatchTriggerBody,
    response: {
      201: V2Model.postV2BatchTriggerResponse201,
      400: 'Error',
      401: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Runs'],
      summary: 'Batch Trigger Workflow Runs',
      description: 'Start multiple workflow runs in a single request.',
      operationId: 'postV2BatchTrigger',
    },
  })
  .delete('/v2/workflows/runs/:workflowRunId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteV2WorkflowsRunsByWorkflowRunIdParams,
    response: { 200: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Runs'],
      summary: 'Cancel Workflow Run',
      description: 'Cancel an ongoing workflow run.',
      operationId: 'deleteV2WorkflowsRunsByWorkflowRunId',
    },
  })
  .delete('/v2/workflows/runs', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.deleteV2WorkflowsRunsQuery,
    response: {
      200: V2Model.deleteV2WorkflowsRunsResponse200,
      400: 'Error',
      412: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Runs'],
      summary: 'Bulk Cancel Workflow Runs',
      description: 'Cancel all matching workflow runs.',
      operationId: 'deleteV2WorkflowsRuns',
    },
  })
  .post('/v2/messages/:messageId/retry', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.postV2MessagesByMessageIdRetryParams,
    response: { 200: t.Void(), 400: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Runs'],
      summary: 'Retry a Step Now',
      description: 'Execute a workflow step that is waiting for its next retry immediately',
      operationId: 'postV2MessagesByMessageIdRetry',
    },
  })
  .get('/v2/workflows/bulkActions', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getV2WorkflowsBulkActionsQuery,
    response: { 200: V2Model.getV2WorkflowsBulkActionsResponse200, 400: 'Error' },
    detail: {
      tags: ['Bulk Actions'],
      summary: 'List Bulk Actions',
      description: 'List all created bulk actions',
      operationId: 'getV2WorkflowsBulkActions',
    },
  })
  .get('/v2/workflows/bulkActions/:actionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getV2WorkflowsBulkActionsByActionIdParams,
    response: { 200: 'BulkAction', 404: 'Error' },
    detail: {
      tags: ['Bulk Actions'],
      summary: 'Get a Bulk Action',
      description: 'Retrieve the details and progress of a bulk action',
      operationId: 'getV2WorkflowsBulkActionsByActionId',
    },
  })
  .get('/v2/workflows/logs', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getV2WorkflowsLogsQuery,
    response: {
      200: V2Model.getV2WorkflowsLogsResponse200,
      400: 'Error',
      401: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Logs'],
      summary: 'List Workflow Run Logs',
      description:
        'List and filter workflow runs with their state, completed and in-progress steps, and step details.',
      operationId: 'getV2WorkflowsLogs',
    },
  })
  .get('/v2/workflows/dlq', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getV2WorkflowsDlqQuery,
    response: {
      200: V2Model.getV2WorkflowsDlqResponse200,
      400: 'Error',
      401: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['DLQ'],
      summary: 'List Failed Workflow Runs',
      description:
        'List and paginate through all failed workflow runs currently in the DLQ.\n\nFailed workflows end up in the DLQ after exhausting all retry attempts. You can filter,\npaginate, and inspect these failures to understand what went wrong and decide whether to\nresume, restart, or delete them.\n',
      operationId: 'getV2WorkflowsDlq',
    },
  })
  .delete('/v2/workflows/dlq', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.deleteV2WorkflowsDlqQuery,
    response: {
      200: V2Model.deleteV2WorkflowsDlqResponse200,
      400: 'Error',
      401: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['DLQ'],
      summary: 'Delete Sync Bulk',
      description:
        'Delete multiple failed workflow runs from the DLQ.\n\nWhen a workflow run fails, it is moved to the DLQ. You can manually remove a failed workflow run from the DLQ using this endpoint. This is useful for cleaning up failed runs that you no longer wish to retry or analyze.\n',
      operationId: 'deleteV2WorkflowsDlq',
    },
  })
  .delete('/v2/workflows/dlq/bulk', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.deleteV2WorkflowsDlqBulkQuery,
    response: { 200: 'DLQBulkActionCreated', 412: 'Error' },
    detail: {
      tags: ['DLQ'],
      summary: 'Delete Async Bulk',
      description:
        'Create a bulk action that deletes every failed workflow run matching the query filters.',
      operationId: 'deleteV2WorkflowsDlqBulk',
    },
  })
  .post('/v2/workflows/dlq/resume/bulk', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.postV2WorkflowsDlqResumeBulkQuery,
    headers: V2Model.postV2WorkflowsDlqResumeBulkHeaders,
    response: { 200: 'DLQBulkActionCreated', 412: 'Error' },
    detail: {
      tags: ['DLQ'],
      summary: 'Resume Async Bulk',
      description:
        'Create a bulk action that resumes every failed workflow run matching the query filters. Omit all filters to resume the entire Workflow DLQ.',
      operationId: 'postV2WorkflowsDlqResumeBulk',
    },
  })
  .post('/v2/workflows/dlq/restart/bulk', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.postV2WorkflowsDlqRestartBulkQuery,
    headers: V2Model.postV2WorkflowsDlqRestartBulkHeaders,
    response: { 200: 'DLQBulkActionCreated', 412: 'Error' },
    detail: {
      tags: ['DLQ'],
      summary: 'Restart Async Bulk',
      description:
        'Create a bulk action that restarts every failed workflow run matching the query filters.',
      operationId: 'postV2WorkflowsDlqRestartBulk',
    },
  })
  .delete('/v2/workflows/dlq/multi', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.deleteV2WorkflowsDlqMultiQuery,
    body: 'DLQMultipleIdsRequest',
    response: { 200: V2Model.deleteV2WorkflowsDlqMultiResponse200, 400: 'Error' },
    detail: {
      tags: ['DLQ'],
      summary: 'Delete Multiple IDs',
      description:
        'Delete only the supplied DLQ entries. Provide at least one `dlqId` in the JSON body or, if the body is empty, in the query string. A JSON body takes precedence over query parameters.',
      operationId: 'deleteV2WorkflowsDlqMulti',
    },
  })
  .get('/v2/workflows/dlq/:dlqId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getV2WorkflowsDlqByDlqIdParams,
    response: { 200: 'WorkflowDLQMessage', 400: 'Error', 401: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['DLQ'],
      summary: 'Get Failed Workflow Run',
      description: 'Get details of a specific failed workflow run from the DLQ.\n',
      operationId: 'getV2WorkflowsDlqByDlqId',
    },
  })
  .delete('/v2/workflows/dlq/:dlqId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteV2WorkflowsDlqByDlqIdParams,
    response: { 200: t.Void(), 400: 'Error', 401: 'Error', 404: t.Void(), 500: 'Error' },
    detail: {
      tags: ['DLQ'],
      summary: 'Delete Single ID',
      description:
        'Delete a specific failed workflow run from the DLQ.\n\nUse this endpoint to remove a workflow from the DLQ after you have addressed the issue\nor determined that the workflow should not be retried.\n',
      operationId: 'deleteV2WorkflowsDlqByDlqId',
    },
  })
  .post('/v2/workflows/dlq/resume/multi', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.postV2WorkflowsDlqResumeMultiQuery,
    headers: V2Model.postV2WorkflowsDlqResumeMultiHeaders,
    body: 'DLQMultipleIdsRequest',
    response: { 200: 'DLQMultipleWorkflowResponse', 400: 'Error', 404: 'Error' },
    detail: {
      tags: ['DLQ'],
      summary: 'Resume Multiple IDs',
      description:
        'Resume the supplied failed Workflow runs from their failed steps. Provide at least one `dlqId` in the JSON body or, if the body is empty, in the query string. A JSON body takes precedence over query parameters. Non-Workflow DLQ entries are skipped.',
      operationId: 'postV2WorkflowsDlqResumeMulti',
    },
  })
  .post('/v2/workflows/dlq/resume/:dlqId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.postV2WorkflowsDlqResumeByDlqIdParams,
    headers: V2Model.postV2WorkflowsDlqResumeByDlqIdHeaders,
    response: {
      200: V2Model.postV2WorkflowsDlqResumeByDlqIdResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['DLQ'],
      summary: 'Resume Single ID',
      description:
        'Resume a failed workflow run from the DLQ at the step where it failed, without re-running completed steps.',
      operationId: 'postV2WorkflowsDlqResumeByDlqId',
    },
  })
  .post('/v2/workflows/dlq/resume', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.postV2WorkflowsDlqResumeQuery,
    headers: V2Model.postV2WorkflowsDlqResumeHeaders,
    response: {
      200: V2Model.postV2WorkflowsDlqResumeResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['DLQ'],
      summary: 'Resume Sync Bulk',
      description:
        "When a workflow run fails, it's automatically moved to the DLQ (Dead Letter Queue) where it can be analyzed and resumed. \n  The resume feature allows you to continue a failed workflow run from exactly where it failed, without re-executing successfully completed steps.\n\n  This is particularly useful for long-running workflows where you don't want to lose progress from successful steps when a single step fails.\n\n  When a workflow is resumed, it continues execution from the last failed step. A new workflow run ID is generated,\n  but the workflow maintains the state and results from previously completed steps.\n\n  This request processes one page and returns a cursor for the next page. For all matching runs in a bulk action, use [Async Bulk](/workflow/api-reference/dlq/resume/resume-bulk-action).\n  <Note>\n    You can make changes to the workflow code as long as these changes come after the failed steps. \n    However, making changes before the failed step will break the code and is not allowed.\n\n    For more details, check out [Handle workflow route code changes](/workflow/howto/changes) page.\n  </Note>\n",
      operationId: 'postV2WorkflowsDlqResume',
    },
  })
  .post('/v2/workflows/dlq/restart/multi', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.postV2WorkflowsDlqRestartMultiQuery,
    headers: V2Model.postV2WorkflowsDlqRestartMultiHeaders,
    body: 'DLQMultipleIdsRequest',
    response: { 200: 'DLQMultipleWorkflowResponse', 400: 'Error', 404: 'Error' },
    detail: {
      tags: ['DLQ'],
      summary: 'Restart Multiple IDs',
      description:
        'Restart the supplied failed Workflow runs from their first steps. Provide at least one `dlqId` in the JSON body or, if the body is empty, in the query string. A JSON body takes precedence over query parameters. Non-Workflow DLQ entries are skipped.',
      operationId: 'postV2WorkflowsDlqRestartMulti',
    },
  })
  .post('/v2/workflows/dlq/restart/:dlqId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.postV2WorkflowsDlqRestartByDlqIdParams,
    headers: V2Model.postV2WorkflowsDlqRestartByDlqIdHeaders,
    response: {
      200: V2Model.postV2WorkflowsDlqRestartByDlqIdResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['DLQ'],
      summary: 'Restart Single ID',
      description:
        'Restart a failed workflow run from the DLQ. The workflow will start from the beginning.\n\nUnlike resume, which continues from where the workflow failed, restart executes the entire workflow\nfrom the first step. A new workflow run ID is generated and all steps will be executed again.\n',
      operationId: 'postV2WorkflowsDlqRestartByDlqId',
    },
  })
  .post('/v2/workflows/dlq/restart', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.postV2WorkflowsDlqRestartQuery,
    headers: V2Model.postV2WorkflowsDlqRestartHeaders,
    response: {
      200: V2Model.postV2WorkflowsDlqRestartResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['DLQ'],
      summary: 'Restart Sync Bulk',
      description:
        'Restart multiple failed workflow runs from the DLQ. Each workflow will start from the beginning.\n\nUnlike resume, which continues from where workflows failed, restart executes the entire workflows\nfrom the first step. New workflow run IDs are generated and all steps will be executed again.\n\nA maximum of 50 workflow runs can be restarted per request. If more runs are available, a cursor is returned, which can be used in subsequent requests to continue the operation. When no cursor is returned, all entries have been processed.\nEach restarted workflow run is assigned a new random Run ID.\nFor all matching runs in a bulk action, use [Async Bulk](/workflow/api-reference/dlq/restart/restart-bulk-action).\nTo restart specific entries, use [Multiple IDs](/workflow/api-reference/dlq/restart/restart-list-of-ids).\n',
      operationId: 'postV2WorkflowsDlqRestart',
    },
  })
  .post('/v2/workflows/dlq/callback/:dlqId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.postV2WorkflowsDlqCallbackByDlqIdParams,
    response: {
      200: V2Model.postV2WorkflowsDlqCallbackByDlqIdResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['DLQ'],
      summary: 'Retry Failure Callback',
      operationId: 'postV2WorkflowsDlqCallbackByDlqId',
    },
  })
  .delete('/v2/workflows/dlq/callback/:dlqId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteV2WorkflowsDlqCallbackByDlqIdParams,
    response: { 302: t.Void(), 400: 'Error', 401: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['DLQ'],
      summary: 'Cancel In-Progress Failure Callback',
      operationId: 'deleteV2WorkflowsDlqCallbackByDlqId',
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
  .get('/v2/keys/rotate', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getV2KeysRotateParams,
    response: { 200: 'FlowControlKey', 400: 'Error', 401: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Flow Control'],
      summary: 'Get Flow Control Key',
      description:
        'Get details of a specific Flow Control key.\n\nFlow Control keys are used to manage concurrency and rate limiting for workflow steps.\nThis endpoint returns the current waitlist size for the specified flow control key,\nwhich indicates how many workflow steps are currently waiting due to flow control constraints.\n',
      operationId: 'getV2KeysRotate',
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
  .post('/v2/notify/:workflowRunId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.postV2NotifyByWorkflowRunIdParams,
    body: V2Model.postV2NotifyByWorkflowRunIdBody,
    response: {
      201: V2Model.postV2NotifyByWorkflowRunIdResponse201,
      400: 'Error',
      401: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Notify'],
      summary: 'Notify Event',
      description:
        'Notify an event to all waiters listening for that event ID.\n\nThis endpoint broadcasts an event to all active waiters that are waiting for the specified event.\nEach waiting workflow step receives the event data and continues execution.\n\n**Important:** This is an "unsafe notify" operation - if there are no active waiters when the\nnotification is sent, the event is lost and will not be delivered later. For guaranteed delivery\nwithin a specific workflow run, use the `/v2/notify/{workflowRunId}/{eventId}` endpoint instead.\n',
      operationId: 'postV2NotifyByWorkflowRunId',
    },
  })
  .post('/v2/notify/:workflowRunId/:eventId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.postV2NotifyByWorkflowRunIdByEventIdParams,
    body: V2Model.postV2NotifyByWorkflowRunIdByEventIdBody,
    response: { 201: 'NotifyResponse', 400: 'Error', 401: 'Error', 429: 'Error', 500: 'Error' },
    detail: {
      tags: ['Notify'],
      summary: 'Notify Workflow Run Event',
      description:
        'Notify an event to a specific workflow run\'s waiters.\n\nThis endpoint sends an event notification to waiters within a specific workflow run.\nUnlike the general notify endpoint, this uses a "safe notify" mechanism that guarantees\ndelivery even if no waiter is currently active.\n\n**Safe Notify Behavior:**\n- If a waiter is currently active, it receives the notification immediately\n- If no waiter is active, the notification is saved in the database\n- When a waiter becomes active later, it will consume the saved notification\n- This ensures events are never lost due to timing issues\n',
      operationId: 'postV2NotifyByWorkflowRunIdByEventId',
    },
  })
  .get('/v2/waiters/:eventId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getV2WaitersByEventIdParams,
    response: {
      200: V2Model.getV2WaitersByEventIdResponse200,
      400: 'Error',
      401: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Notify'],
      summary: 'List Waiters',
      description:
        'List all active waiters for a specific event ID.\n\nReturns information about all workflow runs that are currently waiting for the specified event.\n',
      operationId: 'getV2WaitersByEventId',
    },
  })

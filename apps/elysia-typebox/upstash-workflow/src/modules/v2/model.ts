import { t, type UnwrapSchema } from 'elysia'
import {
  BulkActionSchema,
  FlowControlKeySchema,
  NotifyResponseSchema,
  WaiterSchema,
  WorkflowDLQMessageSchema,
  WorkflowRunSchema,
} from '../../components/schemas'

export const V2Model = {
  postV2TriggerByWorkflowUrlParams: t.Object({ workflowUrl: t.String() }),
  postV2TriggerByWorkflowUrlHeaders: t.Object({
    'upstash-workflow-runid': t.Optional(t.String()),
    'upstash-forward-*': t.Optional(t.String()),
    'upstash-retries': t.Optional(t.Integer({ maximum: 9007199254740991, default: 3 })),
    'upstash-delay': t.Optional(t.String({ examples: ['50s', '1d10h30m', '10h', '1d'] })),
    'upstash-not-before': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'upstash-label': t.Optional(t.String()),
    'upstash-flow-control-key': t.Optional(t.String()),
    'upstash-flow-control-value': t.Optional(t.String()),
    'upstash-failure-callback': t.Optional(t.String()),
    'upstash-failure-callback-forward-*': t.Optional(t.String()),
    'upstash-retry-delay': t.Optional(t.String()),
  }),
  postV2TriggerByWorkflowUrlBody: t.Object({}),
  postV2TriggerByWorkflowUrlResponse200: t.Object({
    workflowRunId: t.Optional(t.String({ description: 'The ID of the triggered workflow run.' })),
    workflowCreatedAt: t.Optional(
      t.Number({
        format: 'date-time',
        description: 'The timestamp when the workflow run was created.',
      }),
    ),
  }),
  postV2BatchTriggerBody: t.Array(
    t.Object({
      destination: t.String({ description: 'The URL of the workflow to trigger.' }),
      body: t.Optional(
        t.String({
          description:
            'The raw request payload passed to the workflow endpoint as is. You can access it via request payload parameter on the context object.',
        }),
      ),
      headers: t.Optional(
        t.Record(t.String(), t.String(), {
          description:
            'HTTP headers to forward to the workflow. You can pass any headers supported in the single trigger API.',
        }),
      ),
    }),
  ),
  postV2BatchTriggerResponse201: t.Array(
    t.Object({
      workflowRunId: t.Optional(t.String({ description: 'The ID of the triggered workflow run.' })),
      workflowCreatedAt: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'The unix timestamp in milliseconds when the workflow run was created.',
        }),
      ),
      deduplicated: t.Optional(
        t.Boolean({
          description:
            'Whether the workflow run was deduplicated (i.e. a run with the same ID already existed and a new one was not created).',
        }),
      ),
    }),
  ),
  deleteV2WorkflowsRunsByWorkflowRunIdParams: t.Object({ workflowRunId: t.String() }),
  deleteV2WorkflowsRunsQuery: t.Object({
    workflowRunIds: t.Optional(t.Array(t.String())),
    workflowUrl: t.Optional(t.Array(t.String())),
    workflowUrlExactMatch: t.Optional(t.Boolean({ default: false })),
    fromDate: t.Optional(t.Number({ format: 'date-time' })),
    toDate: t.Optional(t.Number({ format: 'date-time' })),
    callerIp: t.Optional(t.Array(t.String())),
    flowControlKey: t.Optional(t.Array(t.String())),
    label: t.Optional(t.Array(t.String())),
    host: t.Optional(t.Array(t.String())),
    path: t.Optional(t.Array(t.String())),
    async: t.Optional(t.Boolean({ default: false })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  deleteV2WorkflowsRunsResponse200: t.Object({
    cancelled: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'When cancelling by `workflowRunIds`, the number of workflow runs cancelled.\n\nFor filter-based cancels, the number of in-progress workflow runs that matched the filters when the request was accepted.\n',
      }),
    ),
    actionId: t.Optional(
      t.String({
        description:
          'The ID of the bulk action. Only returned for filter-based cancels with `async=true`.',
      }),
    ),
  }),
  postV2MessagesByMessageIdRetryParams: t.Object({ messageId: t.String() }),
  getV2WorkflowsBulkActionsQuery: t.Object({
    cursor: t.Optional(t.String()),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    state: t.Optional(t.UnionEnum(['IN_PROGRESS', 'FINISHED'], { default: undefined })),
  }),
  getV2WorkflowsBulkActionsResponse200: t.Object({
    bulkActions: t.Optional(t.Array(BulkActionSchema)),
    cursor: t.Optional(
      t.String({
        description:
          'A cursor which you can use in subsequent requests to paginate through all bulk actions.\nIf no cursor is returned, you have reached the end of the bulk actions.\n',
      }),
    ),
  }),
  getV2WorkflowsBulkActionsByActionIdParams: t.Object({ actionId: t.String() }),
  getV2WorkflowsLogsQuery: t.Object({
    cursor: t.Optional(t.String()),
    workflowUrl: t.Optional(t.String()),
    workflowRunId: t.Optional(t.String()),
    workflowCreatedAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    workflowRuns: t.Optional(t.String()),
    state: t.Optional(t.String()),
    fromDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    toDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 1000, default: 1000 })),
    trimBody: t.Optional(t.Integer({ maximum: 9007199254740991, default: -1 })),
    label: t.Optional(t.Array(t.String())),
    flowControlKey: t.Optional(t.String()),
    callerIp: t.Optional(t.String()),
  }),
  getV2WorkflowsLogsResponse200: t.Object({
    cursor: t.Optional(
      t.String({ description: 'Pagination cursor for the next page. Empty if no more results.' }),
    ),
    runs: t.Optional(
      t.Array(WorkflowRunSchema, {
        description: 'Array of complete workflow runs with all steps and metadata.',
      }),
    ),
  }),
  getV2WorkflowsDlqQuery: t.Object({
    cursor: t.Optional(t.String()),
    count: t.Optional(t.Integer({ maximum: 100, default: 100 })),
    fromDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    toDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    workflowUrl: t.Optional(t.Array(t.String())),
    workflowRunId: t.Optional(t.String()),
    workflowCreatedAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    label: t.Optional(t.Array(t.String())),
    failureFunctionState: t.Optional(t.Array(t.String())),
    callerIp: t.Optional(t.Array(t.String())),
    flowControlKey: t.Optional(t.Array(t.String())),
  }),
  getV2WorkflowsDlqResponse200: t.Object({
    cursor: t.Optional(
      t.String({ description: 'Pagination cursor for the next page. Empty if no more results.' }),
    ),
    messages: t.Optional(
      t.Array(WorkflowDLQMessageSchema, { description: 'Array of failed workflow messages.' }),
    ),
  }),
  deleteV2WorkflowsDlqQuery: t.Object({
    cursor: t.Optional(t.String()),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fromDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    toDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    workflowUrl: t.Optional(t.Array(t.String())),
    workflowRunId: t.Optional(t.String()),
    workflowCreatedAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    label: t.Optional(t.Array(t.String())),
    failureFunctionState: t.Optional(t.Array(t.String())),
    callerIp: t.Optional(t.Array(t.String())),
    flowControlKey: t.Optional(t.Array(t.String())),
  }),
  deleteV2WorkflowsDlqResponse200: t.Object({
    deleted: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of workflow runs that were deleted.',
      }),
    ),
    cursor: t.Optional(
      t.String({ description: 'Pagination cursor for the next batch, when more results remain.' }),
    ),
  }),
  deleteV2WorkflowsDlqBulkQuery: t.Object({
    fromDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    toDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    workflowUrl: t.Optional(t.Array(t.String())),
    workflowRunId: t.Optional(t.String()),
    workflowCreatedAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    label: t.Optional(t.Array(t.String())),
    failureFunctionState: t.Optional(t.Array(t.String())),
    callerIp: t.Optional(t.Array(t.String())),
    flowControlKey: t.Optional(t.Array(t.String())),
  }),
  postV2WorkflowsDlqResumeBulkQuery: t.Object({
    fromDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    toDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    workflowUrl: t.Optional(t.Array(t.String())),
    workflowRunId: t.Optional(t.String()),
    workflowCreatedAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    label: t.Optional(t.Array(t.String())),
    failureFunctionState: t.Optional(t.Array(t.String())),
    callerIp: t.Optional(t.Array(t.String())),
    flowControlKey: t.Optional(t.Array(t.String())),
  }),
  postV2WorkflowsDlqResumeBulkHeaders: t.Object({
    'upstash-retries': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'upstash-delay': t.Optional(t.String()),
    'upstash-retry-delay': t.Optional(t.String()),
    'upstash-flow-control-key': t.Optional(t.String()),
    'upstash-flow-control-value': t.Optional(t.String()),
    'upstash-label': t.Optional(t.String()),
    'upstash-failure-callback': t.Optional(t.String()),
  }),
  postV2WorkflowsDlqRestartBulkQuery: t.Object({
    fromDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    toDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    workflowUrl: t.Optional(t.Array(t.String())),
    workflowRunId: t.Optional(t.String()),
    workflowCreatedAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    label: t.Optional(t.Array(t.String())),
    failureFunctionState: t.Optional(t.Array(t.String())),
    callerIp: t.Optional(t.Array(t.String())),
    flowControlKey: t.Optional(t.Array(t.String())),
  }),
  postV2WorkflowsDlqRestartBulkHeaders: t.Object({
    'upstash-retries': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'upstash-delay': t.Optional(t.String()),
    'upstash-retry-delay': t.Optional(t.String()),
    'upstash-flow-control-key': t.Optional(t.String()),
    'upstash-flow-control-value': t.Optional(t.String()),
    'upstash-label': t.Optional(t.String()),
    'upstash-failure-callback': t.Optional(t.String()),
  }),
  deleteV2WorkflowsDlqMultiQuery: t.Object({
    dlqIds: t.Optional(t.Array(t.String(), { minItems: 1 })),
  }),
  deleteV2WorkflowsDlqMultiResponse200: t.Object({
    deleted: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of DLQ entries deleted.',
    }),
  }),
  getV2WorkflowsDlqByDlqIdParams: t.Object({ dlqId: t.String() }),
  deleteV2WorkflowsDlqByDlqIdParams: t.Object({ dlqId: t.String() }),
  postV2WorkflowsDlqResumeMultiQuery: t.Object({
    dlqIds: t.Optional(t.Array(t.String(), { minItems: 1 })),
  }),
  postV2WorkflowsDlqResumeMultiHeaders: t.Object({
    'upstash-retries': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'upstash-delay': t.Optional(t.String()),
    'upstash-retry-delay': t.Optional(t.String()),
    'upstash-flow-control-key': t.Optional(t.String()),
    'upstash-flow-control-value': t.Optional(t.String()),
    'upstash-label': t.Optional(t.String()),
    'upstash-failure-callback': t.Optional(t.String()),
  }),
  postV2WorkflowsDlqResumeByDlqIdParams: t.Object({ dlqId: t.String() }),
  postV2WorkflowsDlqResumeByDlqIdHeaders: t.Object({
    'upstash-retries': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'upstash-delay': t.Optional(t.String()),
    'upstash-retry-delay': t.Optional(t.String()),
    'upstash-flow-control-key': t.Optional(t.String()),
    'upstash-flow-control-value': t.Optional(t.String()),
    'upstash-label': t.Optional(t.String()),
    'upstash-failure-callback': t.Optional(t.String()),
  }),
  postV2WorkflowsDlqResumeByDlqIdResponse200: t.Object({
    workflowRunId: t.Optional(
      t.String({
        description:
          'The ID of the resumed workflow run (a new ID is generated for the resumed run).',
      }),
    ),
    workflowCreatedAt: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The timestamp when the resumed workflow run was created (Unix timestamp in milliseconds).',
      }),
    ),
  }),
  postV2WorkflowsDlqResumeQuery: t.Object({
    cursor: t.Optional(t.String()),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fromDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    toDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    workflowUrl: t.Optional(t.Array(t.String())),
    workflowRunId: t.Optional(t.String()),
    workflowCreatedAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    label: t.Optional(t.Array(t.String())),
    failureFunctionState: t.Optional(t.Array(t.String())),
    callerIp: t.Optional(t.Array(t.String())),
    flowControlKey: t.Optional(t.Array(t.String())),
  }),
  postV2WorkflowsDlqResumeHeaders: t.Object({
    'upstash-retries': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'upstash-delay': t.Optional(t.String()),
    'upstash-retry-delay': t.Optional(t.String()),
    'upstash-flow-control-key': t.Optional(t.String()),
    'upstash-flow-control-value': t.Optional(t.String()),
    'upstash-label': t.Optional(t.String()),
    'upstash-failure-callback': t.Optional(t.String()),
  }),
  postV2WorkflowsDlqResumeResponse200: t.Object({
    workflowRuns: t.Optional(
      t.Array(
        t.Object({
          workflowRunId: t.Optional(
            t.String({
              description:
                'The ID of the resumed workflow run (a new ID is generated for each resumed run).',
            }),
          ),
          workflowCreatedAt: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description:
                'The timestamp when the resumed workflow run was created (Unix timestamp in milliseconds).',
            }),
          ),
        }),
        { description: 'Array of resumed workflow runs.' },
      ),
    ),
    cursor: t.Optional(
      t.String({
        description:
          'Pagination cursor to use in subsequent requests. If empty, all matching workflows have been processed.',
      }),
    ),
  }),
  postV2WorkflowsDlqRestartMultiQuery: t.Object({
    dlqIds: t.Optional(t.Array(t.String(), { minItems: 1 })),
  }),
  postV2WorkflowsDlqRestartMultiHeaders: t.Object({
    'upstash-retries': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'upstash-delay': t.Optional(t.String()),
    'upstash-retry-delay': t.Optional(t.String()),
    'upstash-flow-control-key': t.Optional(t.String()),
    'upstash-flow-control-value': t.Optional(t.String()),
    'upstash-label': t.Optional(t.String()),
    'upstash-failure-callback': t.Optional(t.String()),
  }),
  postV2WorkflowsDlqRestartByDlqIdParams: t.Object({ dlqId: t.String() }),
  postV2WorkflowsDlqRestartByDlqIdHeaders: t.Object({
    'upstash-retries': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'upstash-delay': t.Optional(t.String()),
    'upstash-retry-delay': t.Optional(t.String()),
    'upstash-flow-control-key': t.Optional(t.String()),
    'upstash-flow-control-value': t.Optional(t.String()),
    'upstash-label': t.Optional(t.String()),
    'upstash-failure-callback': t.Optional(t.String()),
  }),
  postV2WorkflowsDlqRestartByDlqIdResponse200: t.Object({
    workflowRunId: t.Optional(
      t.String({
        description:
          'The ID of the restarted workflow run (a new ID is generated for the restarted run).',
      }),
    ),
    workflowCreatedAt: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The timestamp when the restarted workflow run was created (Unix timestamp in milliseconds).',
      }),
    ),
  }),
  postV2WorkflowsDlqRestartQuery: t.Object({
    cursor: t.Optional(t.String()),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fromDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    toDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    workflowUrl: t.Optional(t.Array(t.String())),
    workflowRunId: t.Optional(t.String()),
    workflowCreatedAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    label: t.Optional(t.Array(t.String())),
    failureFunctionState: t.Optional(t.Array(t.String())),
    callerIp: t.Optional(t.Array(t.String())),
    flowControlKey: t.Optional(t.Array(t.String())),
  }),
  postV2WorkflowsDlqRestartHeaders: t.Object({
    'upstash-retries': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'upstash-delay': t.Optional(t.String()),
    'upstash-retry-delay': t.Optional(t.String()),
    'upstash-flow-control-key': t.Optional(t.String()),
    'upstash-flow-control-value': t.Optional(t.String()),
    'upstash-label': t.Optional(t.String()),
    'upstash-failure-callback': t.Optional(t.String()),
  }),
  postV2WorkflowsDlqRestartResponse200: t.Object({
    workflowRuns: t.Optional(
      t.Array(
        t.Object({
          workflowRunId: t.Optional(
            t.String({
              description:
                'The ID of the restarted workflow run (a new ID is generated for each restarted run).',
            }),
          ),
          workflowCreatedAt: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description:
                'The timestamp when the restarted workflow run was created (Unix timestamp in milliseconds).',
            }),
          ),
        }),
        { description: 'Array of restarted workflow runs.' },
      ),
    ),
    cursor: t.Optional(
      t.String({
        description:
          'Pagination cursor to use in subsequent requests. If empty, all matching workflows have been processed.',
      }),
    ),
  }),
  postV2WorkflowsDlqCallbackByDlqIdParams: t.Object({ dlqId: t.String() }),
  postV2WorkflowsDlqCallbackByDlqIdResponse200: t.Object({
    workflowRunId: t.Optional(t.String({ description: 'The ID of the workflow run.' })),
    workflowCreatedAt: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The timestamp when the workflow run was created (Unix timestamp in milliseconds).',
      }),
    ),
  }),
  deleteV2WorkflowsDlqCallbackByDlqIdParams: t.Object({ dlqId: t.String() }),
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
  getV2KeysRotateParams: t.Object({ flowControlKey: t.String() }),
  postV2NotifyByWorkflowRunIdParams: t.Object({ workflowRunId: t.String() }),
  postV2NotifyByWorkflowRunIdBody: t.Object({}),
  postV2NotifyByWorkflowRunIdResponse201: t.Array(NotifyResponseSchema, {
    description: 'Array of notification results, one for each notified waiter.',
  }),
  postV2NotifyByWorkflowRunIdByEventIdParams: t.Object({
    workflowRunId: t.String(),
    eventId: t.String(),
  }),
  postV2NotifyByWorkflowRunIdByEventIdBody: t.Object({}),
  getV2WaitersByEventIdParams: t.Object({ eventId: t.String() }),
  getV2WaitersByEventIdResponse200: t.Array(WaiterSchema, {
    description: 'Array of waiters currently listening for this event.',
  }),
} as const

export type V2Model = { [k in keyof typeof V2Model]: UnwrapSchema<(typeof V2Model)[k]> }

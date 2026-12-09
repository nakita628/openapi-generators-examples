import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BulkActionSchema,
  DLQBulkActionCreatedSchema,
  DLQMultipleWorkflowResponseSchema,
  FlowControlKeySchema,
  NotifyResponseSchema,
  SigningKeysSchema,
  WaiterSchema,
  WorkflowDLQMessageSchema,
  WorkflowRunSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  postV2TriggerWorkflowUrl: t.procedure
    .input(type({ workflowUrl: 'string', body: type({}) }))
    .output(
      type({
        'workflowRunId?': type('string').describe('The ID of the triggered workflow run.'),
        'workflowCreatedAt?': type('number').describe(
          'The timestamp when the workflow run was created.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BatchTrigger: t.procedure
    .input(
      type(
        type({
          destination: type('string').describe('The URL of the workflow to trigger.'),
          'body?': type('string').describe(
            'The raw request payload passed to the workflow endpoint as is. You can access it via request payload parameter on the context object.',
          ),
          'headers?': type({ '[string]': 'string' }).describe(
            'HTTP headers to forward to the workflow. You can pass any headers supported in the single trigger API.',
          ),
        }),
      ).array(),
    )
    .output(
      type(
        type({
          'workflowRunId?': type('string').describe('The ID of the triggered workflow run.'),
          'workflowCreatedAt?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The unix timestamp in milliseconds when the workflow run was created.'),
          'deduplicated?': type('boolean').describe(
            'Whether the workflow run was deduplicated (i.e. a run with the same ID already existed and a new one was not created).',
          ),
        }),
      ).array(),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WorkflowsRunsWorkflowRunId: t.procedure
    .input(type({ workflowRunId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WorkflowsRuns: t.procedure
    .input(
      type({
        'workflowRunIds?': 'string[]',
        'workflowUrl?': 'string[]',
        'workflowUrlExactMatch?': 'boolean',
        'fromDate?': 'number',
        'toDate?': 'number',
        'callerIp?': 'string[]',
        'flowControlKey?': 'string[]',
        'label?': 'string[]',
        'host?': 'string[]',
        'path?': 'string[]',
        'async?': 'boolean',
        'count?': 'number.integer',
      }),
    )
    .output(
      type({
        'cancelled?': type('number.integer').describe(
          'When cancelling by `workflowRunIds`, the number of workflow runs cancelled.\n\nFor filter-based cancels, the number of in-progress workflow runs that matched the filters when the request was accepted.\n',
        ),
        'actionId?': type('string').describe(
          'The ID of the bulk action. Only returned for filter-based cancels with `async=true`.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2MessagesMessageIdRetry: t.procedure.input(type({ messageId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2WorkflowsBulkActions: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'count?': 'number.integer >= 1 & number.integer <= 1000',
        'state?': "'IN_PROGRESS' | 'FINISHED'",
      }),
    )
    .output(
      type({
        'bulkActions?': type(BulkActionSchema).array(),
        'cursor?': type('string').describe(
          'A cursor which you can use in subsequent requests to paginate through all bulk actions.\nIf no cursor is returned, you have reached the end of the bulk actions.\n',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WorkflowsBulkActionsActionId: t.procedure
    .input(type({ actionId: 'string' }))
    .output(BulkActionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WorkflowsLogs: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'workflowUrl?': 'string',
        'workflowRunId?': 'string',
        'workflowCreatedAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'workflowRuns?': 'string',
        'state?': 'string',
        'fromDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'toDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'count?': 'number.integer <= 1000',
        'trimBody?': 'number.integer',
        'label?': 'string[]',
        'flowControlKey?': 'string',
        'callerIp?': 'string',
      }),
    )
    .output(
      type({
        'cursor?': type('string').describe(
          'Pagination cursor for the next page. Empty if no more results.',
        ),
        'runs?': type(WorkflowRunSchema)
          .array()
          .describe('Array of complete workflow runs with all steps and metadata.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WorkflowsDlq: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'count?': 'number.integer <= 100',
        'fromDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'toDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'workflowUrl?': 'string[]',
        'workflowRunId?': 'string',
        'workflowCreatedAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'label?': 'string[]',
        'failureFunctionState?': 'string[]',
        'callerIp?': 'string[]',
        'flowControlKey?': 'string[]',
      }),
    )
    .output(
      type({
        'cursor?': type('string').describe(
          'Pagination cursor for the next page. Empty if no more results.',
        ),
        'messages?': type(WorkflowDLQMessageSchema)
          .array()
          .describe('Array of failed workflow messages.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WorkflowsDlq: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'count?': 'number.integer',
        'fromDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'toDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'workflowUrl?': 'string[]',
        'workflowRunId?': 'string',
        'workflowCreatedAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'label?': 'string[]',
        'failureFunctionState?': 'string[]',
        'callerIp?': 'string[]',
        'flowControlKey?': 'string[]',
      }),
    )
    .output(
      type({
        'deleted?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of workflow runs that were deleted.'),
        'cursor?': type('string').describe(
          'Pagination cursor for the next batch, when more results remain.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WorkflowsDlqBulk: t.procedure
    .input(
      type({
        'fromDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'toDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'workflowUrl?': 'string[]',
        'workflowRunId?': 'string',
        'workflowCreatedAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'label?': 'string[]',
        'failureFunctionState?': 'string[]',
        'callerIp?': 'string[]',
        'flowControlKey?': 'string[]',
      }),
    )
    .output(DLQBulkActionCreatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WorkflowsDlqResumeBulk: t.procedure
    .input(
      type({
        'fromDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'toDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'workflowUrl?': 'string[]',
        'workflowRunId?': 'string',
        'workflowCreatedAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'label?': 'string[]',
        'failureFunctionState?': 'string[]',
        'callerIp?': 'string[]',
        'flowControlKey?': 'string[]',
      }),
    )
    .output(DLQBulkActionCreatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WorkflowsDlqRestartBulk: t.procedure
    .input(
      type({
        'fromDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'toDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'workflowUrl?': 'string[]',
        'workflowRunId?': 'string',
        'workflowCreatedAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'label?': 'string[]',
        'failureFunctionState?': 'string[]',
        'callerIp?': 'string[]',
        'flowControlKey?': 'string[]',
      }),
    )
    .output(DLQBulkActionCreatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WorkflowsDlqMulti: t.procedure
    .input(type({ 'dlqIds?': type('string[]').and(type('unknown[] >= 1')) }))
    .output(
      type({
        deleted: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of DLQ entries deleted.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WorkflowsDlqDlqId: t.procedure
    .input(type({ dlqId: 'string' }))
    .output(WorkflowDLQMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WorkflowsDlqDlqId: t.procedure.input(type({ dlqId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2WorkflowsDlqResumeMulti: t.procedure
    .input(type({ 'dlqIds?': type('string[]').and(type('unknown[] >= 1')) }))
    .output(DLQMultipleWorkflowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WorkflowsDlqResumeDlqId: t.procedure
    .input(type({ dlqId: 'string' }))
    .output(
      type({
        'workflowRunId?': type('string').describe(
          'The ID of the resumed workflow run (a new ID is generated for the resumed run).',
        ),
        'workflowCreatedAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The timestamp when the resumed workflow run was created (Unix timestamp in milliseconds).',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WorkflowsDlqResume: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'count?': 'number.integer',
        'fromDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'toDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'workflowUrl?': 'string[]',
        'workflowRunId?': 'string',
        'workflowCreatedAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'label?': 'string[]',
        'failureFunctionState?': 'string[]',
        'callerIp?': 'string[]',
        'flowControlKey?': 'string[]',
      }),
    )
    .output(
      type({
        'workflowRuns?': type(
          type({
            'workflowRunId?': type('string').describe(
              'The ID of the resumed workflow run (a new ID is generated for each resumed run).',
            ),
            'workflowCreatedAt?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The timestamp when the resumed workflow run was created (Unix timestamp in milliseconds).',
              ),
          }),
        )
          .array()
          .describe('Array of resumed workflow runs.'),
        'cursor?': type('string').describe(
          'Pagination cursor to use in subsequent requests. If empty, all matching workflows have been processed.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WorkflowsDlqRestartMulti: t.procedure
    .input(type({ 'dlqIds?': type('string[]').and(type('unknown[] >= 1')) }))
    .output(DLQMultipleWorkflowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WorkflowsDlqRestartDlqId: t.procedure
    .input(type({ dlqId: 'string' }))
    .output(
      type({
        'workflowRunId?': type('string').describe(
          'The ID of the restarted workflow run (a new ID is generated for the restarted run).',
        ),
        'workflowCreatedAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The timestamp when the restarted workflow run was created (Unix timestamp in milliseconds).',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WorkflowsDlqRestart: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'count?': 'number.integer',
        'fromDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'toDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'workflowUrl?': 'string[]',
        'workflowRunId?': 'string',
        'workflowCreatedAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'label?': 'string[]',
        'failureFunctionState?': 'string[]',
        'callerIp?': 'string[]',
        'flowControlKey?': 'string[]',
      }),
    )
    .output(
      type({
        'workflowRuns?': type(
          type({
            'workflowRunId?': type('string').describe(
              'The ID of the restarted workflow run (a new ID is generated for each restarted run).',
            ),
            'workflowCreatedAt?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The timestamp when the restarted workflow run was created (Unix timestamp in milliseconds).',
              ),
          }),
        )
          .array()
          .describe('Array of restarted workflow runs.'),
        'cursor?': type('string').describe(
          'Pagination cursor to use in subsequent requests. If empty, all matching workflows have been processed.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WorkflowsDlqCallbackDlqId: t.procedure
    .input(type({ dlqId: 'string' }))
    .output(
      type({
        'workflowRunId?': type('string').describe('The ID of the workflow run.'),
        'workflowCreatedAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The timestamp when the workflow run was created (Unix timestamp in milliseconds).',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WorkflowsDlqCallbackDlqId: t.procedure.input(type({ dlqId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2FlowControl: t.procedure.output(type(FlowControlKeySchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2FlowControlFlowControlKey: t.procedure
    .input(type({ flowControlKey: 'string' }))
    .output(FlowControlKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FlowControlFlowControlKeyPause: t.procedure
    .input(type({ flowControlKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FlowControlFlowControlKeyResume: t.procedure
    .input(type({ flowControlKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FlowControlFlowControlKeyPin: t.procedure
    .input(
      type({
        flowControlKey: 'string',
        'parallelism?': 'number.integer',
        'rate?': 'number.integer',
        'period?': 'number.integer',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FlowControlFlowControlKeyUnpin: t.procedure
    .input(type({ flowControlKey: 'string', 'parallelism?': 'boolean', 'rate?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FlowControlFlowControlKeyResetRate: t.procedure
    .input(type({ flowControlKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2GlobalParallelism: t.procedure
    .output(
      type({
        'parallelismMax?': type('number.integer').describe(
          'The configured maximum global parallelism',
        ),
        'parallelismCount?': type('number.integer').describe(
          'The current number of messages running globally in parallel',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Keys: t.procedure.output(SigningKeysSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2KeysRotate: t.procedure
    .input(type({ flowControlKey: 'string' }))
    .output(FlowControlKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2KeysRotate: t.procedure.output(SigningKeysSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2NotifyEventId: t.procedure
    .input(type({ eventId: 'string', body: type({}) }))
    .output(
      type(NotifyResponseSchema)
        .array()
        .describe('Array of notification results, one for each notified waiter.'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2NotifyWorkflowRunIdEventId: t.procedure
    .input(type({ workflowRunId: 'string', eventId: 'string', body: type({}) }))
    .output(NotifyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WaitersEventId: t.procedure
    .input(type({ eventId: 'string' }))
    .output(
      type(WaiterSchema).array().describe('Array of waiters currently listening for this event.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

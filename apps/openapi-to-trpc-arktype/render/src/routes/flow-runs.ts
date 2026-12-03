import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FlowRunWithCursorSchema } from '../components'

const t = initTRPC.create()

export const flowRunsRouter = t.router({
  getFlowRuns: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'limit?': type('number.integer >= 1 & number.integer <= 100').describe('Defaults to 20'),
        'flowId?': 'string[]',
        'status?': type(
          type(
            "'pending' | 'running' | 'succeeded' | 'failed' | 'canceled' | 'paused' | 'suspended' | 'sleeping'",
          ).describe('The status of a flow run.'),
        ).array(),
        'ownerId?': 'string[]',
      }),
    )
    .output(type(FlowRunWithCursorSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFlowRuns: t.procedure
    .input(
      type({
        flow: type('string')
          .and(/\S/)
          .describe(
            'A flow slug in the format workflow-slug/flow-name. An optional version can be appended (workflow-slug/flow-name:version). If no version is provided, the latest version is used. Cannot be blank.',
          ),
        input: type(type('unknown[]').describe('Positional arguments passed to the flow function'))
          .or(
            type({ '[string]': 'unknown' }).describe(
              'Named parameters passed to the flow function as keyword arguments',
            ),
          )
          .describe(
            'Input data for a flow. Can be either an array (for positional arguments) or an object (for named parameters).',
          ),
        'idempotencyKey?':
          Paths1taskRunsPostRequestBodyContentApplication1jsonSchemaPropertiesIdempotencyKey,
      }),
    )
    .output(
      type({
        id: 'string',
        flowId: 'string',
        status: Paths1flowRunsGetParameters4SchemaItems,
        'startedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'completedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowRunsFlowRunId: t.procedure
    .input(type({ flowRunId: 'string' }))
    .output(
      type({
        id: 'string',
        flowId: 'string',
        status: Paths1flowRunsGetParameters4SchemaItems,
        'startedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'completedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        input: Paths1flowRunsPostRequestBodyContentApplication1jsonSchemaPropertiesInput,
        results: 'unknown[]',
        'error?': type('string').describe('Error message if the flow run failed.'),
        'errorDetails?': type({
          code: "'flow_determinism_error' | 'flow_step_limit_exceeded' | 'flow_payload_too_large' | 'flow_history_too_large'",
          message: 'string',
          'seq?': 'number.integer',
          'subKey?': 'string',
          'flowAttempt?': 'number.integer',
          'kind?': "'input_hash' | 'type' | 'unknown_type'",
          'expected?': 'string',
          'actual?': 'string',
          'limit?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          'value?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }),
        attempts: type(
          type({
            attempt: type('number.integer').describe('The 0-indexed attempt number.'),
            status: Paths1flowRunsGetParameters4SchemaItems,
            'startedAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'completedAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'error?': type('string').describe('Error message if the attempt failed.'),
          }),
        )
          .array()
          .describe(
            "The flow run's attempts. A flow run gets a new attempt when it resumes after its process is interrupted; it replays completed steps instead of rerunning them.",
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFlowRunsFlowRunId: t.procedure.input(type({ flowRunId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postFlowRunsFlowRunIdSignalsChannelName: t.procedure
    .input(
      type({
        channelName: type('string')
          .and(/^[A-Za-z0-9 ._-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'payload?': type('unknown | null').describe(
          'The JSON value the flow receives with the signal, up to 250 KB once whitespace is removed. Omit it, or send null, to deliver a signal with no value.',
        ),
      }),
    )
    .output(
      type({
        flowRunId: 'string',
        channelName: 'string',
        id: type('string').describe('The ID of the delivered signal.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowRunsFlowRunIdSteps: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'limit?': type('number.integer >= 1 & number.integer <= 100').describe('Defaults to 20'),
      }),
    )
    .output(
      type({
        steps: type(
          type({
            seq: type('number.integer >= 0').describe(
              "The step's position in the flow run. Steps are numbered densely in the order the flow started them.",
            ),
            stepKey: type('string').describe("The SDK's key for the step."),
            'name?': type('string').describe(
              "For inline steps, the function's name. For detached steps, the task's registered name. Omitted for sleep steps.",
            ),
            type: Paths1flowRuns1FlowRunId1steps1StepSeqGetResponses200ContentApplication1jsonSchemaPropertiesType,
            status:
              Paths1flowRuns1FlowRunId1steps1StepSeqGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
            startedAt: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'completedAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'wakeAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('For sleep steps, when the sleep ends.'),
            'childTaskRunId?': type('string').describe(
              'For detached steps, the ID of the task run the step started.',
            ),
          }),
        ).array(),
        'cursor?': type('string').describe(
          'Pass as the `cursor` query parameter to fetch the next page. Absent on the last page.',
        ),
        hasMore: type('boolean').describe('Whether another page of steps follows this one.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowRunsFlowRunIdStepsStepSeq: t.procedure
    .input(
      type({ stepSeq: 'number.integer >= 0', 'stepKey?': 'string', 'includeAttempts?': 'boolean' }),
    )
    .output(
      type({
        'failedAttempts?': type(
          Paths1flowRuns1FlowRunId1steps1StepSeq1attempts1AttemptGetResponses200ContentApplication1jsonSchemaAllOf0,
        ).array(),
        seq: type('number.integer >= 0').describe(
          "The step's position in the flow run. Steps are numbered densely in the order the flow started them.",
        ),
        stepKey: type('string').describe("The SDK's key for the step."),
        'name?': type('string').describe(
          "For inline steps, the function's name. For detached steps, the task's registered name. Omitted for sleep steps.",
        ),
        type: type("'inline' | 'detached' | 'sleep'").describe(
          "The kind of step. `inline` runs a function inside the flow's process and retries in place. `detached` runs a registered task as its own task run. `sleep` is a durable sleep.",
        ),
        status: type("'running' | 'succeeded' | 'failed'").describe(
          '`running` until the step records an outcome, then `succeeded` or `failed`.',
        ),
        startedAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'completedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'wakeAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('For sleep steps, when the sleep ends.'),
        'childTaskRunId?': type('string').describe(
          'For detached steps, the ID of the task run the step started.',
        ),
        'input?': type('unknown').describe(
          "The step's input. For detached steps, the input of the child task run.",
        ),
        'result?': type('unknown | null').describe(
          "The step's result. Present only when the step succeeded; null when the step returned no value.",
        ),
        'error?': type('string').describe('Error message if the step failed.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowRunsFlowRunIdStepsStepSeqAttemptsAttempt: t.procedure
    .input(
      type({
        attempt: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 4294967295n || ctx.mustBe('at most 4294967295')),
      }),
    )
    .output(
      type(
        type({
          attempt: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .narrow((data, ctx) => data <= 4294967295n || ctx.mustBe('at most 4294967295')),
          flowAttempt: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .narrow((data, ctx) => data <= 4294967295n || ctx.mustBe('at most 4294967295')),
          startedAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          completedAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'retryAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
      ).and(type({ error: 'string' })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

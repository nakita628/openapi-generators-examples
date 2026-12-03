import { t, type UnwrapSchema } from 'elysia'
import { FlowRunWithCursorSchema } from '../../components/schemas'

export const FlowRunsModel = {
  listFlowRunsQuery: t.Object({
    cursor: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
    flowId: t.Optional(t.Array(t.String())),
    status: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'pending',
            'running',
            'succeeded',
            'failed',
            'canceled',
            'paused',
            'suspended',
            'sleeping',
          ],
          { description: 'The status of a flow run.', default: undefined },
        ),
      ),
    ),
    ownerId: t.Optional(t.Array(t.String())),
  }),
  listFlowRunsResponse200: t.Array(FlowRunWithCursorSchema),
  startFlowRunBody: t.Object({
    flow: t.String({
      pattern: '\\S',
      example: 'my-workflow-slug/my-flow',
      description:
        'A flow slug in the format workflow-slug/flow-name. An optional version can be appended (workflow-slug/flow-name:version). If no version is provided, the latest version is used. Cannot be blank.',
    }),
    input: t.Union(
      [
        t.Array(t.Unknown(), { description: 'Positional arguments passed to the flow function' }),
        t.Record(t.String(), t.Unknown(), {
          description: 'Named parameters passed to the flow function as keyword arguments',
        }),
      ],
      {
        description:
          'Input data for a flow. Can be either an array (for positional arguments) or an object (for named parameters).',
      },
    ),
    idempotencyKey: t.Optional(t.Unknown()),
  }),
  startFlowRunResponse202: t.Object({
    id: t.String({ example: 'frn-d0hp8fs9c44c73a6f1qg' }),
    flowId: t.String({ example: 'flw-d0hp8fs9c44c73a6f1qg' }),
    status: t.Unknown(),
    startedAt: t.Optional(t.Date()),
    completedAt: t.Optional(t.Date()),
  }),
  getFlowRunParams: t.Object({ flowRunId: t.String() }),
  getFlowRunResponse200: t.Object({
    id: t.String({ example: 'frn-d0hp8fs9c44c73a6f1qg' }),
    flowId: t.String({ example: 'flw-d0hp8fs9c44c73a6f1qg' }),
    status: t.Unknown(),
    startedAt: t.Optional(t.Date()),
    completedAt: t.Optional(t.Date()),
    input: t.Unknown(),
    results: t.Array(t.Unknown()),
    error: t.Optional(t.String({ description: 'Error message if the flow run failed.' })),
    errorDetails: t.Optional(
      t.Object({
        code: t.UnionEnum(
          [
            'flow_determinism_error',
            'flow_step_limit_exceeded',
            'flow_payload_too_large',
            'flow_history_too_large',
          ],
          { default: undefined },
        ),
        message: t.String(),
        seq: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        subKey: t.Optional(t.String()),
        flowAttempt: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        kind: t.Optional(
          t.UnionEnum(['input_hash', 'type', 'unknown_type'], { default: undefined }),
        ),
        expected: t.Optional(t.String()),
        actual: t.Optional(t.String()),
        limit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
        value: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      }),
    ),
    attempts: t.Array(
      t.Object({
        attempt: t.Integer({
          maximum: 9007199254740991,
          description: 'The 0-indexed attempt number.',
        }),
        status: t.Unknown(),
        startedAt: t.Optional(t.Date()),
        completedAt: t.Optional(t.Date()),
        error: t.Optional(t.String({ description: 'Error message if the attempt failed.' })),
      }),
      {
        description:
          "The flow run's attempts. A flow run gets a new attempt when it resumes after its process is interrupted; it replays completed steps instead of rerunning them.",
      },
    ),
  }),
  cancelFlowRunParams: t.Object({ flowRunId: t.String() }),
  deliverFlowRunSignalParams: t.Object({
    channelName: t.String({ pattern: '^[A-Za-z0-9 ._-]+$', minLength: 1, maxLength: 128 }),
  }),
  deliverFlowRunSignalBody: t.Object({ payload: t.Optional(t.Unknown()) }),
  deliverFlowRunSignalResponse201: t.Object({
    flowRunId: t.String({ example: 'frn-d0hp8fs9c44c73a6f1qg' }),
    channelName: t.String({ example: 'approval' }),
    id: t.String({
      example: '019a7c1e-6f2b-7c3d-9a41-2f6c8e0b5d17',
      description: 'The ID of the delivered signal.',
    }),
  }),
  listFlowRunStepsQuery: t.Object({
    cursor: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
  }),
  listFlowRunStepsResponse200: t.Object({
    steps: t.Array(
      t.Object({
        seq: t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            "The step's position in the flow run. Steps are numbered densely in the order the flow started them.",
        }),
        stepKey: t.String({ description: "The SDK's key for the step." }),
        name: t.Optional(
          t.String({
            description:
              "For inline steps, the function's name. For detached steps, the task's registered name. Omitted for sleep steps.",
          }),
        ),
        type: t.Unknown(),
        status: t.Unknown(),
        startedAt: t.Date(),
        completedAt: t.Optional(t.Date()),
        wakeAt: t.Optional(t.Date({ description: 'For sleep steps, when the sleep ends.' })),
        childTaskRunId: t.Optional(
          t.String({
            example: 'trn-d0hp8fs9c44c73a6f1qg',
            description: 'For detached steps, the ID of the task run the step started.',
          }),
        ),
      }),
    ),
    cursor: t.Optional(
      t.String({
        description:
          'Pass as the `cursor` query parameter to fetch the next page. Absent on the last page.',
      }),
    ),
    hasMore: t.Boolean({ description: 'Whether another page of steps follows this one.' }),
  }),
  getFlowRunStepParams: t.Object({ stepSeq: t.Integer({ minimum: 0, maximum: 9007199254740991 }) }),
  getFlowRunStepQuery: t.Object({
    stepKey: t.Optional(t.String()),
    includeAttempts: t.Optional(t.Boolean()),
  }),
  getFlowRunStepResponse200: t.Object({
    failedAttempts: t.Optional(t.Array(t.Unknown())),
    seq: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description:
        "The step's position in the flow run. Steps are numbered densely in the order the flow started them.",
    }),
    stepKey: t.String({ description: "The SDK's key for the step." }),
    name: t.Optional(
      t.String({
        description:
          "For inline steps, the function's name. For detached steps, the task's registered name. Omitted for sleep steps.",
      }),
    ),
    type: t.UnionEnum(['inline', 'detached', 'sleep'], {
      description:
        "The kind of step. `inline` runs a function inside the flow's process and retries in place. `detached` runs a registered task as its own task run. `sleep` is a durable sleep.",
      default: undefined,
    }),
    status: t.UnionEnum(['running', 'succeeded', 'failed'], {
      description: '`running` until the step records an outcome, then `succeeded` or `failed`.',
      default: undefined,
    }),
    startedAt: t.Date(),
    completedAt: t.Optional(t.Date()),
    wakeAt: t.Optional(t.Date({ description: 'For sleep steps, when the sleep ends.' })),
    childTaskRunId: t.Optional(
      t.String({
        example: 'trn-d0hp8fs9c44c73a6f1qg',
        description: 'For detached steps, the ID of the task run the step started.',
      }),
    ),
    input: t.Optional(t.Unknown()),
    result: t.Optional(t.Unknown()),
    error: t.Optional(t.String({ description: 'Error message if the step failed.' })),
  }),
  getFlowRunStepAttemptParams: t.Object({
    attempt: t.Integer({ format: 'int64', minimum: 0, maximum: 4294967295 }),
  }),
  getFlowRunStepAttemptResponse200: t.Intersect([
    t.Object({
      attempt: t.Integer({ format: 'int64', minimum: 0, maximum: 4294967295 }),
      flowAttempt: t.Integer({ format: 'int64', minimum: 0, maximum: 4294967295 }),
      startedAt: t.Date(),
      completedAt: t.Date(),
      retryAt: t.Optional(t.Date()),
    }),
    t.Object({ error: t.String() }),
  ]),
} as const

export type FlowRunsModel = {
  [k in keyof typeof FlowRunsModel]: UnwrapSchema<(typeof FlowRunsModel)[k]>
}

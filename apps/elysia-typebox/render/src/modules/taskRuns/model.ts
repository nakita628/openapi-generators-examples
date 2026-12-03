import { t, type UnwrapSchema } from 'elysia'
import { TaskRunWithCursorSchema } from '../../components/schemas'

export const TaskRunsModel = {
  listTaskRunsQuery: t.Object({
    cursor: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
    rootTaskRunId: t.Optional(t.Array(t.String())),
    ownerId: t.Optional(t.Array(t.String())),
  }),
  listTaskRunsResponse200: t.Array(TaskRunWithCursorSchema),
  createTaskBody: t.Object({
    task: t.String({
      pattern: '\\S',
      example: 'my-workflow-slug/my-task, my-workflow-slug/my-task:SHA123',
      description:
        'A task slug in the format workflow-slug/task-name. An optional version can be appended (workflow-slug/task-name:version). If no version is provided, the latest version is used. Cannot be blank.',
    }),
    input: t.Union(
      [
        t.Array(t.Unknown(), { description: 'Positional arguments passed to the task function' }),
        t.Record(t.String(), t.Unknown(), {
          description: 'Named parameters passed to the task function as keyword arguments',
        }),
      ],
      {
        description:
          'Input data for a task. Can be either an array (for positional arguments) or an object (for named parameters).',
      },
    ),
    idempotencyKey: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        example: '6b2f1f7a-6a0e-4f6f-9d1a-2b1d0d5f6c11',
        description:
          "A client-generated key that makes starting a task run safe to retry. Repeating a request with the same key within 24 hours returns the task run that the first request started instead of starting another one; the repeated request's input is ignored. Keys are scoped to a workflow. Omit the key to always start a new run.",
      }),
    ),
  }),
  createTaskResponse202: t.Object({
    id: t.String(),
    taskId: t.String(),
    status: t.Unknown(),
    startedAt: t.Optional(t.Date()),
    completedAt: t.Optional(t.Date()),
    parentTaskRunId: t.String(),
    parentTaskAttempt: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The 0-indexed attempt of the parent task run that spawned this task run. Omitted for root task runs and for task runs created before this field was introduced.',
      }),
    ),
    rootTaskRunId: t.String(),
    retries: t.Integer({ maximum: 9007199254740991 }),
    attempts: t.Array(
      t.Object({
        taskRunId: t.Optional(
          t.String({ description: 'The ID of the task run this attempt belongs to.' }),
        ),
        attempt: t.Integer({
          maximum: 9007199254740991,
          description: 'The 0-indexed attempt number.',
        }),
        status: t.Unknown(),
        enqueuedAt: t.Optional(t.Date()),
        startedAt: t.Date(),
        completedAt: t.Optional(t.Date()),
      }),
    ),
  }),
  streamTaskRunsEventsQuery: t.Object({
    taskRunIds: t.Array(t.String(), { example: ['trn-1234', 'trn-5678'] }),
  }),
  streamTaskRunsEventsHeaders: t.Object({ accept: t.Optional(t.Literal('text/event-stream')) }),
  getTaskRunParams: t.Object({ taskRunId: t.String() }),
  getTaskRunResponse200: t.Object({
    id: t.String(),
    taskId: t.String(),
    status: t.UnionEnum(
      [
        'pending',
        'running',
        'completed',
        'succeeded',
        'failed',
        'canceled',
        'paused',
        'suspended',
        'sleeping',
      ],
      { default: undefined },
    ),
    results: t.Array(t.Unknown()),
    error: t.Optional(t.String({ description: 'Error message if the task run failed.' })),
    startedAt: t.Optional(t.Date()),
    completedAt: t.Optional(t.Date()),
    input: t.Unknown(),
    parentTaskRunId: t.String(),
    parentTaskAttempt: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The 0-indexed attempt of the parent task run that spawned this task run. Omitted for root task runs and for task runs created before this field was introduced.',
      }),
    ),
    rootTaskRunId: t.String(),
    retries: t.Integer({ maximum: 9007199254740991 }),
    attempts: t.Array(
      t.Object({
        taskRunId: t.Optional(
          t.String({ description: 'The ID of the task run this attempt belongs to.' }),
        ),
        attempt: t.Integer({
          maximum: 9007199254740991,
          description: 'The 0-indexed attempt number.',
        }),
        status: t.Unknown(),
        enqueuedAt: t.Optional(t.Date()),
        startedAt: t.Date(),
        completedAt: t.Optional(t.Date()),
        error: t.Optional(t.String({ description: 'Error message if the task attempt failed.' })),
        results: t.Optional(t.Unknown()),
      }),
    ),
  }),
  cancelTaskRunParams: t.Object({ taskRunId: t.String() }),
} as const

export type TaskRunsModel = {
  [k in keyof typeof TaskRunsModel]: UnwrapSchema<(typeof TaskRunsModel)[k]>
}

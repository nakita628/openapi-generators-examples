import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const taskRunsHandler = new Hono()
  .get(
    '/task-runs',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rootTaskRunId: Type.Optional(Type.Array(Type.String())),
        ownerId: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/task-runs',
    tbValidator(
      'json',
      Type.Object({
        task: Type.String({
          pattern: '\\S',
          description:
            'A task slug in the format workflow-slug/task-name. An optional version can be appended (workflow-slug/task-name:version). If no version is provided, the latest version is used. Cannot be blank.',
          examples: ['my-workflow-slug/my-task, my-workflow-slug/my-task:SHA123'],
        }),
        input: Type.Union(
          [
            Type.Array(Type.Any(), {
              description: 'Positional arguments passed to the task function',
            }),
            Type.Record(Type.String(), Type.Any(), {
              description: 'Named parameters passed to the task function as keyword arguments',
            }),
          ],
          {
            description:
              'Input data for a task. Can be either an array (for positional arguments) or an object (for named parameters).',
          },
        ),
        idempotencyKey: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 255,
            description:
              "A client-generated key that makes starting a task run safe to retry. Repeating a request with the same key within 24 hours returns the task run that the first request started instead of starting another one; the repeated request's input is ignored. Keys are scoped to a workflow. Omit the key to always start a new run.",
            examples: ['6b2f1f7a-6a0e-4f6f-9d1a-2b1d0d5f6c11'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/task-runs/events',
    tbValidator(
      'query',
      Type.Object({
        taskRunIds: Type.Array(Type.String(), { examples: [['trn-1234', 'trn-5678']] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ accept: Type.Optional(Type.Literal('text/event-stream')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/task-runs/:taskRunId',
    tbValidator('param', Type.Object({ taskRunId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/task-runs/:taskRunId',
    tbValidator('param', Type.Object({ taskRunId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )

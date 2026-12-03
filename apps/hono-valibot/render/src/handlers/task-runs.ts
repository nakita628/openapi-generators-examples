import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const taskRunsHandler = new Hono()
  .get(
    '/task-runs',
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
        rootTaskRunId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        ownerId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/task-runs',
    sValidator(
      'json',
      v.object({
        task: v.pipe(
          v.pipe(v.string(), v.regex(/\S/)),
          v.description(
            'A task slug in the format workflow-slug/task-name. An optional version can be appended (workflow-slug/task-name:version). If no version is provided, the latest version is used. Cannot be blank.',
          ),
          v.metadata({ examples: ['my-workflow-slug/my-task, my-workflow-slug/my-task:SHA123'] }),
        ),
        input: v.pipe(
          v.union([
            v.pipe(
              v.array(v.any()),
              v.description('Positional arguments passed to the task function'),
            ),
            v.pipe(
              v.record(v.string(), v.any()),
              v.description('Named parameters passed to the task function as keyword arguments'),
            ),
          ]),
          v.description(
            'Input data for a task. Can be either an array (for positional arguments) or an object (for named parameters).',
          ),
        ),
        idempotencyKey: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              "A client-generated key that makes starting a task run safe to retry. Repeating a request with the same key within 24 hours returns the task run that the first request started instead of starting another one; the repeated request's input is ignored. Keys are scoped to a workflow. Omit the key to always start a new run.",
            ),
            v.metadata({ examples: ['6b2f1f7a-6a0e-4f6f-9d1a-2b1d0d5f6c11'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/task-runs/events',
    sValidator(
      'query',
      v.object({
        taskRunIds: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.metadata({ examples: [['trn-1234', 'trn-5678']] }),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ accept: v.literal('text/event-stream') }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/task-runs/:taskRunId', sValidator('param', v.object({ taskRunId: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/task-runs/:taskRunId',
    sValidator('param', v.object({ taskRunId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )

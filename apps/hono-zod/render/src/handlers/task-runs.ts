import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const taskRunsHandler = new Hono()
  .get(
    '/task-runs',
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
        rootTaskRunId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ownerId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/task-runs',
    sValidator(
      'json',
      z.object({
        task: z
          .string()
          .regex(/\S/)
          .meta({
            description:
              'A task slug in the format workflow-slug/task-name. An optional version can be appended (workflow-slug/task-name:version). If no version is provided, the latest version is used. Cannot be blank.',
            examples: ['my-workflow-slug/my-task, my-workflow-slug/my-task:SHA123'],
          }),
        input: z
          .xor([
            z
              .array(z.any())
              .meta({ description: 'Positional arguments passed to the task function' }),
            z
              .record(z.string(), z.any())
              .meta({
                description: 'Named parameters passed to the task function as keyword arguments',
              }),
          ])
          .meta({
            description:
              'Input data for a task. Can be either an array (for positional arguments) or an object (for named parameters).',
          }),
        idempotencyKey: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              "A client-generated key that makes starting a task run safe to retry. Repeating a request with the same key within 24 hours returns the task run that the first request started instead of starting another one; the repeated request's input is ignored. Keys are scoped to a workflow. Omit the key to always start a new run.",
            examples: ['6b2f1f7a-6a0e-4f6f-9d1a-2b1d0d5f6c11'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/task-runs/events',
    sValidator(
      'query',
      z.object({
        taskRunIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['trn-1234', 'trn-5678']] }),
      }),
    ),
    sValidator('header', z.object({ accept: z.literal('text/event-stream').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/task-runs/:taskRunId', sValidator('param', z.object({ taskRunId: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/task-runs/:taskRunId',
    sValidator('param', z.object({ taskRunId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )

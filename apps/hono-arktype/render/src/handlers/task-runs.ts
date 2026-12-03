import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const taskRunsHandler = new Hono()
  .get(
    '/task-runs',
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
        'rootTaskRunId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'ownerId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/task-runs',
    sValidator(
      'json',
      type({
        task: type('string')
          .and(/\S/)
          .describe(
            'A task slug in the format workflow-slug/task-name. An optional version can be appended (workflow-slug/task-name:version). If no version is provided, the latest version is used. Cannot be blank.',
          ),
        input: type(type('unknown[]').describe('Positional arguments passed to the task function'))
          .or(
            type({ '[string]': 'unknown' }).describe(
              'Named parameters passed to the task function as keyword arguments',
            ),
          )
          .describe(
            'Input data for a task. Can be either an array (for positional arguments) or an object (for named parameters).',
          ),
        'idempotencyKey?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            "A client-generated key that makes starting a task run safe to retry. Repeating a request with the same key within 24 hours returns the task run that the first request started instead of starting another one; the repeated request's input is ignored. Keys are scoped to a workflow. Omit the key to always start a new run.",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/task-runs/events',
    sValidator(
      'query',
      type({
        taskRunIds: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ 'accept?': "'text/event-stream'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/task-runs/:taskRunId', sValidator('param', type({ taskRunId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/task-runs/:taskRunId', sValidator('param', type({ taskRunId: 'string' })), (c) => { throw new Error('Not implemented') })

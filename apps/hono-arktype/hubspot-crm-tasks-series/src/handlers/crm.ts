import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StartTaskSeriesBodySchema, UpdateTaskSeriesBodySchema } from '../components'

export const crmHandler = new Hono()
  .post('/crm/task-series/2026-09', sValidator('json', StartTaskSeriesBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/task-series/2026-09/:taskId',
    sValidator(
      'param',
      type({
        taskId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'properties?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/task-series/2026-09/:taskId',
    sValidator(
      'param',
      type({
        taskId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/task-series/2026-09/:taskId',
    sValidator(
      'param',
      type({
        taskId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', UpdateTaskSeriesBodySchema),
    (c) => { throw new Error('Not implemented') },
  )

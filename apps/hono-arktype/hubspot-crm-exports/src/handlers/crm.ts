import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PublicExportRequestSchema } from '../components'

export const crmHandler = new Hono()
  .post(
    '/crm/exports/2026-09/export/async',
    sValidator('json', PublicExportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/exports/2026-09/export/async/tasks/:taskId/status',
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
  .get(
    '/crm/exports/2026-09/export/:exportId',
    sValidator(
      'param',
      type({
        exportId: type('string')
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

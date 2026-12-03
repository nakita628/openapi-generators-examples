import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ReportStatusQueryEnumSchema, ReportCreateSchema } from '../components'

export const reportsHandler = new Hono()
  .get(
    '/reports',
    sValidator(
      'query',
      type({
        'after?': 'string',
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'order_by?': 'string',
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ReportStatusQueryEnumSchema).array(),
        ),
      }),
    ),
    sValidator('header', type({ 'skip-count?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/reports', sValidator('json', ReportCreateSchema), (c) => { throw new Error('Not implemented') })
  .get('/reports/:report_id', sValidator('param', type({ report_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/reports/:report_id/download-url',
    sValidator('param', type({ report_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

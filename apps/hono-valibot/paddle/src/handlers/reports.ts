import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ReportStatusQueryEnumSchema, ReportCreateSchema } from '../components'

export const reportsHandler = new Hono()
  .get(
    '/reports',
    sValidator(
      'query',
      v.object({
        after: v.optional(v.string()),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        order_by: v.optional(v.string(), 'id[DESC]'),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ReportStatusQueryEnumSchema),
          ),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'skip-count': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/reports', sValidator('json', ReportCreateSchema), (c) => { throw new Error('Not implemented') })
  .get('/reports/:report_id', sValidator('param', v.object({ report_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/reports/:report_id/download-url',
    sValidator('param', v.object({ report_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )

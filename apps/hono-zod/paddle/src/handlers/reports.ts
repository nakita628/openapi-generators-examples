import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ReportStatusQueryEnumSchema, ReportCreateSchema } from '../components'

export const reportsHandler = new Hono()
  .get(
    '/reports',
    sValidator(
      'query',
      z.object({
        after: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .default(50)
          .exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ReportStatusQueryEnumSchema),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'skip-count': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/reports', sValidator('json', ReportCreateSchema), (c) => { throw new Error('Not implemented') })
  .get('/reports/:report_id', sValidator('param', z.object({ report_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/reports/:report_id/download-url',
    sValidator('param', z.object({ report_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )

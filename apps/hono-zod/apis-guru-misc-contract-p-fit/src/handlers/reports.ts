import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ReportModelFullGenerateSchema, ReportModelPostSchema } from '../components'

export const reportsHandler = new Hono()
  .get(
    '/reports',
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reports',
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    sValidator('json', ReportModelPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/reports/generate', sValidator('json', ReportModelFullGenerateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/reports/:report_id',
    sValidator('param', z.object({ report_id: z.string() })),
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reports/:report_id',
    sValidator('param', z.object({ report_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/reports/:report_id',
    sValidator('param', z.object({ report_id: z.string() })),
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    sValidator('json', ReportModelPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reports/:report_id/generate',
    sValidator('param', z.object({ report_id: z.string() })),
    sValidator(
      'query',
      z.object({
        delivery_method: z.enum(['download', 'email']),
        email: z.string().exactOptional(),
        start_date: z.iso.datetime({ offset: true }).exactOptional(),
        end_date: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

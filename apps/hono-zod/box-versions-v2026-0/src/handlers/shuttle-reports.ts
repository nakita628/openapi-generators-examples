import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ShuttleReportCreateRequestSchema } from '../components'

export const shuttleReportsHandler = new Hono()
  .get(
    '/shuttle_reports',
    sValidator(
      'query',
      z.object({
        run_id: z.string(),
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shuttle_reports',
    sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
    sValidator('json', ShuttleReportCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shuttle_reports/:shuttle_report_id',
    sValidator('param', z.object({ shuttle_report_id: z.string() })),
    sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adReportHandler = new Hono().get(
  '/ad_report/:report_id',
  sValidator('param', z.object({ report_id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adReportHandler = new Hono().get(
  '/ad_report/:report_id',
  sValidator('param', v.object({ report_id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)

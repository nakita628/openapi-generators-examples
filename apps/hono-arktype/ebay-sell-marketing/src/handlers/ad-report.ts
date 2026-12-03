import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adReportHandler = new Hono().get(
  '/ad_report/:report_id',
  sValidator('param', type({ report_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)

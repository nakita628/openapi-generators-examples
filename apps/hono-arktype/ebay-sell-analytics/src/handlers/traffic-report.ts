import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const trafficReportHandler = new Hono().get(
  '/traffic_report',
  sValidator(
    'query',
    type({ 'dimension?': 'string', 'filter?': 'string', 'metric?': 'string', 'sort?': 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const trafficReportHandler = new Hono().get(
  '/traffic_report',
  sValidator(
    'query',
    v.partial(
      v.object({ dimension: v.string(), filter: v.string(), metric: v.string(), sort: v.string() }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

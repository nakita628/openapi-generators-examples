import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const usageReportHandler = new Hono().get(
  '/usage-report',
  sValidator('query', v.partial(v.object({ period: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)

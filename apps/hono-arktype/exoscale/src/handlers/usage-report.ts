import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const usageReportHandler = new Hono().get(
  '/usage-report',
  sValidator('query', type({ 'period?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)

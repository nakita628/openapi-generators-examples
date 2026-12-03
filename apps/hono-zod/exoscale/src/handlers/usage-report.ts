import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usageReportHandler = new Hono().get(
  '/usage-report',
  sValidator('query', z.object({ period: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)

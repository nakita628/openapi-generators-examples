import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const trafficReportHandler = new Hono().get(
  '/traffic_report',
  sValidator(
    'query',
    z.object({
      dimension: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      metric: z.string().exactOptional(),
      sort: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

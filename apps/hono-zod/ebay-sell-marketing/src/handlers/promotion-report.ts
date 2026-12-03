import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const promotionReportHandler = new Hono().get(
  '/promotion_report',
  sValidator(
    'query',
    z.object({
      limit: z.string().exactOptional(),
      marketplace_id: z.string(),
      offset: z.string().exactOptional(),
      promotion_status: z.string().exactOptional(),
      promotion_type: z.string().exactOptional(),
      q: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

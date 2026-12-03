import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const promotionReportHandler = new Hono().get(
  '/promotion_report',
  sValidator(
    'query',
    v.object({
      limit: v.optional(v.string()),
      marketplace_id: v.string(),
      offset: v.optional(v.string()),
      promotion_status: v.optional(v.string()),
      promotion_type: v.optional(v.string()),
      q: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const promotionReportHandler = new Hono().get(
  '/promotion_report',
  sValidator(
    'query',
    type({
      'limit?': 'string',
      marketplace_id: 'string',
      'offset?': 'string',
      'promotion_status?': 'string',
      'promotion_type?': 'string',
      'q?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

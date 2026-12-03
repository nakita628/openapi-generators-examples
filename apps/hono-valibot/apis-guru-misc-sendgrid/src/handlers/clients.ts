import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const clientsHandler = new Hono()
  .get(
    '/clients/stats',
    sValidator(
      'query',
      v.object({
        start_date: v.string(),
        end_date: v.optional(v.string()),
        aggregated_by: v.optional(v.picklist(['day', 'week', 'month'])),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clients/:client_type/stats',
    sValidator(
      'param',
      v.object({ client_type: v.picklist(['phone', 'tablet', 'webmail', 'desktop']) }),
    ),
    sValidator(
      'query',
      v.object({
        start_date: v.string(),
        end_date: v.optional(v.string()),
        aggregated_by: v.optional(v.picklist(['day', 'week', 'month'])),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

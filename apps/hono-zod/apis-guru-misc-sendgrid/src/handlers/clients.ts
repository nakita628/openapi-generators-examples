import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const clientsHandler = new Hono()
  .get(
    '/clients/stats',
    sValidator(
      'query',
      z.object({
        start_date: z.string(),
        end_date: z.string().exactOptional(),
        aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clients/:client_type/stats',
    sValidator(
      'param',
      z.object({ client_type: z.enum(['phone', 'tablet', 'webmail', 'desktop']) }),
    ),
    sValidator(
      'query',
      z.object({
        start_date: z.string(),
        end_date: z.string().exactOptional(),
        aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

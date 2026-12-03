import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const commerceHandler = new Hono()
  .get(
    '/commerce/plans',
    sValidator(
      'query',
      z.object({
        paginated: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        payer_type: z.enum(['user', 'org']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/commerce/subscription_items',
    sValidator(
      'query',
      z.object({
        paginated: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        status: z.enum(['active', 'ended', 'past_due', 'upcoming', 'free_trial']).exactOptional(),
        payer_type: z.enum(['user', 'org']).exactOptional(),
        plan_id: z.string().exactOptional(),
        include_free: z.stringbool().default(false).exactOptional(),
        query: z.string().exactOptional(),
        user_id: z.string().exactOptional(),
        organization_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/commerce/subscription_items/:subscription_item_id',
    sValidator('param', z.object({ subscription_item_id: z.string() })),
    sValidator('query', z.object({ end_now: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )

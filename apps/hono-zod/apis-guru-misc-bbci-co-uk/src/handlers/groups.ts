import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const groupsHandler = new Hono()
  .get(
    '/groups/popular/episodes',
    sValidator(
      'query',
      z.object({
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        page: z.coerce.bigint().pipe(z.int64()),
        per_page: z.coerce.bigint().pipe(z.int64()),
        initial_child_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(4),
          )
          .default(4),
        sort: z.string(),
        sort_direction: z.enum(['asc', 'desc']),
        availability: z.enum(['all', 'available']).default('available'),
        mixin: z.union([z.literal('live'), z.literal('promotions')]).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:pid/episodes',
    sValidator(
      'param',
      z.object({
        pid: z
          .string()
          .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .min(8),
      }),
    ),
    sValidator(
      'query',
      z.object({
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        page: z.coerce.bigint().pipe(z.int64()),
        per_page: z.coerce.bigint().pipe(z.int64()),
        initial_child_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(4),
          )
          .default(4),
        sort: z.string(),
        sort_direction: z.enum(['asc', 'desc']),
        availability: z.enum(['all', 'available']).default('available'),
        mixin: z.union([z.literal('live'), z.literal('promotions')]).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const programmesHandler = new Hono()
  .get(
    '/programmes/:pid',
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
        availability: z.enum(['all', 'available']).default('available'),
        initial_child_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(4),
          )
          .default(4),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/programmes/:pid/episodes',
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
        availability: z.enum(['all', 'available']).default('available'),
        initial_child_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(4),
          )
          .default(4),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

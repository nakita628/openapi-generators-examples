import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const clipsHandler = new Hono().get(
  '/clips/:pid',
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const ratingHandler = new Hono().get(
  '/rating/:productId',
  sValidator('param', z.object({ productId: z.string().meta({ examples: ['1'] }) })),
  sValidator(
    'header',
    z.object({
      'content-type': z.string().default('application/json'),
      accept: z.string().default('application/json'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

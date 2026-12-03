import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const catalogHandler = new Hono().get(
  '/catalog/pvt/skusellers/:skuId',
  sValidator('param', z.object({ skuId: z.string().meta({ examples: ['1'] }) })),
  sValidator(
    'header',
    z.object({
      'content-type': z.string().default('application/json'),
      accept: z.string().default('application/json'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const latestJsonHandler = new Hono().get(
  '/latest.json',
  sValidator(
    'query',
    z.object({
      order: z.string().exactOptional(),
      ascending: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  ),
  sValidator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
  (c) => { throw new Error('Not implemented') },
)

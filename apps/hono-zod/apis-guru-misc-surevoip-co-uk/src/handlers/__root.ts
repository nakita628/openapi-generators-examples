import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const rootHandler = new Hono().get(
  '/',
  sValidator(
    'query',
    z.object({
      hypermedia: z.enum(['yes', 'no']).default('yes').exactOptional(),
      'content-type': z
        .enum(['application/json', 'text/html', 'text/xml', 'application/xml'])
        .default('application/json')
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

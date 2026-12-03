import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const platformHandler = new Hono()
  .get(
    '/platform',
    sValidator('query', z.object({ aliases: z.stringbool().default(true).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/:platformId',
    sValidator(
      'param',
      z.object({ platformId: z.string().default('d3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/:platformId/region',
    sValidator(
      'param',
      z.object({ platformId: z.string().default('d3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3') }),
    ),
    sValidator('query', z.object({ aliases: z.stringbool().default(true).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )

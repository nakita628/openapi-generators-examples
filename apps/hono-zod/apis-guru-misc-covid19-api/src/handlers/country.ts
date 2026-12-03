import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const countryHandler = new Hono()
  .get(
    '/country',
    sValidator(
      'query',
      z.object({
        name: z.string(),
        format: z.enum(['json', 'xml']).default('json').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/country/all',
    sValidator(
      'query',
      z.object({ format: z.enum(['json', 'xml']).default('json').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/country/code',
    sValidator(
      'query',
      z.object({
        code: z.string(),
        format: z.enum(['json', 'xml']).default('json').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

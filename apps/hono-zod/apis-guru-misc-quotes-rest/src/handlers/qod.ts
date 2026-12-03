import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const qodHandler = new Hono()
  .get(
    '/qod',
    sValidator(
      'query',
      z.object({
        category: z.string().exactOptional(),
        language: z.string().default('en').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/qod/categories',
    sValidator(
      'query',
      z.object({
        language: z.string().default('en').exactOptional(),
        detailed: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/qod/languages', (c) => { throw new Error('Not implemented') })

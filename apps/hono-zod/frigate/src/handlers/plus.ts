import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const plusHandler = new Hono()
  .get(
    '/plus/models',
    sValidator(
      'query',
      z.object({ filterByCurrentModelDetector: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/plus/validate', (c) => { throw new Error('Not implemented') })

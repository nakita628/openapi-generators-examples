import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const standardHandler = new Hono().get(
  '/standard',
  sValidator(
    'query',
    z.object({ fen: z.string(), dtc: z.enum(['never', 'auxiliary', 'always']).exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)

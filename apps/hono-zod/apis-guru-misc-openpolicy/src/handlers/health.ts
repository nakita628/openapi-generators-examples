import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const healthHandler = new Hono().get(
  '/health',
  sValidator(
    'query',
    z.object({ bundles: z.stringbool().exactOptional(), plugins: z.stringbool().exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)

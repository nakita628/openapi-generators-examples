import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const healthHandler = new Hono().get(
  '/health/check',
  sValidator(
    'header',
    v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
  ),
  (c) => { throw new Error('Not implemented') },
)

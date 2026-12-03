import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiTestHandler = new Hono().get(
  '/api.test',
  sValidator(
    'query',
    z.object({ error: z.string().exactOptional(), foo: z.string().exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)

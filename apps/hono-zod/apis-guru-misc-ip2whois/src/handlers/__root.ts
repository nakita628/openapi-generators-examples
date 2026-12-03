import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const rootHandler = new Hono().get(
  '/',
  sValidator(
    'query',
    z.object({ domain: z.string(), key: z.string(), format: z.string().exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)

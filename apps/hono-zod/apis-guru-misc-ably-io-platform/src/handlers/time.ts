import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const timeHandler = new Hono().get(
  '/time',
  sValidator(
    'query',
    z.object({ format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional() }),
  ),
  sValidator('header', z.object({ 'x-ably-version': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)

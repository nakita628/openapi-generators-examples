import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const cacheHandler = new Hono().get(
  '/cache',
  sValidator(
    'header',
    z.object({
      'if-modified-since': z.iso.datetime({ offset: true }).exactOptional(),
      'if-none-match': z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

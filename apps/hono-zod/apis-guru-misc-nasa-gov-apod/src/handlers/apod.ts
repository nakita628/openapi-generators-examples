import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apodHandler = new Hono().get(
  '/apod',
  sValidator(
    'query',
    z.object({ date: z.string().exactOptional(), hd: z.stringbool().exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)

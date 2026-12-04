import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const contentHandler = new Hono().get(
  '/content/:path',
  sValidator('param', v.object({ path: v.pipe(v.string(), v.regex(/^(?!\/*api\/).*/)) })),
  (c) => { throw new Error('Not implemented') },
)

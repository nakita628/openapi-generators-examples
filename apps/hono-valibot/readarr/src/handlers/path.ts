import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const pathHandler = new Hono().get(
  '/:path',
  sValidator('param', v.object({ path: v.pipe(v.string(), v.regex(/^(?!(api|feed)\/).*/)) })),
  (c) => { throw new Error('Not implemented') },
)

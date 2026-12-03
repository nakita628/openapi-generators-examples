import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const certificateHandler = new Hono().get(
  '/certificate/:type',
  sValidator('param', v.object({ type: v.string() })),
  sValidator('query', v.partial(v.object({ expand: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)

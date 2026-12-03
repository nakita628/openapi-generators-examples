import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const binHandler = new Hono().get(
  '/:bin',
  sValidator('param', v.object({ bin: v.string() })),
  sValidator('query', v.object({ api_key: v.string() })),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const balanceHandler = new Hono().get(
  '/balance',
  sValidator('query', v.object({ api_key: v.string() })),
  (c) => { throw new Error('Not implemented') },
)

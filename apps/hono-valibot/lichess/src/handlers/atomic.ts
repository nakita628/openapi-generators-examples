import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const atomicHandler = new Hono().get(
  '/atomic',
  sValidator('query', v.object({ fen: v.string() })),
  (c) => { throw new Error('Not implemented') },
)

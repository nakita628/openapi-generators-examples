import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getSubUserKeysHandler = new Hono().get(
  '/getSubUserKeys',
  sValidator('query', v.object({ apiID: v.string(), apiKey: v.string() })),
  (c) => { throw new Error('Not implemented') },
)

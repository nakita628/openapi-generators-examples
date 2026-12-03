import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const creditHandler = new Hono().get(
  '/credit',
  sValidator('query', v.object({ keyid: v.string(), credit: v.picklist(['1', '2']) })),
  (c) => { throw new Error('Not implemented') },
)

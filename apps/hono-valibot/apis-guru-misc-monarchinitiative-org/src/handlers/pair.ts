import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const pairHandler = new Hono().get(
  '/pair/sim/jaccard/:id1/:id2',
  sValidator('param', v.object({ id2: v.string(), id1: v.string() })),
  sValidator('query', v.partial(v.object({ object_category: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)

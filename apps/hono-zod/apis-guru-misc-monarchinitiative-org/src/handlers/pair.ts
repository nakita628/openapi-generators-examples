import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const pairHandler = new Hono().get(
  '/pair/sim/jaccard/:id1/:id2',
  sValidator('param', z.object({ id2: z.string(), id1: z.string() })),
  sValidator('query', z.object({ object_category: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)

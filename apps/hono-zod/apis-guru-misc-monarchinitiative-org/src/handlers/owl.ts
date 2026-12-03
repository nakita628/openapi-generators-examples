import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const owlHandler = new Hono()
  .get(
    '/owl/ontology/dlquery/:query',
    sValidator('param', z.object({ query: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/owl/ontology/sparql/:query',
    sValidator('param', z.object({ query: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const owlHandler = new Hono()
  .get(
    '/owl/ontology/dlquery/:query',
    sValidator('param', v.object({ query: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/owl/ontology/sparql/:query',
    sValidator('param', v.object({ query: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )

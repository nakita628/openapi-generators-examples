import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const owlHandler = new Hono()
  .get(
    '/owl/ontology/dlquery/:query',
    tbValidator('param', Type.Object({ query: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/owl/ontology/sparql/:query',
    tbValidator('param', Type.Object({ query: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )

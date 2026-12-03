import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const owlHandler = new Hono()
  .get('/owl/ontology/dlquery/:query', sValidator('param', type({ query: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/owl/ontology/sparql/:query', sValidator('param', type({ query: 'string' })), (c) => { throw new Error('Not implemented') })

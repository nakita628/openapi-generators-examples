import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const ontologyHandler = new Hono()
  .get('/ontology/ont/:accId', sValidator('param', type({ accId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/ontology/term/:accId1/:accId2',
    sValidator('param', type({ accId1: 'string', accId2: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ontology/term/:accId', sValidator('param', type({ accId: 'string' })), (c) => { throw new Error('Not implemented') })

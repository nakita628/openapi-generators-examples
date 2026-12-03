import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const ontologyHandler = new Hono()
  .get('/ontology/ont/:accId', sValidator('param', v.object({ accId: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/ontology/term/:accId1/:accId2',
    sValidator('param', v.object({ accId1: v.string(), accId2: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ontology/term/:accId', sValidator('param', v.object({ accId: v.string() })), (c) => { throw new Error('Not implemented') })

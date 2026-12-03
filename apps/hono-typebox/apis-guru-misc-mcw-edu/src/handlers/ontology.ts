import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const ontologyHandler = new Hono()
  .get(
    '/ontology/ont/:accId',
    tbValidator('param', Type.Object({ accId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ontology/term/:accId1/:accId2',
    tbValidator('param', Type.Object({ accId1: Type.String(), accId2: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ontology/term/:accId',
    tbValidator('param', Type.Object({ accId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )

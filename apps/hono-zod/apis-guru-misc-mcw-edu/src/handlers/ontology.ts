import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const ontologyHandler = new Hono()
  .get('/ontology/ont/:accId', sValidator('param', z.object({ accId: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/ontology/term/:accId1/:accId2',
    sValidator('param', z.object({ accId1: z.string(), accId2: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ontology/term/:accId', sValidator('param', z.object({ accId: z.string() })), (c) => { throw new Error('Not implemented') })

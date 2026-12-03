import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const wikisHandler = new Hono()
  .get('/wikis/:wiki_id/', tbValidator('param', Type.Object({ wiki_id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/wikis/:wiki_id/content/',
    tbValidator('param', Type.Object({ wiki_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )

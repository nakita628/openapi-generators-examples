import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const wikisHandler = new Hono()
  .get('/wikis/:wiki_id/', sValidator('param', v.object({ wiki_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/wikis/:wiki_id/content/',
    sValidator('param', v.object({ wiki_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )

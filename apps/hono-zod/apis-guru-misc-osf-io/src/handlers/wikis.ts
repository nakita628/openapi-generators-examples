import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const wikisHandler = new Hono()
  .get('/wikis/:wiki_id/', sValidator('param', z.object({ wiki_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/wikis/:wiki_id/content/',
    sValidator('param', z.object({ wiki_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )

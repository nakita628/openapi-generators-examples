import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const wikisHandler = new Hono()
  .get('/wikis/:wiki_id/', sValidator('param', type({ wiki_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/wikis/:wiki_id/content/', sValidator('param', type({ wiki_id: 'string' })), (c) => { throw new Error('Not implemented') })

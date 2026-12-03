import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const tagGroupsJsonHandler = new Hono()
  .get('/tag_groups.json', (c) => { throw new Error('Not implemented') })
  .post('/tag_groups.json', sValidator('json', type({ name: 'string', '+': 'reject' })), (c) => { throw new Error('Not implemented') })

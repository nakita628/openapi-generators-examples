import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const listSessionsOfGroupHandler = new Hono()
  .get('/listSessionsOfGroup', sValidator('query', type({ 'groupID?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/listSessionsOfGroup', sValidator('query', type({ 'groupID?': 'string' })), (c) => { throw new Error('Not implemented') })

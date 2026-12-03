import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const listPadsHandler = new Hono()
  .get('/listPads', sValidator('query', type({ 'groupID?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/listPads', sValidator('query', type({ 'groupID?': 'string' })), (c) => { throw new Error('Not implemented') })

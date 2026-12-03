import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const deleteGroupHandler = new Hono()
  .get('/deleteGroup', sValidator('query', type({ 'groupID?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/deleteGroup', sValidator('query', type({ 'groupID?': 'string' })), (c) => { throw new Error('Not implemented') })

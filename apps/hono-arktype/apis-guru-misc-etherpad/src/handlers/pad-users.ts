import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const padUsersHandler = new Hono()
  .get('/padUsers', sValidator('query', type({ 'padID?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/padUsers', sValidator('query', type({ 'padID?': 'string' })), (c) => { throw new Error('Not implemented') })

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const padUsersCountHandler = new Hono()
  .get('/padUsersCount', sValidator('query', type({ 'padID?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/padUsersCount', sValidator('query', type({ 'padID?': 'string' })), (c) => { throw new Error('Not implemented') })

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const teamsHandler = new Hono()
  .get('/teams/channel', sValidator('query', type({ broadcaster_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/teams', sValidator('query', type({ 'name?': 'string', 'id?': 'string' })), (c) => { throw new Error('Not implemented') })

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreatenewsessionRequestSchema, EditsessionRequestSchema } from '../components'

export const sessionsHandler = new Hono()
  .get('/sessions', sValidator('query', type({ items: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/sessions', sValidator('json', CreatenewsessionRequestSchema), (c) => { throw new Error('Not implemented') })
  .patch('/sessions', sValidator('json', EditsessionRequestSchema), (c) => { throw new Error('Not implemented') })

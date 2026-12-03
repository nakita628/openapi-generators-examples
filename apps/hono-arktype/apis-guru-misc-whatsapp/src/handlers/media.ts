import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const mediaHandler = new Hono()
  .post('/media', (c) => { throw new Error('Not implemented') })
  .get('/media/:MediaId', sValidator('param', type({ MediaId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/media/:MediaId', sValidator('param', type({ MediaId: 'string' })), (c) => { throw new Error('Not implemented') })

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const wantsHandler = new Hono()
  .get('/wants', (c) => { throw new Error('Not implemented') })
  .put('/wants/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/wants/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })

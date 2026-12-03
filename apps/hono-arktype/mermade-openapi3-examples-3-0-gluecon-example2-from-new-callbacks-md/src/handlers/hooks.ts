import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const hooksHandler = new Hono()
  .post('/hooks', (c) => { throw new Error('Not implemented') })
  .delete('/hooks/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })

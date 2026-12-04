import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const defenderHandler = new Hono()
  .get('/defender/hosts', (c) => { throw new Error('Not implemented') })
  .get('/defender/hosts/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/defender/hosts/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })

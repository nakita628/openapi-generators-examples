import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sessionHandler = new Hono()
  .get('/session/create/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/session/get/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })

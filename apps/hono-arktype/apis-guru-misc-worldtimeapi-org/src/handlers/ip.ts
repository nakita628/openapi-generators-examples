import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const ipHandler = new Hono()
  .get('/ip', (c) => { throw new Error('Not implemented') })
  .get('/ip/:ipv4', sValidator('param', type({ ipv4: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/ip/:ipv4.txt', sValidator('param', type({ ipv4: 'string' })), (c) => { throw new Error('Not implemented') })

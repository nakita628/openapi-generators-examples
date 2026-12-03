import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const blockchainHandler = new Hono()
  .get('/blockchain', (c) => { throw new Error('Not implemented') })
  .options('/blockchain', (c) => { throw new Error('Not implemented') })
  .get('/blockchain/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .options('/blockchain/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })

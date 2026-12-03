import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const erc20Handler = new Hono()
  .get('/erc20', (c) => { throw new Error('Not implemented') })
  .post('/erc20', (c) => { throw new Error('Not implemented') })
  .options('/erc20', (c) => { throw new Error('Not implemented') })
  .get('/erc20/:address', sValidator('param', type({ address: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/erc20/:address', sValidator('param', type({ address: 'string' })), (c) => { throw new Error('Not implemented') })
  .options('/erc20/:address', sValidator('param', type({ address: 'string' })), (c) => { throw new Error('Not implemented') })

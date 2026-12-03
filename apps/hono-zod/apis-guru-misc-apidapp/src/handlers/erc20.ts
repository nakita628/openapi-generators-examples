import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const erc20Handler = new Hono()
  .get('/erc20', (c) => { throw new Error('Not implemented') })
  .post('/erc20', (c) => { throw new Error('Not implemented') })
  .options('/erc20', (c) => { throw new Error('Not implemented') })
  .get('/erc20/:address', sValidator('param', z.object({ address: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/erc20/:address', sValidator('param', z.object({ address: z.string() })), (c) => { throw new Error('Not implemented') })
  .options('/erc20/:address', sValidator('param', z.object({ address: z.string() })), (c) => { throw new Error('Not implemented') })

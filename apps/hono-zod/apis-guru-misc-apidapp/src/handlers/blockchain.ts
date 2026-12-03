import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const blockchainHandler = new Hono()
  .get('/blockchain', (c) => { throw new Error('Not implemented') })
  .options('/blockchain', (c) => { throw new Error('Not implemented') })
  .get('/blockchain/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .options('/blockchain/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })

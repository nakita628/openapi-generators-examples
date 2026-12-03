import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const storageCommitmentHandler = new Hono()
  .get('/storage-commitment/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/storage-commitment/:id/remove', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })

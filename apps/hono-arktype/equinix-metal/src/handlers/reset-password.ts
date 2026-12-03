import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const resetPasswordHandler = new Hono()
  .post('/reset-password', sValidator('query', type({ email: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/reset-password', (c) => { throw new Error('Not implemented') })

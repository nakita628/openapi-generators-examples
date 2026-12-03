import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const resetPasswordHandler = new Hono()
  .post('/reset-password', sValidator('query', v.object({ email: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/reset-password', (c) => { throw new Error('Not implemented') })

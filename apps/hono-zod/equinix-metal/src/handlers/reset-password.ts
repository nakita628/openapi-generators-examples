import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const resetPasswordHandler = new Hono()
  .post('/reset-password', sValidator('query', z.object({ email: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/reset-password', (c) => { throw new Error('Not implemented') })

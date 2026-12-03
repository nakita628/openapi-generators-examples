import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const resetPasswordHandler = new Hono()
  .post('/reset-password', tbValidator('query', Type.Object({ email: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete('/reset-password', (c) => { throw new Error('Not implemented') })

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PasswordResetBodySchema } from '../components'

export const meHandler = new Hono()
  .get('/me', sValidator('header', type({ 'zap-trace-span?': 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/me/password',
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    sValidator('json', PasswordResetBodySchema),
    (c) => { throw new Error('Not implemented') },
  )

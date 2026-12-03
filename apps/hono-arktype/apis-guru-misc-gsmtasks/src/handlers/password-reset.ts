import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PasswordResetSchema } from '../components'

export const passwordResetHandler = new Hono().post(
  '/password_reset/',
  sValidator('query', type({ 'format?': "'json' | 'xlsx'" })),
  sValidator('json', PasswordResetSchema),
  sValidator('form', PasswordResetSchema),
  (c) => { throw new Error('Not implemented') },
)

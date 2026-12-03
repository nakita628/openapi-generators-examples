import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PasswordResetConfirmSchema } from '../components'

export const passwordResetConfirmHandler = new Hono().post(
  '/password_reset_confirm/',
  sValidator('query', type({ 'format?': "'json' | 'xlsx'" })),
  sValidator('json', PasswordResetConfirmSchema),
  sValidator('form', PasswordResetConfirmSchema),
  (c) => { throw new Error('Not implemented') },
)

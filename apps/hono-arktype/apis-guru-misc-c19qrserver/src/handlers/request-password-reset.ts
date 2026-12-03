import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const requestPasswordResetHandler = new Hono().post(
  '/requestPasswordReset',
  sValidator(
    'json',
    type({ 'email?': type('string').describe('The user whose password you want to reset') }),
  ),
  (c) => { throw new Error('Not implemented') },
)

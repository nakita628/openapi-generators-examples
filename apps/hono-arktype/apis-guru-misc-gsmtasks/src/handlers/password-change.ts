import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PasswordChangeSchema } from '../components'

export const passwordChangeHandler = new Hono().post(
  '/password_change/',
  sValidator('query', type({ 'format?': "'json' | 'xlsx'" })),
  sValidator('json', PasswordChangeSchema),
  sValidator('form', PasswordChangeSchema),
  (c) => { throw new Error('Not implemented') },
)

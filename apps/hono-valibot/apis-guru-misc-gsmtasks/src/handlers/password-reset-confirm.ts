import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PasswordResetConfirmSchema } from '../components'

export const passwordResetConfirmHandler = new Hono().post(
  '/password_reset_confirm/',
  sValidator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
  sValidator('json', PasswordResetConfirmSchema),
  sValidator('form', PasswordResetConfirmSchema),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PasswordResetSchema } from '../components'

export const passwordResetHandler = new Hono().post(
  '/password_reset/',
  sValidator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
  sValidator('json', PasswordResetSchema),
  sValidator('form', PasswordResetSchema),
  (c) => { throw new Error('Not implemented') },
)

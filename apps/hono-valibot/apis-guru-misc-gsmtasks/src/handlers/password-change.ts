import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PasswordChangeSchema } from '../components'

export const passwordChangeHandler = new Hono().post(
  '/password_change/',
  sValidator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
  sValidator('json', PasswordChangeSchema),
  sValidator('form', PasswordChangeSchema),
  (c) => { throw new Error('Not implemented') },
)

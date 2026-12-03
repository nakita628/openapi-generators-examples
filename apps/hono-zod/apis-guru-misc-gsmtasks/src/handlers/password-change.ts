import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PasswordChangeSchema } from '../components'

export const passwordChangeHandler = new Hono().post(
  '/password_change/',
  sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
  sValidator('json', PasswordChangeSchema),
  sValidator('form', PasswordChangeSchema),
  (c) => { throw new Error('Not implemented') },
)

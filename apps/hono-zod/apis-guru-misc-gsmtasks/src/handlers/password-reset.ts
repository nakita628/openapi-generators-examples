import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PasswordResetSchema } from '../components'

export const passwordResetHandler = new Hono().post(
  '/password_reset/',
  sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
  sValidator('json', PasswordResetSchema),
  sValidator('form', PasswordResetSchema),
  (c) => { throw new Error('Not implemented') },
)

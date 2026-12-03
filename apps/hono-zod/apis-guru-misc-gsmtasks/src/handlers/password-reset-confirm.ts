import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PasswordResetConfirmSchema } from '../components'

export const passwordResetConfirmHandler = new Hono().post(
  '/password_reset_confirm/',
  sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
  sValidator('json', PasswordResetConfirmSchema),
  sValidator('form', PasswordResetConfirmSchema),
  (c) => { throw new Error('Not implemented') },
)

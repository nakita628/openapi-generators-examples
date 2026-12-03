import { Hono } from 'hono'
import { postPasswordResetConfirmIndexHandler } from '../routes'

export const passwordResetConfirmHandler = new Hono().post(
  '/password_reset_confirm/',
  postPasswordResetConfirmIndexHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
)

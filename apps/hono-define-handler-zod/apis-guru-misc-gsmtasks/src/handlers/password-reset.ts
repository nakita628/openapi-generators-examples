import { Hono } from 'hono'
import { postPasswordResetIndexHandler } from '../routes'

export const passwordResetHandler = new Hono().post(
  '/password_reset/',
  postPasswordResetIndexHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
)

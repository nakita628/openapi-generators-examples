import { Hono } from 'hono'
import { postPasswordChangeIndexHandler } from '../routes'

export const passwordChangeHandler = new Hono().post(
  '/password_change/',
  postPasswordChangeIndexHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
)

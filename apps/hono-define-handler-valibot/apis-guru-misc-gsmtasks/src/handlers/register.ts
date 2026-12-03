import { Hono } from 'hono'
import { postRegisterIndexHandler } from '../routes'

export const registerHandler = new Hono().post(
  '/register/',
  postRegisterIndexHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
)

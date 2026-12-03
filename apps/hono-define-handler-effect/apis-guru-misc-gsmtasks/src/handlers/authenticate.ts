import { Hono } from 'hono'
import { postAuthenticateIndexHandler } from '../routes'

export const authenticateHandler = new Hono().post(
  '/authenticate/',
  postAuthenticateIndexHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)

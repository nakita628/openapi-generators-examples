import { Hono } from 'hono'
import { postAuthConfigHandler } from '../routes'

export const authConfigHandler = new Hono().post(
  '/auth.config',
  postAuthConfigHandler(async (c) => { throw new Error('Not implemented') }),
)

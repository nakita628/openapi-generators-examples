import { Hono } from 'hono'
import { postConfigHandler } from '../routes'

export const configHandler = new Hono().post(
  '/config',
  postConfigHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { postSessionTokenCreateHandler } from '../routes'

export const sessionHandler = new Hono().post(
  '/session/token/create',
  postSessionTokenCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { postMeHandler } from '../routes'

export const meHandler = new Hono().post(
  '/me',
  postMeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

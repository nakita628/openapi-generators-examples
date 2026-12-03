import { Hono } from 'hono'
import { postAuthHandler } from '../routes'

export const authHandler = new Hono().post(
  '/auth',
  postAuthHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)

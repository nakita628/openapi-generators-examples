import { Hono } from 'hono'
import { postLoginHandler } from '../routes'

export const loginHandler = new Hono().post(
  '/login',
  postLoginHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)

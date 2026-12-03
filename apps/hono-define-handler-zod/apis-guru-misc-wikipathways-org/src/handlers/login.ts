import { Hono } from 'hono'
import { getLoginHandler } from '../routes'

export const loginHandler = new Hono().get(
  '/login',
  getLoginHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)

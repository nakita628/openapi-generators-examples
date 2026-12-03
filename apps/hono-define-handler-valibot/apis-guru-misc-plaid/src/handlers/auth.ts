import { Hono } from 'hono'
import { postAuthGetHandler } from '../routes'

export const authHandler = new Hono().post(
  '/auth/get',
  postAuthGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

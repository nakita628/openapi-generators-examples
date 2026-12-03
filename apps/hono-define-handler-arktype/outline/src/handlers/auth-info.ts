import { Hono } from 'hono'
import { postAuthInfoHandler } from '../routes'

export const authInfoHandler = new Hono().post(
  '/auth.info',
  postAuthInfoHandler(async (c) => { throw new Error('Not implemented') }),
)

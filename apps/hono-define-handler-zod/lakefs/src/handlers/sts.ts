import { Hono } from 'hono'
import { postStsLoginHandler } from '../routes'

export const stsHandler = new Hono().post(
  '/sts/login',
  postStsLoginHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

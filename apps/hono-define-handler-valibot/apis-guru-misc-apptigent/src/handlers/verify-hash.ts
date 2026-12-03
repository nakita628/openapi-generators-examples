import { Hono } from 'hono'
import { postVerifyHashHandler } from '../routes'

export const verifyHashHandler = new Hono().post(
  '/VerifyHash',
  postVerifyHashHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

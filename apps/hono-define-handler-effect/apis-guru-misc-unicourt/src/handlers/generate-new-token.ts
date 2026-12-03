import { Hono } from 'hono'
import { postGenerateNewTokenHandler } from '../routes'

export const generateNewTokenHandler = new Hono().post(
  '/generateNewToken',
  postGenerateNewTokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

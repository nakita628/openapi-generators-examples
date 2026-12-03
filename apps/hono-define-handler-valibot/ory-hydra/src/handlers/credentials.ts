import { Hono } from 'hono'
import { postCredentialsHandler } from '../routes'

export const credentialsHandler = new Hono().post(
  '/credentials',
  postCredentialsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

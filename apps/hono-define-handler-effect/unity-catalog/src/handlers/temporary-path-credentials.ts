import { Hono } from 'hono'
import { postTemporaryPathCredentialsHandler } from '../routes'

export const temporaryPathCredentialsHandler = new Hono().post(
  '/temporary-path-credentials',
  postTemporaryPathCredentialsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

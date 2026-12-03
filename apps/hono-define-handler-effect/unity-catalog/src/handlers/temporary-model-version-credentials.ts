import { Hono } from 'hono'
import { postTemporaryModelVersionCredentialsHandler } from '../routes'

export const temporaryModelVersionCredentialsHandler = new Hono().post(
  '/temporary-model-version-credentials',
  postTemporaryModelVersionCredentialsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

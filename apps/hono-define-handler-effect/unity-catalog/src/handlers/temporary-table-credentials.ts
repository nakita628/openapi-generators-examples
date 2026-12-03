import { Hono } from 'hono'
import { postTemporaryTableCredentialsHandler } from '../routes'

export const temporaryTableCredentialsHandler = new Hono().post(
  '/temporary-table-credentials',
  postTemporaryTableCredentialsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

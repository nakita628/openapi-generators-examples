import { Hono } from 'hono'
import { putRevokeSubUserKeyHandler } from '../routes'

export const revokeSubUserKeyHandler = new Hono().put(
  '/revokeSubUserKey',
  putRevokeSubUserKeyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)

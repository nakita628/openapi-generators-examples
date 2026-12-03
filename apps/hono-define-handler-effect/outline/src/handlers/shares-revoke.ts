import { Hono } from 'hono'
import { postSharesRevokeHandler } from '../routes'

export const sharesRevokeHandler = new Hono().post(
  '/shares.revoke',
  postSharesRevokeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

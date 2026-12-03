import { Hono } from 'hono'
import { postIdentityVerifyIdHandler } from '../routes'

export const identityHandler = new Hono().post(
  '/identity/verify_id',
  postIdentityVerifyIdHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

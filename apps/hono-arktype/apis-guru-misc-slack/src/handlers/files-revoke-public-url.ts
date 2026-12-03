import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const filesRevokePublicUrlHandler = new Hono().post(
  '/files.revokePublicURL',
  sValidator('header', type({ 'token?': 'string' })),
  sValidator('form', type({ 'file?': type('string').describe('File to revoke') })),
  (c) => { throw new Error('Not implemented') },
)

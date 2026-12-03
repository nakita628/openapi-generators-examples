import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const filesRevokePublicUrlHandler = new Hono().post(
  '/files.revokePublicURL',
  sValidator('header', v.partial(v.object({ token: v.string() }))),
  sValidator(
    'form',
    v.partial(v.object({ file: v.pipe(v.string(), v.description('File to revoke')) })),
  ),
  (c) => { throw new Error('Not implemented') },
)

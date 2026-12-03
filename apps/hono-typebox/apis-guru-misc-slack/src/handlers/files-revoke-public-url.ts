import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const filesRevokePublicUrlHandler = new Hono().post(
  '/files.revokePublicURL',
  tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
  tbValidator(
    'form',
    Type.Object({ file: Type.Optional(Type.String({ description: 'File to revoke' })) }),
  ),
  (c) => { throw new Error('Not implemented') },
)

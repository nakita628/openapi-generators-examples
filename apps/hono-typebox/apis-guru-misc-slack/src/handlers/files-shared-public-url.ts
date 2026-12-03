import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const filesSharedPublicUrlHandler = new Hono().post(
  '/files.sharedPublicURL',
  tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
  tbValidator(
    'form',
    Type.Object({ file: Type.Optional(Type.String({ description: 'File to share' })) }),
  ),
  (c) => { throw new Error('Not implemented') },
)

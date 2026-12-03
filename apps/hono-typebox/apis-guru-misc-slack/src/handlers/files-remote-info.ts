import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const filesRemoteInfoHandler = new Hono().get(
  '/files.remote.info',
  tbValidator(
    'query',
    Type.Object({
      token: Type.Optional(Type.String()),
      file: Type.Optional(Type.String()),
      external_id: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

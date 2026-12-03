import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const v3Handler = new Hono().post(
  '/v3/generate-upload-url',
  tbValidator(
    'json',
    Type.Object({
      sessionId: Type.String(),
      blockId: Type.String(),
      fileName: Type.String(),
      fileType: Type.Optional(Type.String()),
      fileSize: Type.Optional(Type.Number()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const updateProjectIdHandler = new Hono().post(
  '/update#projectId',
  tbValidator(
    'query',
    Type.Object({ projectId: Type.String({ description: ' Unique project identifier. ' }) }),
  ),
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({ contents: Type.Optional(Type.String({ description: ' Binary file data. ' })) }),
  ),
  (c) => { throw new Error('Not implemented') },
)

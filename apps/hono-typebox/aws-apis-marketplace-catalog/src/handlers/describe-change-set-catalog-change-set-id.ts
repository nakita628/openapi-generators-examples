import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const describeChangeSetCatalogChangeSetIdHandler = new Hono().get(
  '/DescribeChangeSet#catalog&changeSetId',
  tbValidator(
    'query',
    Type.Object({
      catalog: Type.String({ pattern: '^[a-zA-Z]+$', minLength: 1, maxLength: 64 }),
      changeSetId: Type.String({ pattern: '^[\\w\\-]+$', minLength: 1, maxLength: 255 }),
    }),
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
  (c) => { throw new Error('Not implemented') },
)

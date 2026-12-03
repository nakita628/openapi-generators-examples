import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const syncHandler = new Hono().post(
  '/sync/:resourceType/:resource',
  tbValidator(
    'param',
    Type.Object({
      resourceType: Type.Union([Type.Literal('CFN_STACK'), Type.Literal('RESOURCE_TAG_VALUE')]),
      resource: Type.String({ pattern: '\\S+', minLength: 1, maxLength: 256 }),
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

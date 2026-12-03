import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagKeyTypeSchema } from '../components'

export const actionUntagRoleHandler = new Hono()
  .get(
    '/#Action=UntagRole',
    tbValidator(
      'query',
      Type.Object({
        RoleName: Type.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 64 }),
        TagKeys: Type.Array(TagKeyTypeSchema, { maxItems: 50 }),
        Action: Type.Literal('UntagRole'),
        Version: Type.Literal('2010-05-08'),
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
  .post(
    '/#Action=UntagRole',
    tbValidator(
      'query',
      Type.Object({ Action: Type.Literal('UntagRole'), Version: Type.Literal('2010-05-08') }),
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

import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagSchema, TagKeySchema } from '../components'

export const actionUpdateTagsForResourceHandler = new Hono()
  .get(
    '/#Action=UpdateTagsForResource',
    tbValidator(
      'query',
      Type.Object({
        ResourceArn: Type.String(),
        TagsToAdd: Type.Optional(Type.Array(TagSchema)),
        TagsToRemove: Type.Optional(Type.Array(TagKeySchema)),
        Action: Type.Literal('UpdateTagsForResource'),
        Version: Type.Literal('2010-12-01'),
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
    '/#Action=UpdateTagsForResource',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('UpdateTagsForResource'),
        Version: Type.Literal('2010-12-01'),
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

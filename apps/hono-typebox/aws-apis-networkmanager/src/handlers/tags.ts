import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagSchema, TagKeySchema } from '../components'

export const tagsHandler = new Hono()
  .get(
    '/tags/:resourceArn',
    tbValidator(
      'param',
      Type.Object({
        resourceArn: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 1500 }),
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
    '/tags/:resourceArn',
    tbValidator(
      'param',
      Type.Object({
        resourceArn: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 1500 }),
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
    tbValidator(
      'json',
      Type.Object({
        Tags: Type.Array(TagSchema, {
          description: 'The tags to apply to the specified resource.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tags/:resourceArn#tagKeys',
    tbValidator(
      'param',
      Type.Object({
        resourceArn: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 1500 }),
      }),
    ),
    tbValidator('query', Type.Object({ tagKeys: Type.Array(TagKeySchema) })),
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

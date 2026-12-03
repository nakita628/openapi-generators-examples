import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagValueSchema, TagKeySchema } from '../components'

export const tagsHandler = new Hono()
  .get(
    '/tags/:resourceARN',
    tbValidator(
      'param',
      Type.Object({ resourceARN: Type.String({ minLength: 1, maxLength: 1011 }) }),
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
    '/tags/:resourceARN',
    tbValidator(
      'param',
      Type.Object({ resourceARN: Type.String({ minLength: 1, maxLength: 1011 }) }),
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
        tags: Type.Record(Type.String(), TagValueSchema, {
          minProperties: 0,
          maxProperties: 200,
          description:
            'A list of tag keys to add to the resource. If a tag key already exists, the existing value is replaced with the new value.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tags/:resourceARN#tagKeys',
    tbValidator(
      'param',
      Type.Object({ resourceARN: Type.String({ minLength: 1, maxLength: 1011 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({ tagKeys: Type.Array(TagKeySchema, { minItems: 0, maxItems: 200 }) }),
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

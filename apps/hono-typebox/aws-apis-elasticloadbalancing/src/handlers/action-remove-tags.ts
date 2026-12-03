import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AccessPointNameSchema, TagKeyOnlySchema } from '../components'

export const actionRemoveTagsHandler = new Hono()
  .get(
    '/#Action=RemoveTags',
    tbValidator(
      'query',
      Type.Object({
        LoadBalancerNames: Type.Array(AccessPointNameSchema),
        Tags: Type.Array(TagKeyOnlySchema, { minItems: 1 }),
        Action: Type.Literal('RemoveTags'),
        Version: Type.Literal('2012-06-01'),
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
    '/#Action=RemoveTags',
    tbValidator(
      'query',
      Type.Object({ Action: Type.Literal('RemoveTags'), Version: Type.Literal('2012-06-01') }),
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

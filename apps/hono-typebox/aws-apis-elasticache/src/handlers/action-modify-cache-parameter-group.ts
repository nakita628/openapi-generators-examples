import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ParameterNameValueSchema } from '../components'

export const actionModifyCacheParameterGroupHandler = new Hono()
  .get(
    '/#Action=ModifyCacheParameterGroup',
    tbValidator(
      'query',
      Type.Object({
        CacheParameterGroupName: Type.String(),
        ParameterNameValues: Type.Array(Type.Intersect([ParameterNameValueSchema, Type.Any()])),
        Action: Type.Literal('ModifyCacheParameterGroup'),
        Version: Type.Literal('2015-02-02'),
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
    '/#Action=ModifyCacheParameterGroup',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('ModifyCacheParameterGroup'),
        Version: Type.Literal('2015-02-02'),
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

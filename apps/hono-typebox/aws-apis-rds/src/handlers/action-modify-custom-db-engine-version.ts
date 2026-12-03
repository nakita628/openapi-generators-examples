import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const actionModifyCustomDbEngineVersionHandler = new Hono()
  .get(
    '/#Action=ModifyCustomDBEngineVersion',
    tbValidator(
      'query',
      Type.Object({
        Engine: Type.String({ pattern: '^[A-Za-z0-9-]{1,35}$', minLength: 1, maxLength: 35 }),
        EngineVersion: Type.String({ pattern: '^[a-z0-9_.-]{1,60}$', minLength: 1, maxLength: 60 }),
        Description: Type.Optional(Type.String({ pattern: '.*', minLength: 1, maxLength: 1000 })),
        Status: Type.Optional(
          Type.Union([
            Type.Literal('available'),
            Type.Literal('inactive'),
            Type.Literal('inactive-except-restore'),
          ]),
        ),
        Action: Type.Literal('ModifyCustomDBEngineVersion'),
        Version: Type.Literal('2014-10-31'),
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
    '/#Action=ModifyCustomDBEngineVersion',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('ModifyCustomDBEngineVersion'),
        Version: Type.Literal('2014-10-31'),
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

import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const actionRetrieveEnvironmentInfoHandler = new Hono()
  .get(
    '/#Action=RetrieveEnvironmentInfo',
    tbValidator(
      'query',
      Type.Object({
        EnvironmentId: Type.Optional(Type.String()),
        EnvironmentName: Type.Optional(Type.String({ minLength: 4, maxLength: 40 })),
        InfoType: Type.Union([Type.Literal('tail'), Type.Literal('bundle')]),
        Action: Type.Literal('RetrieveEnvironmentInfo'),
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
    '/#Action=RetrieveEnvironmentInfo',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('RetrieveEnvironmentInfo'),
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

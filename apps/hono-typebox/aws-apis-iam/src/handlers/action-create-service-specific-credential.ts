import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const actionCreateServiceSpecificCredentialHandler = new Hono()
  .get(
    '/#Action=CreateServiceSpecificCredential',
    tbValidator(
      'query',
      Type.Object({
        UserName: Type.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 64 }),
        ServiceName: Type.String(),
        Action: Type.Literal('CreateServiceSpecificCredential'),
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
    '/#Action=CreateServiceSpecificCredential',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('CreateServiceSpecificCredential'),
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

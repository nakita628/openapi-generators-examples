import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const actionUpdateServiceSpecificCredentialHandler = new Hono()
  .get(
    '/#Action=UpdateServiceSpecificCredential',
    tbValidator(
      'query',
      Type.Object({
        UserName: Type.Optional(
          Type.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 64 }),
        ),
        ServiceSpecificCredentialId: Type.String({
          pattern: '[\\w]+',
          minLength: 20,
          maxLength: 128,
        }),
        Status: Type.Union([Type.Literal('Active'), Type.Literal('Inactive')]),
        Action: Type.Literal('UpdateServiceSpecificCredential'),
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
    '/#Action=UpdateServiceSpecificCredential',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('UpdateServiceSpecificCredential'),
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

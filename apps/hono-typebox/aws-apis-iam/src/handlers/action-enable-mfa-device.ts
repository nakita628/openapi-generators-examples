import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const actionEnableMfaDeviceHandler = new Hono()
  .get(
    '/#Action=EnableMFADevice',
    tbValidator(
      'query',
      Type.Object({
        UserName: Type.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
        SerialNumber: Type.String({ pattern: '[\\w+=/:,.@-]+', minLength: 9, maxLength: 256 }),
        AuthenticationCode1: Type.String({ pattern: '[\\d]+', minLength: 6, maxLength: 6 }),
        AuthenticationCode2: Type.String({ pattern: '[\\d]+', minLength: 6, maxLength: 6 }),
        Action: Type.Literal('EnableMFADevice'),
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
    '/#Action=EnableMFADevice',
    tbValidator(
      'query',
      Type.Object({ Action: Type.Literal('EnableMFADevice'), Version: Type.Literal('2010-05-08') }),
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

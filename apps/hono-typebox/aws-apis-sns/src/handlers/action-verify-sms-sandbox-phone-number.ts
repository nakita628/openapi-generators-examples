import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const actionVerifySmsSandboxPhoneNumberHandler = new Hono()
  .get(
    '/#Action=VerifySMSSandboxPhoneNumber',
    tbValidator(
      'query',
      Type.Object({
        PhoneNumber: Type.String({ pattern: '^(\\+[0-9]{8,}|[0-9]{0,9})$', maxLength: 20 }),
        OneTimePassword: Type.String({
          pattern: '^[0-9]+$',
          minLength: 5,
          maxLength: 8,
          description:
            'String of Origination/Destination address including phone numbers and email addresses',
        }),
        Action: Type.Literal('VerifySMSSandboxPhoneNumber'),
        Version: Type.Literal('2010-03-31'),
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
    '/#Action=VerifySMSSandboxPhoneNumber',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('VerifySMSSandboxPhoneNumber'),
        Version: Type.Literal('2010-03-31'),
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

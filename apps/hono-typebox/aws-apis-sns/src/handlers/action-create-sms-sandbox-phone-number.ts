import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const actionCreateSmsSandboxPhoneNumberHandler = new Hono()
  .get(
    '/#Action=CreateSMSSandboxPhoneNumber',
    tbValidator(
      'query',
      Type.Object({
        PhoneNumber: Type.String({ pattern: '^(\\+[0-9]{8,}|[0-9]{0,9})$', maxLength: 20 }),
        LanguageCode: Type.Optional(
          Type.Union(
            [
              Type.Literal('en-US'),
              Type.Literal('en-GB'),
              Type.Literal('es-419'),
              Type.Literal('es-ES'),
              Type.Literal('de-DE'),
              Type.Literal('fr-CA'),
              Type.Literal('fr-FR'),
              Type.Literal('it-IT'),
              Type.Literal('ja-JP'),
              Type.Literal('pt-BR'),
              Type.Literal('kr-KR'),
              Type.Literal('zh-CN'),
              Type.Literal('zh-TW'),
            ],
            { description: 'Supported language code for sending OTP message' },
          ),
        ),
        Action: Type.Literal('CreateSMSSandboxPhoneNumber'),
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
    '/#Action=CreateSMSSandboxPhoneNumber',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('CreateSMSSandboxPhoneNumber'),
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

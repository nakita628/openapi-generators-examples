import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const actionGetSessionTokenHandler = new Hono()
  .get(
    '/#Action=GetSessionToken',
    tbValidator(
      'query',
      Type.Object({
        DurationSeconds: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 900,
                () => 'must be >= 900',
              ),
              (value) => Number(value) <= 129600,
              () => 'must be <= 129600',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        SerialNumber: Type.Optional(
          Type.String({ pattern: '[\\w+=/:,.@-]*', minLength: 9, maxLength: 256 }),
        ),
        TokenCode: Type.Optional(Type.String({ pattern: '[\\d]*', minLength: 6, maxLength: 6 })),
        Action: Type.Literal('GetSessionToken'),
        Version: Type.Literal('2011-06-15'),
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
    '/#Action=GetSessionToken',
    tbValidator(
      'query',
      Type.Object({ Action: Type.Literal('GetSessionToken'), Version: Type.Literal('2011-06-15') }),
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

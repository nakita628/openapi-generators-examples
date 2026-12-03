import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagSchema } from '../components'

export const actionUploadServerCertificateHandler = new Hono()
  .get(
    '/#Action=UploadServerCertificate',
    tbValidator(
      'query',
      Type.Object({
        Path: Type.Optional(
          Type.String({
            pattern: '(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)',
            minLength: 1,
            maxLength: 512,
          }),
        ),
        ServerCertificateName: Type.String({
          pattern: '[\\w+=,.@-]+',
          minLength: 1,
          maxLength: 128,
        }),
        CertificateBody: Type.String({
          pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
          minLength: 1,
          maxLength: 16384,
        }),
        PrivateKey: Type.String({
          pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
          minLength: 1,
          maxLength: 16384,
        }),
        CertificateChain: Type.Optional(
          Type.String({
            pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
            minLength: 1,
            maxLength: 2097152,
          }),
        ),
        Tags: Type.Optional(Type.Array(TagSchema, { maxItems: 50 })),
        Action: Type.Literal('UploadServerCertificate'),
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
    '/#Action=UploadServerCertificate',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('UploadServerCertificate'),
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

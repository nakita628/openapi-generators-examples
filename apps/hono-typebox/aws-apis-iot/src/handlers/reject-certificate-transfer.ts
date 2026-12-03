import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const rejectCertificateTransferHandler = new Hono().patch(
  '/reject-certificate-transfer/:certificateId',
  tbValidator(
    'param',
    Type.Object({
      certificateId: Type.String({ pattern: '(0x)?[a-fA-F0-9]+', minLength: 64, maxLength: 64 }),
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
  tbValidator(
    'json',
    Type.Object({
      rejectReason: Type.Optional(
        Type.String({
          pattern: '[\\s\\S]*',
          maxLength: 128,
          description: 'The reason the certificate transfer was rejected.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

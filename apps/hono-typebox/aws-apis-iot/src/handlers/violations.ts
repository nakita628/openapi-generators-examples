import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const violationsHandler = new Hono().post(
  '/violations/verification-state/:violationId',
  tbValidator(
    'param',
    Type.Object({
      violationId: Type.String({ pattern: '[a-zA-Z0-9\\-]+', minLength: 1, maxLength: 128 }),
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
      verificationState: Type.Union(
        [
          Type.Literal('FALSE_POSITIVE'),
          Type.Literal('BENIGN_POSITIVE'),
          Type.Literal('TRUE_POSITIVE'),
          Type.Literal('UNKNOWN'),
        ],
        { description: 'The verification state of the violation.' },
      ),
      verificationStateDescription: Type.Optional(
        Type.String({
          pattern: '[^\\p{Cntrl}]*',
          maxLength: 1000,
          description: 'The description of the verification state of the violation (detect alarm).',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

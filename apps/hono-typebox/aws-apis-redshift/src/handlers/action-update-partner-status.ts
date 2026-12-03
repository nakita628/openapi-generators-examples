import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const actionUpdatePartnerStatusHandler = new Hono()
  .get(
    '/#Action=UpdatePartnerStatus',
    tbValidator(
      'query',
      Type.Object({
        AccountId: Type.String({ pattern: '^[0-9]+$', minLength: 12, maxLength: 12 }),
        ClusterIdentifier: Type.String({ pattern: '^[a-zA-Z0-9\\-]+$', maxLength: 63 }),
        DatabaseName: Type.String({ pattern: '^[\\p{L}_][\\p{L}\\p{N}@$#_]+$', maxLength: 127 }),
        PartnerName: Type.String({ pattern: '^[a-zA-Z0-9\\-_]+$', maxLength: 255 }),
        Status: Type.Union([
          Type.Literal('Active'),
          Type.Literal('Inactive'),
          Type.Literal('RuntimeFailure'),
          Type.Literal('ConnectionFailure'),
        ]),
        StatusMessage: Type.Optional(
          Type.String({ pattern: '^[\\x20-\\x7E]+$', maxLength: 262144 }),
        ),
        Action: Type.Literal('UpdatePartnerStatus'),
        Version: Type.Literal('2012-12-01'),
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
    '/#Action=UpdatePartnerStatus',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('UpdatePartnerStatus'),
        Version: Type.Literal('2012-12-01'),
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

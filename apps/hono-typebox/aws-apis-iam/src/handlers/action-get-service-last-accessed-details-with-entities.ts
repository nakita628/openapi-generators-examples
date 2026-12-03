import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const actionGetServiceLastAccessedDetailsWithEntitiesHandler = new Hono()
  .get(
    '/#Action=GetServiceLastAccessedDetailsWithEntities',
    tbValidator(
      'query',
      Type.Object({
        JobId: Type.String({ minLength: 36, maxLength: 36 }),
        ServiceNamespace: Type.String({ pattern: '[\\w-]*', minLength: 1, maxLength: 64 }),
        MaxItems: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        Marker: Type.Optional(
          Type.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1, maxLength: 320 }),
        ),
        Action: Type.Literal('GetServiceLastAccessedDetailsWithEntities'),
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
    '/#Action=GetServiceLastAccessedDetailsWithEntities',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('GetServiceLastAccessedDetailsWithEntities'),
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

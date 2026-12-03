import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { PolicyDescriptorTypeSchema, TagSchema } from '../components'

export const actionGetFederationTokenHandler = new Hono()
  .get(
    '/#Action=GetFederationToken',
    tbValidator(
      'query',
      Type.Object({
        Name: Type.String({ pattern: '[\\w+=,.@-]*', minLength: 2, maxLength: 32 }),
        Policy: Type.Optional(
          Type.String({
            pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
            minLength: 1,
            maxLength: 2048,
          }),
        ),
        PolicyArns: Type.Optional(Type.Array(PolicyDescriptorTypeSchema)),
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
        Tags: Type.Optional(Type.Array(TagSchema, { maxItems: 50 })),
        Action: Type.Literal('GetFederationToken'),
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
    '/#Action=GetFederationToken',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('GetFederationToken'),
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

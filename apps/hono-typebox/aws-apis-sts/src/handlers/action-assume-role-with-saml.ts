import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { PolicyDescriptorTypeSchema } from '../components'

export const actionAssumeRoleWithSamlHandler = new Hono()
  .get(
    '/#Action=AssumeRoleWithSAML',
    tbValidator(
      'query',
      Type.Object({
        RoleArn: Type.String({
          pattern:
            '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]+',
          minLength: 20,
          maxLength: 2048,
        }),
        PrincipalArn: Type.String({
          pattern:
            '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]+',
          minLength: 20,
          maxLength: 2048,
        }),
        SAMLAssertion: Type.String({ minLength: 4, maxLength: 100000 }),
        PolicyArns: Type.Optional(Type.Array(PolicyDescriptorTypeSchema)),
        Policy: Type.Optional(
          Type.String({
            pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
            minLength: 1,
            maxLength: 2048,
          }),
        ),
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
              (value) => Number(value) <= 43200,
              () => 'must be <= 43200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        Action: Type.Literal('AssumeRoleWithSAML'),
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
    '/#Action=AssumeRoleWithSAML',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('AssumeRoleWithSAML'),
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

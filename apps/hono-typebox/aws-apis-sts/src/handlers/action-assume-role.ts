import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  PolicyDescriptorTypeSchema,
  TagSchema,
  TagKeyTypeSchema,
  ProvidedContextSchema,
} from '../components'

export const actionAssumeRoleHandler = new Hono()
  .get(
    '/#Action=AssumeRole',
    tbValidator(
      'query',
      Type.Object({
        RoleArn: Type.String({
          pattern:
            '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]+',
          minLength: 20,
          maxLength: 2048,
        }),
        RoleSessionName: Type.String({ pattern: '[\\w+=,.@-]*', minLength: 2, maxLength: 64 }),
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
        Tags: Type.Optional(Type.Array(TagSchema, { maxItems: 50 })),
        TransitiveTagKeys: Type.Optional(Type.Array(TagKeyTypeSchema, { maxItems: 50 })),
        ExternalId: Type.Optional(
          Type.String({ pattern: '[\\w+=,.@:\\/-]*', minLength: 2, maxLength: 1224 }),
        ),
        SerialNumber: Type.Optional(
          Type.String({ pattern: '[\\w+=/:,.@-]*', minLength: 9, maxLength: 256 }),
        ),
        TokenCode: Type.Optional(Type.String({ pattern: '[\\d]*', minLength: 6, maxLength: 6 })),
        SourceIdentity: Type.Optional(
          Type.String({ pattern: '[\\w+=,.@-]*', minLength: 2, maxLength: 64 }),
        ),
        ProvidedContexts: Type.Optional(Type.Array(ProvidedContextSchema, { maxItems: 5 })),
        Action: Type.Literal('AssumeRole'),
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
    '/#Action=AssumeRole',
    tbValidator(
      'query',
      Type.Object({ Action: Type.Literal('AssumeRole'), Version: Type.Literal('2011-06-15') }),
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

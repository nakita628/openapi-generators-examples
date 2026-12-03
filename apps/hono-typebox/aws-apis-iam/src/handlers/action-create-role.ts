import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TagSchema } from '../components'

export const actionCreateRoleHandler = new Hono()
  .get(
    '/#Action=CreateRole',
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
        RoleName: Type.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 64 }),
        AssumeRolePolicyDocument: Type.String({
          pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
          minLength: 1,
          maxLength: 131072,
        }),
        Description: Type.Optional(
          Type.String({
            pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*',
            maxLength: 1000,
          }),
        ),
        MaxSessionDuration: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 3600,
                () => 'must be >= 3600',
              ),
              (value) => Number(value) <= 43200,
              () => 'must be <= 43200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        PermissionsBoundary: Type.Optional(
          Type.String({
            minLength: 20,
            maxLength: 2048,
            description:
              '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
          }),
        ),
        Tags: Type.Optional(Type.Array(TagSchema, { maxItems: 50 })),
        Action: Type.Literal('CreateRole'),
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
    '/#Action=CreateRole',
    tbValidator(
      'query',
      Type.Object({ Action: Type.Literal('CreateRole'), Version: Type.Literal('2010-05-08') }),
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

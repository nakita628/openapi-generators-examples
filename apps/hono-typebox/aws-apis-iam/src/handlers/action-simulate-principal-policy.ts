import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  PolicyDocumentTypeSchema,
  ActionNameTypeSchema,
  ResourceNameTypeSchema,
  ContextEntrySchema,
} from '../components'

export const actionSimulatePrincipalPolicyHandler = new Hono()
  .get(
    '/#Action=SimulatePrincipalPolicy',
    tbValidator(
      'query',
      Type.Object({
        PolicySourceArn: Type.String({
          minLength: 20,
          maxLength: 2048,
          description:
            '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        }),
        PolicyInputList: Type.Optional(Type.Array(PolicyDocumentTypeSchema)),
        PermissionsBoundaryPolicyInputList: Type.Optional(Type.Array(PolicyDocumentTypeSchema)),
        ActionNames: Type.Array(ActionNameTypeSchema),
        ResourceArns: Type.Optional(Type.Array(ResourceNameTypeSchema)),
        ResourcePolicy: Type.Optional(
          Type.String({
            pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
            minLength: 1,
            maxLength: 131072,
          }),
        ),
        ResourceOwner: Type.Optional(Type.String({ minLength: 1, maxLength: 2048 })),
        CallerArn: Type.Optional(Type.String({ minLength: 1, maxLength: 2048 })),
        ContextEntries: Type.Optional(Type.Array(ContextEntrySchema)),
        ResourceHandlingOption: Type.Optional(Type.String({ minLength: 1, maxLength: 64 })),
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
        Action: Type.Literal('SimulatePrincipalPolicy'),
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
    '/#Action=SimulatePrincipalPolicy',
    tbValidator(
      'query',
      Type.Object({
        MaxItems: Type.Optional(Type.String()),
        Marker: Type.Optional(Type.String()),
        Action: Type.Literal('SimulatePrincipalPolicy'),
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

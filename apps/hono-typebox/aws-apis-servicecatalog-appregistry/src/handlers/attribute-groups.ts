import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TagValueSchema } from '../components'

export const attributeGroupsHandler = new Hono()
  .get(
    '/attribute-groups',
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(
          Type.String({ pattern: '[A-Za-z0-9+/=]+', minLength: 1, maxLength: 2024 }),
        ),
        maxResults: Type.Optional(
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
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
    '/attribute-groups',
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
        name: Type.String({
          pattern: '[-.\\w]+',
          minLength: 1,
          maxLength: 256,
          description: 'The name of the attribute group.',
        }),
        description: Type.Optional(
          Type.String({
            maxLength: 1024,
            description: 'The description of the attribute group that the user provides.',
          }),
        ),
        attributes: Type.String({
          pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
          minLength: 1,
          maxLength: 8000,
          description:
            'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
        }),
        tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 0,
            maxProperties: 50,
            description: 'Key-value pairs you can use to associate with the attribute group.',
          }),
        ),
        clientToken: Type.String({
          pattern: '[a-zA-Z0-9][a-zA-Z0-9_-]*',
          minLength: 1,
          maxLength: 128,
          description:
            'A unique identifier that you provide to ensure idempotency. If you retry a request that completed successfully using the same client token and the same parameters, the retry succeeds without performing any further actions. If you retry a successful request using the same client token, but one or more of the parameters are different, the retry fails.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/attribute-groups/:attributeGroup',
    tbValidator(
      'param',
      Type.Object({
        attributeGroup: Type.String({
          pattern:
            '([-.\\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\\d:\\d{12}:/attribute-groups/[-.\\w]+)',
          minLength: 1,
          maxLength: 512,
        }),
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
  .delete(
    '/attribute-groups/:attributeGroup',
    tbValidator(
      'param',
      Type.Object({
        attributeGroup: Type.String({
          pattern:
            '([-.\\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\\d:\\d{12}:/attribute-groups/[-.\\w]+)',
          minLength: 1,
          maxLength: 512,
        }),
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
  .patch(
    '/attribute-groups/:attributeGroup',
    tbValidator(
      'param',
      Type.Object({
        attributeGroup: Type.String({
          pattern:
            '([-.\\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\\d:\\d{12}:/attribute-groups/[-.\\w]+)',
          minLength: 1,
          maxLength: 512,
        }),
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
        name: Type.Optional(
          Type.String({
            pattern: '[-.\\w]+',
            minLength: 1,
            maxLength: 256,
            description:
              'Deprecated: The new name of the attribute group. The name must be unique in the region in which you are updating the attribute group. Please do not use this field as we have stopped supporting name updates.',
          }),
        ),
        description: Type.Optional(
          Type.String({
            maxLength: 1024,
            description: 'The description of the attribute group that the user provides.',
          }),
        ),
        attributes: Type.Optional(
          Type.String({
            pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
            minLength: 1,
            maxLength: 8000,
            description:
              'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

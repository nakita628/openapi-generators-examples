import { t, type UnwrapSchema } from 'elysia'
import { TagValueSchema } from '../../components/schemas'

export const AttributeGroupsModel = {
  ListAttributeGroupsQuery: t.Object({
    nextToken: t.Optional(t.String({ pattern: '[A-Za-z0-9+/=]+', minLength: 1, maxLength: 2024 })),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
  }),
  ListAttributeGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAttributeGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAttributeGroupBody: t.Object({
    name: t.String({
      pattern: '[-.\\w]+',
      minLength: 1,
      maxLength: 256,
      description: 'The name of the attribute group.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        description: 'The description of the attribute group that the user provides.',
      }),
    ),
    attributes: t.String({
      pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
      minLength: 1,
      maxLength: 8000,
      description:
        'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
    }),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description: 'Key-value pairs you can use to associate with the attribute group.',
      }),
    ),
    clientToken: t.String({
      pattern: '[a-zA-Z0-9][a-zA-Z0-9_-]*',
      minLength: 1,
      maxLength: 128,
      description:
        'A unique identifier that you provide to ensure idempotency. If you retry a request that completed successfully using the same client token and the same parameters, the retry succeeds without performing any further actions. If you retry a successful request using the same client token, but one or more of the parameters are different, the retry fails.',
    }),
  }),
  GetAttributeGroupParams: t.Object({
    attributeGroup: t.String({
      pattern:
        '([-.\\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\\d:\\d{12}:/attribute-groups/[-.\\w]+)',
      minLength: 1,
      maxLength: 512,
    }),
  }),
  GetAttributeGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteAttributeGroupParams: t.Object({
    attributeGroup: t.String({
      pattern:
        '([-.\\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\\d:\\d{12}:/attribute-groups/[-.\\w]+)',
      minLength: 1,
      maxLength: 512,
    }),
  }),
  DeleteAttributeGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAttributeGroupParams: t.Object({
    attributeGroup: t.String({
      pattern:
        '([-.\\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\\d:\\d{12}:/attribute-groups/[-.\\w]+)',
      minLength: 1,
      maxLength: 512,
    }),
  }),
  UpdateAttributeGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAttributeGroupBody: t.Object({
    name: t.Optional(
      t.String({
        pattern: '[-.\\w]+',
        minLength: 1,
        maxLength: 256,
        description:
          'Deprecated: The new name of the attribute group. The name must be unique in the region in which you are updating the attribute group. Please do not use this field as we have stopped supporting name updates.',
      }),
    ),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        description: 'The description of the attribute group that the user provides.',
      }),
    ),
    attributes: t.Optional(
      t.String({
        pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
        minLength: 1,
        maxLength: 8000,
        description:
          'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
      }),
    ),
  }),
} as const

export type AttributeGroupsModel = {
  [k in keyof typeof AttributeGroupsModel]: UnwrapSchema<(typeof AttributeGroupsModel)[k]>
}

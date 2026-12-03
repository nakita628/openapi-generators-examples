import { t, type UnwrapSchema } from 'elysia'

export const DescribemappedresourceconfigurationModel = {
  DescribeMappedResourceConfigurationQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribeMappedResourceConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeMappedResourceConfigurationBody: t.Object({
    StreamName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9_.-]+',
        minLength: 1,
        maxLength: 256,
        description: 'The name of the stream.',
      }),
    ),
    StreamARN: t.Optional(
      t.String({
        pattern: 'arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
        minLength: 1,
        maxLength: 1024,
        description: 'The Amazon Resource Name (ARN) of the stream.',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1,
        description: 'The maximum number of results to return in the response.',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9+/=]*',
        minLength: 0,
        maxLength: 512,
        description: 'The token to provide in your next request, to get another batch of results.',
      }),
    ),
  }),
} as const

export type DescribemappedresourceconfigurationModel = {
  [k in keyof typeof DescribemappedresourceconfigurationModel]: UnwrapSchema<
    (typeof DescribemappedresourceconfigurationModel)[k]
  >
}

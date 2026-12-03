import { t, type UnwrapSchema } from 'elysia'

export const ActionUntagopenidconnectproviderModel = {
  GET_UntagOpenIDConnectProviderQuery: t.Object({
    OpenIDConnectProviderArn: t.String({
      minLength: 20,
      maxLength: 2048,
      description:
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
    }),
    TagKeys: t.Array(
      t.String({ pattern: '[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+', minLength: 1, maxLength: 128 }),
      { maxItems: 50 },
    ),
    Action: t.Literal('UntagOpenIDConnectProvider'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_UntagOpenIDConnectProviderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UntagOpenIDConnectProviderQuery: t.Object({
    Action: t.Literal('UntagOpenIDConnectProvider'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_UntagOpenIDConnectProviderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUntagopenidconnectproviderModel = {
  [k in keyof typeof ActionUntagopenidconnectproviderModel]: UnwrapSchema<
    (typeof ActionUntagopenidconnectproviderModel)[k]
  >
}

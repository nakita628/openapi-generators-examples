import { t, type UnwrapSchema } from 'elysia'

export const ActionRemoveclientidfromopenidconnectproviderModel = {
  GET_RemoveClientIDFromOpenIDConnectProviderQuery: t.Object({
    OpenIDConnectProviderArn: t.String({
      minLength: 20,
      maxLength: 2048,
      description:
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
    }),
    ClientID: t.String({ minLength: 1, maxLength: 255 }),
    Action: t.Literal('RemoveClientIDFromOpenIDConnectProvider'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_RemoveClientIDFromOpenIDConnectProviderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RemoveClientIDFromOpenIDConnectProviderQuery: t.Object({
    Action: t.Literal('RemoveClientIDFromOpenIDConnectProvider'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_RemoveClientIDFromOpenIDConnectProviderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRemoveclientidfromopenidconnectproviderModel = {
  [k in keyof typeof ActionRemoveclientidfromopenidconnectproviderModel]: UnwrapSchema<
    (typeof ActionRemoveclientidfromopenidconnectproviderModel)[k]
  >
}

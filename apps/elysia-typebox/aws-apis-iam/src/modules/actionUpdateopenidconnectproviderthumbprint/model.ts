import { t, type UnwrapSchema } from 'elysia'

export const ActionUpdateopenidconnectproviderthumbprintModel = {
  GET_UpdateOpenIDConnectProviderThumbprintQuery: t.Object({
    OpenIDConnectProviderArn: t.String({
      minLength: 20,
      maxLength: 2048,
      description:
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
    }),
    ThumbprintList: t.Array(
      t.String({
        minLength: 40,
        maxLength: 40,
        description:
          "<p>Contains a thumbprint for an identity provider's server certificate.</p> <p>The identity provider's server certificate thumbprint is the hex-encoded SHA-1 hash value of the self-signed X.509 certificate. This thumbprint is used by the domain where the OpenID Connect provider makes its keys available. The thumbprint is always a 40-character string.</p>",
      }),
      { description: 'Contains a list of thumbprints of identity provider server certificates.' },
    ),
    Action: t.Literal('UpdateOpenIDConnectProviderThumbprint'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_UpdateOpenIDConnectProviderThumbprintHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UpdateOpenIDConnectProviderThumbprintQuery: t.Object({
    Action: t.Literal('UpdateOpenIDConnectProviderThumbprint'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_UpdateOpenIDConnectProviderThumbprintHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUpdateopenidconnectproviderthumbprintModel = {
  [k in keyof typeof ActionUpdateopenidconnectproviderthumbprintModel]: UnwrapSchema<
    (typeof ActionUpdateopenidconnectproviderthumbprintModel)[k]
  >
}

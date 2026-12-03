import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionCreateopenidconnectproviderModel = {
  GET_CreateOpenIDConnectProviderQuery: t.Object({
    Url: t.String({
      minLength: 1,
      maxLength: 255,
      description: 'Contains a URL that specifies the endpoint for an OpenID Connect provider.',
    }),
    ClientIDList: t.Optional(t.Array(t.String({ minLength: 1, maxLength: 255 }))),
    ThumbprintList: t.Array(
      t.String({
        minLength: 40,
        maxLength: 40,
        description:
          "<p>Contains a thumbprint for an identity provider's server certificate.</p> <p>The identity provider's server certificate thumbprint is the hex-encoded SHA-1 hash value of the self-signed X.509 certificate. This thumbprint is used by the domain where the OpenID Connect provider makes its keys available. The thumbprint is always a 40-character string.</p>",
      }),
      { description: 'Contains a list of thumbprints of identity provider server certificates.' },
    ),
    Tags: t.Optional(t.Array(TagSchema, { maxItems: 50 })),
    Action: t.Literal('CreateOpenIDConnectProvider'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_CreateOpenIDConnectProviderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateOpenIDConnectProviderQuery: t.Object({
    Action: t.Literal('CreateOpenIDConnectProvider'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_CreateOpenIDConnectProviderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateopenidconnectproviderModel = {
  [k in keyof typeof ActionCreateopenidconnectproviderModel]: UnwrapSchema<
    (typeof ActionCreateopenidconnectproviderModel)[k]
  >
}

import { t, type UnwrapSchema } from 'elysia'
import { StringSchema } from '../../components/schemas'

export const ActionModifyverifiedaccesstrustproviderModel = {
  GET_ModifyVerifiedAccessTrustProviderQuery: t.Object({
    VerifiedAccessTrustProviderId: t.String(),
    OidcOptions: t.Optional(
      t.ObjectString(
        { Scope: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
        {
          description:
            'OpenID Connect options for an <code>oidc</code>-type, user-identity based trust provider.',
        },
      ),
    ),
    Description: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    ClientToken: t.Optional(t.String()),
    Action: t.Literal('ModifyVerifiedAccessTrustProvider'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyVerifiedAccessTrustProviderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyVerifiedAccessTrustProviderQuery: t.Object({
    Action: t.Literal('ModifyVerifiedAccessTrustProvider'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyVerifiedAccessTrustProviderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyverifiedaccesstrustproviderModel = {
  [k in keyof typeof ActionModifyverifiedaccesstrustproviderModel]: UnwrapSchema<
    (typeof ActionModifyverifiedaccesstrustproviderModel)[k]
  >
}

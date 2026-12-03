import { t, type UnwrapSchema } from 'elysia'
import { StringSchema, TagSpecificationSchema } from '../../components/schemas'

export const ActionCreateverifiedaccesstrustproviderModel = {
  GET_CreateVerifiedAccessTrustProviderQuery: t.Object({
    TrustProviderType: t.UnionEnum(['user', 'device'], { default: undefined }),
    UserTrustProviderType: t.Optional(
      t.UnionEnum(['iam-identity-center', 'oidc'], { default: undefined }),
    ),
    DeviceTrustProviderType: t.Optional(
      t.UnionEnum(['jamf', 'crowdstrike'], { default: undefined }),
    ),
    OidcOptions: t.Optional(
      t.ObjectString(
        {
          Issuer: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          AuthorizationEndpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          TokenEndpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          UserInfoEndpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          ClientId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          ClientSecret: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          Scope: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        { description: 'Options for an OIDC-based, user-identity type trust provider.' },
      ),
    ),
    DeviceOptions: t.Optional(
      t.ObjectString(
        { TenantId: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
        { description: 'Options for a device-identity type trust provider.' },
      ),
    ),
    PolicyReferenceName: t.String(),
    Description: t.Optional(t.String()),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    ClientToken: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('CreateVerifiedAccessTrustProvider'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateVerifiedAccessTrustProviderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateVerifiedAccessTrustProviderQuery: t.Object({
    Action: t.Literal('CreateVerifiedAccessTrustProvider'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateVerifiedAccessTrustProviderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateverifiedaccesstrustproviderModel = {
  [k in keyof typeof ActionCreateverifiedaccesstrustproviderModel]: UnwrapSchema<
    (typeof ActionCreateverifiedaccesstrustproviderModel)[k]
  >
}

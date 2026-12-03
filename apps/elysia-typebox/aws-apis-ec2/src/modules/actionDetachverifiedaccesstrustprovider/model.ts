import { t, type UnwrapSchema } from 'elysia'

export const ActionDetachverifiedaccesstrustproviderModel = {
  GET_DetachVerifiedAccessTrustProviderQuery: t.Object({
    VerifiedAccessInstanceId: t.String(),
    VerifiedAccessTrustProviderId: t.String(),
    ClientToken: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DetachVerifiedAccessTrustProvider'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DetachVerifiedAccessTrustProviderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DetachVerifiedAccessTrustProviderQuery: t.Object({
    Action: t.Literal('DetachVerifiedAccessTrustProvider'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DetachVerifiedAccessTrustProviderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDetachverifiedaccesstrustproviderModel = {
  [k in keyof typeof ActionDetachverifiedaccesstrustproviderModel]: UnwrapSchema<
    (typeof ActionDetachverifiedaccesstrustproviderModel)[k]
  >
}

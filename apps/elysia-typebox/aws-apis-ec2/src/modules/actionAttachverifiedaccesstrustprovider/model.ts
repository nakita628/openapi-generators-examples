import { t, type UnwrapSchema } from 'elysia'

export const ActionAttachverifiedaccesstrustproviderModel = {
  GET_AttachVerifiedAccessTrustProviderQuery: t.Object({
    VerifiedAccessInstanceId: t.String(),
    VerifiedAccessTrustProviderId: t.String(),
    ClientToken: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('AttachVerifiedAccessTrustProvider'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_AttachVerifiedAccessTrustProviderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AttachVerifiedAccessTrustProviderQuery: t.Object({
    Action: t.Literal('AttachVerifiedAccessTrustProvider'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_AttachVerifiedAccessTrustProviderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAttachverifiedaccesstrustproviderModel = {
  [k in keyof typeof ActionAttachverifiedaccesstrustproviderModel]: UnwrapSchema<
    (typeof ActionAttachverifiedaccesstrustproviderModel)[k]
  >
}

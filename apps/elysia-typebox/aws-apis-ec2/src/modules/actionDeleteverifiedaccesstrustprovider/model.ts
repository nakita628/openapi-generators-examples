import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteverifiedaccesstrustproviderModel = {
  GET_DeleteVerifiedAccessTrustProviderQuery: t.Object({
    VerifiedAccessTrustProviderId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    ClientToken: t.Optional(t.String()),
    Action: t.Literal('DeleteVerifiedAccessTrustProvider'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteVerifiedAccessTrustProviderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteVerifiedAccessTrustProviderQuery: t.Object({
    Action: t.Literal('DeleteVerifiedAccessTrustProvider'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteVerifiedAccessTrustProviderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteverifiedaccesstrustproviderModel = {
  [k in keyof typeof ActionDeleteverifiedaccesstrustproviderModel]: UnwrapSchema<
    (typeof ActionDeleteverifiedaccesstrustproviderModel)[k]
  >
}

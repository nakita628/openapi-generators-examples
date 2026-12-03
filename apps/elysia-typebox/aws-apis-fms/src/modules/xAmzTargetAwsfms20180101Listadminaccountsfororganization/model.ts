import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsfms20180101ListadminaccountsfororganizationModel = {
  ListAdminAccountsForOrganizationQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListAdminAccountsForOrganizationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSFMS_20180101.ListAdminAccountsForOrganization'),
  }),
} as const

export type XAmzTargetAwsfms20180101ListadminaccountsfororganizationModel = {
  [k in keyof typeof XAmzTargetAwsfms20180101ListadminaccountsfororganizationModel]: UnwrapSchema<
    (typeof XAmzTargetAwsfms20180101ListadminaccountsfororganizationModel)[k]
  >
}

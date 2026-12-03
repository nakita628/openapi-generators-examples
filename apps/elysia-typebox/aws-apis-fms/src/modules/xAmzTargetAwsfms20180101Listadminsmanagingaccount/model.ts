import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsfms20180101ListadminsmanagingaccountModel = {
  ListAdminsManagingAccountQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListAdminsManagingAccountHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSFMS_20180101.ListAdminsManagingAccount'),
  }),
} as const

export type XAmzTargetAwsfms20180101ListadminsmanagingaccountModel = {
  [k in keyof typeof XAmzTargetAwsfms20180101ListadminsmanagingaccountModel]: UnwrapSchema<
    (typeof XAmzTargetAwsfms20180101ListadminsmanagingaccountModel)[k]
  >
}

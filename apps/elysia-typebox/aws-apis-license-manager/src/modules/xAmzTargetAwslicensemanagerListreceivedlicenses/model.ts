import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwslicensemanagerListreceivedlicensesModel = {
  ListReceivedLicensesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSLicenseManager.ListReceivedLicenses'),
  }),
} as const

export type XAmzTargetAwslicensemanagerListreceivedlicensesModel = {
  [k in keyof typeof XAmzTargetAwslicensemanagerListreceivedlicensesModel]: UnwrapSchema<
    (typeof XAmzTargetAwslicensemanagerListreceivedlicensesModel)[k]
  >
}

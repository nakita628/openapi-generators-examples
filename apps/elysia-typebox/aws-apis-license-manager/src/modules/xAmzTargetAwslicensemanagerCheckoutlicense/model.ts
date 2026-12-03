import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwslicensemanagerCheckoutlicenseModel = {
  CheckoutLicenseHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSLicenseManager.CheckoutLicense'),
  }),
} as const

export type XAmzTargetAwslicensemanagerCheckoutlicenseModel = {
  [k in keyof typeof XAmzTargetAwslicensemanagerCheckoutlicenseModel]: UnwrapSchema<
    (typeof XAmzTargetAwslicensemanagerCheckoutlicenseModel)[k]
  >
}

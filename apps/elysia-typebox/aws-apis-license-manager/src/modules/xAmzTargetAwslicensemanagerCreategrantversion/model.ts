import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwslicensemanagerCreategrantversionModel = {
  CreateGrantVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSLicenseManager.CreateGrantVersion'),
  }),
} as const

export type XAmzTargetAwslicensemanagerCreategrantversionModel = {
  [k in keyof typeof XAmzTargetAwslicensemanagerCreategrantversionModel]: UnwrapSchema<
    (typeof XAmzTargetAwslicensemanagerCreategrantversionModel)[k]
  >
}

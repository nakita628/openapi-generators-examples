import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsgluePutdatacatalogencryptionsettingsModel = {
  PutDataCatalogEncryptionSettingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSGlue.PutDataCatalogEncryptionSettings'),
  }),
} as const

export type XAmzTargetAwsgluePutdatacatalogencryptionsettingsModel = {
  [k in keyof typeof XAmzTargetAwsgluePutdatacatalogencryptionsettingsModel]: UnwrapSchema<
    (typeof XAmzTargetAwsgluePutdatacatalogencryptionsettingsModel)[k]
  >
}

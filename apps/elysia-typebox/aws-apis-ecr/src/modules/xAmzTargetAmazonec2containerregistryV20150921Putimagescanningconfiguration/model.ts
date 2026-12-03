import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonec2containerregistryV20150921PutimagescanningconfigurationModel = {
  PutImageScanningConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonEC2ContainerRegistry_V20150921.PutImageScanningConfiguration'),
  }),
} as const

export type XAmzTargetAmazonec2containerregistryV20150921PutimagescanningconfigurationModel = {
  [
    k in keyof typeof XAmzTargetAmazonec2containerregistryV20150921PutimagescanningconfigurationModel
  ]: UnwrapSchema<
    (typeof XAmzTargetAmazonec2containerregistryV20150921PutimagescanningconfigurationModel)[k]
  >
}

import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonec2containerregistryV20150921GetlifecyclepolicyModel = {
  GetLifecyclePolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicy'),
  }),
} as const

export type XAmzTargetAmazonec2containerregistryV20150921GetlifecyclepolicyModel = {
  [
    k in keyof typeof XAmzTargetAmazonec2containerregistryV20150921GetlifecyclepolicyModel
  ]: UnwrapSchema<(typeof XAmzTargetAmazonec2containerregistryV20150921GetlifecyclepolicyModel)[k]>
}

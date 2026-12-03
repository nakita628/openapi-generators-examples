import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetCodepipeline20150709DeregisterwebhookwiththirdpartyModel = {
  DeregisterWebhookWithThirdPartyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('CodePipeline_20150709.DeregisterWebhookWithThirdParty'),
  }),
} as const

export type XAmzTargetCodepipeline20150709DeregisterwebhookwiththirdpartyModel = {
  [
    k in keyof typeof XAmzTargetCodepipeline20150709DeregisterwebhookwiththirdpartyModel
  ]: UnwrapSchema<(typeof XAmzTargetCodepipeline20150709DeregisterwebhookwiththirdpartyModel)[k]>
}

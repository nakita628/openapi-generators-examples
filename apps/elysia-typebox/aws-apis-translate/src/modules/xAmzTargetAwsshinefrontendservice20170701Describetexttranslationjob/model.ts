import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsshinefrontendservice20170701DescribetexttranslationjobModel = {
  DescribeTextTranslationJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSShineFrontendService_20170701.DescribeTextTranslationJob'),
  }),
} as const

export type XAmzTargetAwsshinefrontendservice20170701DescribetexttranslationjobModel = {
  [
    k in keyof typeof XAmzTargetAwsshinefrontendservice20170701DescribetexttranslationjobModel
  ]: UnwrapSchema<
    (typeof XAmzTargetAwsshinefrontendservice20170701DescribetexttranslationjobModel)[k]
  >
}

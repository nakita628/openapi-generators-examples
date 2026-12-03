import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonpersonalizeCreatedatasetgroupModel = {
  CreateDatasetGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonPersonalize.CreateDatasetGroup'),
  }),
} as const

export type XAmzTargetAmazonpersonalizeCreatedatasetgroupModel = {
  [k in keyof typeof XAmzTargetAmazonpersonalizeCreatedatasetgroupModel]: UnwrapSchema<
    (typeof XAmzTargetAmazonpersonalizeCreatedatasetgroupModel)[k]
  >
}

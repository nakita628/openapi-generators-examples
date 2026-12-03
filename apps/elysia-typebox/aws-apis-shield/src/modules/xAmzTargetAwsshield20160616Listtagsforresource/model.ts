import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsshield20160616ListtagsforresourceModel = {
  ListTagsForResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSShield_20160616.ListTagsForResource'),
  }),
} as const

export type XAmzTargetAwsshield20160616ListtagsforresourceModel = {
  [k in keyof typeof XAmzTargetAwsshield20160616ListtagsforresourceModel]: UnwrapSchema<
    (typeof XAmzTargetAwsshield20160616ListtagsforresourceModel)[k]
  >
}

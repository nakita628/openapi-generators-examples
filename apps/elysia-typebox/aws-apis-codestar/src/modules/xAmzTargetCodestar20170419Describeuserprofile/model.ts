import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetCodestar20170419DescribeuserprofileModel = {
  DescribeUserProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('CodeStar_20170419.DescribeUserProfile'),
  }),
} as const

export type XAmzTargetCodestar20170419DescribeuserprofileModel = {
  [k in keyof typeof XAmzTargetCodestar20170419DescribeuserprofileModel]: UnwrapSchema<
    (typeof XAmzTargetCodestar20170419DescribeuserprofileModel)[k]
  >
}

import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazondaxv3TagresourceModel = {
  TagResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonDAXV3.TagResource'),
  }),
} as const

export type XAmzTargetAmazondaxv3TagresourceModel = {
  [k in keyof typeof XAmzTargetAmazondaxv3TagresourceModel]: UnwrapSchema<
    (typeof XAmzTargetAmazondaxv3TagresourceModel)[k]
  >
}

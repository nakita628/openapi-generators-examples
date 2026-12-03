import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazondaxv3ListtagsModel = {
  ListTagsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonDAXV3.ListTags'),
  }),
} as const

export type XAmzTargetAmazondaxv3ListtagsModel = {
  [k in keyof typeof XAmzTargetAmazondaxv3ListtagsModel]: UnwrapSchema<
    (typeof XAmzTargetAmazondaxv3ListtagsModel)[k]
  >
}

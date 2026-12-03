import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetMediastore20170901ListtagsforresourceModel = {
  ListTagsForResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('MediaStore_20170901.ListTagsForResource'),
  }),
} as const

export type XAmzTargetMediastore20170901ListtagsforresourceModel = {
  [k in keyof typeof XAmzTargetMediastore20170901ListtagsforresourceModel]: UnwrapSchema<
    (typeof XAmzTargetMediastore20170901ListtagsforresourceModel)[k]
  >
}

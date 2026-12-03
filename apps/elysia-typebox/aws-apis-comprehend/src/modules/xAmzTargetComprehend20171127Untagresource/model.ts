import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetComprehend20171127UntagresourceModel = {
  UntagResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Comprehend_20171127.UntagResource'),
  }),
} as const

export type XAmzTargetComprehend20171127UntagresourceModel = {
  [k in keyof typeof XAmzTargetComprehend20171127UntagresourceModel]: UnwrapSchema<
    (typeof XAmzTargetComprehend20171127UntagresourceModel)[k]
  >
}

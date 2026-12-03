import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetCodepipeline20150709ListtagsforresourceModel = {
  ListTagsForResourceQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListTagsForResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('CodePipeline_20150709.ListTagsForResource'),
  }),
} as const

export type XAmzTargetCodepipeline20150709ListtagsforresourceModel = {
  [k in keyof typeof XAmzTargetCodepipeline20150709ListtagsforresourceModel]: UnwrapSchema<
    (typeof XAmzTargetCodepipeline20150709ListtagsforresourceModel)[k]
  >
}
